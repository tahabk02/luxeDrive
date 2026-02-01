const express = require("express");
const router = express.Router();
const Car = require("../models/Car");
const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/auth");
const adminMiddleware = require("../middleware/admin");

// @route   GET /api/cars
// @desc    Get all cars with filters
router.get("/", async (req, res) => {
  try {
    const {
      category,
      brand,
      minPrice,
      maxPrice,
      status,
      location,
      features,
      sortBy,
      page = 1,
      limit = 12,
    } = req.query;

    const query = { isActive: true };

    // Apply filters
    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (status) query["availability.status"] = status;
    if (location) query["location.city"] = new RegExp(location, "i");

    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }

    // Features filter (if features is an array)
    if (features) {
      const featureList = Array.isArray(features) ? features : [features];
      query["features.name"] = { $in: featureList };
    }

    // Sorting
    let sort = {};
    switch (sortBy) {
      case "price_asc":
        sort.pricePerDay = 1;
        break;
      case "price_desc":
        sort.pricePerDay = -1;
        break;
      case "rating":
        sort["ratings.average"] = -1;
        break;
      case "popular":
        sort.bookingsCount = -1;
        break;
      default:
        sort.createdAt = -1;
    }

    // Pagination
    const skip = (page - 1) * limit;

    const cars = await Car.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .populate("ratings.reviews.user", "firstName lastName avatar");

    const total = await Car.countDocuments(query);

    res.json({
      cars,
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

// @route   GET /api/cars/:id
// @desc    Get car by ID
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate(
      "ratings.reviews.user",
      "firstName lastName avatar",
    );

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    // Check availability for next 30 days
    const availability = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);

      availability.push({
        date: date.toISOString().split("T")[0],
        available: car.isAvailable(startDate, endDate),
      });
    }

    // Get similar cars
    const similarCars = await Car.find({
      category: car.category,
      _id: { $ne: car._id },
      isActive: true,
    }).limit(4);

    res.json({
      car,
      availability,
      similarCars,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/cars/:id/check-availability
// @desc    Check car availability for specific dates
router.post("/:id/check-availability", async (req, res) => {
  try {
    const { startDate, endDate } = req.body;
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const available = car.isAvailable(start, end);

    // Check for existing bookings
    const existingBooking = await Booking.findOne({
      car: car._id,
      $or: [
        {
          "dates.pickup.date": { $lte: end },
          "dates.dropoff.date": { $gte: start },
        },
        {
          "dates.pickup.date": { $gte: start, $lte: end },
        },
      ],
      status: { $in: ["confirmed", "active", "pending"] },
    });

    res.json({
      available: available && !existingBooking,
      car,
      dates: {
        start: startDate,
        end: endDate,
        days: Math.ceil((end - start) / (1000 * 60 * 60 * 24)),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/cars/:id/reviews
// @desc    Add review to car
router.post("/:id/reviews", authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    // Check if user has already reviewed this car
    const existingReview = car.ratings.reviews.find(
      (review) => review.user.toString() === req.user.userId,
    );

    if (existingReview) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this car" });
    }

    // Add review
    car.ratings.reviews.push({
      user: req.user.userId,
      rating,
      comment,
    });

    // Update average rating
    car.updateRating();
    await car.save();

    const populatedCar = await Car.findById(req.params.id).populate(
      "ratings.reviews.user",
      "firstName lastName avatar",
    );

    res.json({
      message: "Review added successfully",
      reviews: populatedCar.ratings.reviews,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/cars/featured
// @desc    Get featured cars
router.get("/featured/featured", async (req, res) => {
  try {
    const featuredCars = await Car.find({
      isFeatured: true,
      isActive: true,
      "availability.status": "available",
    }).limit(6);

    res.json(featuredCars);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/cars/stats/overview
// @desc    Get cars statistics
router.get("/stats/overview", adminMiddleware, async (req, res) => {
  try {
    const totalCars = await Car.countDocuments();
    const availableCars = await Car.countDocuments({
      "availability.status": "available",
    });
    const bookedCars = await Car.countDocuments({
      "availability.status": "booked",
    });
    const maintenanceCars = await Car.countDocuments({
      "availability.status": "maintenance",
    });

    // Top performing cars
    const topCars = await Car.find()
      .sort({ bookingsCount: -1 })
      .limit(5)
      .select("name brand pricePerDay bookingsCount revenue");

    res.json({
      totalCars,
      availableCars,
      bookedCars,
      maintenanceCars,
      topCars,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
