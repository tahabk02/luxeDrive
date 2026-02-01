const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Car = require("../models/Car");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");
const { body, validationResult } = require("express-validator");

// @route   POST /api/bookings
// @desc    Create a new booking
router.post(
  "/",
  authMiddleware,
  [
    body("carId").notEmpty().withMessage("Car ID is required"),
    body("pickupDate").notEmpty().withMessage("Pickup date is required"),
    body("dropoffDate").notEmpty().withMessage("Dropoff date is required"),
    body("pickupTime").notEmpty().withMessage("Pickup time is required"),
    body("dropoffTime").notEmpty().withMessage("Dropoff time is required"),
    body("pickupLocation")
      .notEmpty()
      .withMessage("Pickup location is required"),
    body("dropoffLocation")
      .notEmpty()
      .withMessage("Dropoff location is required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const {
        carId,
        pickupDate,
        dropoffDate,
        pickupTime,
        dropoffTime,
        pickupLocation,
        dropoffLocation,
        insuranceType,
        extras,
        notes,
      } = req.body;

      // Get car
      const car = await Car.findById(carId);
      if (!car) {
        return res.status(404).json({ message: "Car not found" });
      }

      // Check availability
      const startDate = new Date(pickupDate);
      const endDate = new Date(dropoffDate);

      if (!car.isAvailable(startDate, endDate)) {
        return res
          .status(400)
          .json({ message: "Car is not available for the selected dates" });
      }

      // Check for existing bookings
      const existingBooking = await Booking.findOne({
        car: carId,
        $or: [
          {
            "dates.pickup.date": { $lte: endDate },
            "dates.dropoff.date": { $gte: startDate },
          },
          {
            "dates.pickup.date": { $gte: startDate, $lte: endDate },
          },
        ],
        status: { $in: ["confirmed", "active", "pending"] },
      });

      if (existingBooking) {
        return res
          .status(400)
          .json({ message: "Car is already booked for the selected dates" });
      }

      // Calculate pricing
      const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
      let baseRate = car.discountedPrice * days;

      let insuranceFee = 0;
      if (insuranceType === "premium") {
        insuranceFee = 50 * days;
      } else if (insuranceType === "full_coverage") {
        insuranceFee = 100 * days;
      }

      let extrasTotal = 0;
      if (extras && extras.length > 0) {
        extrasTotal = extras.reduce(
          (total, extra) => total + extra.price * extra.quantity,
          0,
        );
      }

      const serviceFee = baseRate * 0.1; // 10% service fee
      const deliveryFee = pickupLocation !== dropoffLocation ? 100 : 0;
      const taxes =
        (baseRate + insuranceFee + extrasTotal + serviceFee + deliveryFee) *
        0.08; // 8% tax

      const totalAmount =
        baseRate +
        insuranceFee +
        extrasTotal +
        serviceFee +
        deliveryFee +
        taxes;

      // Create booking
      const booking = new Booking({
        user: req.user.userId,
        car: carId,
        dates: {
          pickup: {
            date: startDate,
            time: pickupTime,
            location: pickupLocation,
          },
          dropoff: {
            date: endDate,
            time: dropoffTime,
            location: dropoffLocation,
          },
        },
        pricing: {
          baseRate,
          discount: car.pricePerDay - car.discountedPrice,
          taxes,
          fees: {
            serviceFee,
            insuranceFee,
            deliveryFee,
          },
          totalAmount,
          paidAmount: 0,
          balance: totalAmount,
        },
        payment: {
          method: "pending",
          status: "pending",
        },
        extras: extras || [],
        insurance: insuranceType
          ? {
              type: insuranceType,
              coverageAmount:
                insuranceType === "basic"
                  ? 5000
                  : insuranceType === "premium"
                    ? 10000
                    : 20000,
              dailyRate:
                insuranceType === "basic"
                  ? 25
                  : insuranceType === "premium"
                    ? 50
                    : 100,
            }
          : undefined,
        notes: {
          customer: notes || "",
        },
        driverInfo: {
          licenseNumber: req.user.licenseNumber,
          additionalDrivers: req.body.additionalDrivers || [],
        },
      });

      await booking.save();

      // Update car bookings count
      car.bookingsCount += 1;
      await car.save();

      // Send notification via socket.io
      if (req.io) {
        req.io.emit("new-booking", {
          bookingId: booking._id,
          carName: car.name,
          customer: req.user.firstName + " " + req.user.lastName,
          amount: totalAmount,
        });
      }

      res.status(201).json({
        message: "Booking created successfully",
        booking: await booking.populate("car", "name brand images"),
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  },
);

// @route   GET /api/bookings/user
// @desc    Get user bookings
router.get("/user", authMiddleware, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = { user: req.user.userId };

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const bookings = await Booking.find(query)
      .populate("car", "name brand images pricePerDay")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(query);

    res.json({
      bookings,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("car", "name brand images specifications features")
      .populate("user", "firstName lastName email phone");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user is authorized to view this booking
    if (
      booking.user._id.toString() !== req.user.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel a booking
router.put("/:id/cancel", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (
      booking.user.toString() !== req.user.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Check if booking can be cancelled
    if (!["pending", "confirmed"].includes(booking.status)) {
      return res
        .status(400)
        .json({ message: "Booking cannot be cancelled at this stage" });
    }

    const now = new Date();
    const pickupDate = new Date(booking.dates.pickup.date);
    const refundAmount = booking.calculateRefund(now);

    booking.status = "cancelled";
    booking.cancellation = {
      requested: true,
      reason: req.body.reason || "Cancelled by user",
      date: now,
      refundPercentage:
        refundAmount > 0
          ? (refundAmount / booking.pricing.paidAmount) * 100
          : 0,
    };

    if (refundAmount > 0) {
      booking.payment.refundAmount = refundAmount;
      booking.payment.refundDate = now;
      booking.payment.status = "refunded";

      // Update user wallet if refund is due
      if (req.body.refundToWallet) {
        const user = await User.findById(req.user.userId);
        user.wallet.balance += refundAmount;
        user.wallet.transactions.push({
          amount: refundAmount,
          type: "refund",
          description: `Refund for booking ${booking.bookingNumber}`,
        });
        await user.save();
      }
    }

    await booking.save();

    // Update car availability
    const car = await Car.findById(booking.car);
    car.availability.status = "available";
    await car.save();

    res.json({
      message: "Booking cancelled successfully",
      booking,
      refundAmount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status (admin only)
router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    const { status, notes } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = status;
    if (notes) {
      booking.notes.admin = notes;
    }

    // Update car availability based on status
    const car = await Car.findById(booking.car);
    if (status === "confirmed" || status === "active") {
      car.availability.status = "booked";
    } else if (status === "completed" || status === "cancelled") {
      car.availability.status = "available";
    }
    await car.save();

    await booking.save();

    res.json({
      message: "Booking status updated",
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/bookings/:id/payment
// @desc    Process payment for booking
router.post("/:id/payment", authMiddleware, async (req, res) => {
  try {
    const { paymentMethod, amount, transactionId } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    booking.pricing.paidAmount += amount;
    booking.pricing.balance =
      booking.pricing.totalAmount - booking.pricing.paidAmount;

    booking.payment.method = paymentMethod;
    booking.payment.transactionId = transactionId;
    booking.payment.paymentDate = new Date();

    if (booking.pricing.balance <= 0) {
      booking.payment.status = "paid";
      booking.status = "confirmed";

      // Update car availability
      const car = await Car.findById(booking.car);
      car.availability.status = "booked";
      await car.save();
    } else {
      booking.payment.status = "partial";
    }

    await booking.save();

    res.json({
      message: "Payment processed successfully",
      booking,
      balance: booking.pricing.balance,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
