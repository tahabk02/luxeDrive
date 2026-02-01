import { RequestHandler } from "express";

// In-memory bookings storage (replace with database)
const bookings: any[] = [];

export const handleGetUserBookings: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const userBookings = bookings.filter((b) => b.userId === userId);

    return res.json(userBookings);
  } catch (error) {
    console.error("Get bookings error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

export const handleGetBookingById: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { bookingId } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const booking = bookings.find(
      (b) => b.id === bookingId && b.userId === userId,
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.json(booking);
  } catch (error) {
    console.error("Get booking error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch booking",
    });
  }
};

export const handleCreateBooking: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { carId, pickupDate, dropoffDate, pickupLocation, dropoffLocation } =
      req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    if (
      !carId ||
      !pickupDate ||
      !dropoffDate ||
      !pickupLocation ||
      !dropoffLocation
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Calculate days and cost (placeholder)
    const pickup = new Date(pickupDate);
    const dropoff = new Date(dropoffDate);
    const days = Math.ceil(
      (dropoff.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24),
    );
    const pricePerDay = 150; // Placeholder
    const totalCost = days * pricePerDay;

    const newBooking = {
      id: Date.now().toString(),
      userId,
      carId,
      carName: "Luxury Car", // Would be fetched from cars database
      carBrand: "Premium",
      pickupDate,
      dropoffDate,
      pickupLocation,
      dropoffLocation,
      totalCost,
      status: "confirmed",
      confirmationNumber: `LX${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };

    bookings.push(newBooking);

    return res.status(201).json(newBooking);
  } catch (error) {
    console.error("Create booking error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create booking",
    });
  }
};

export const handleCancelBooking: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { bookingId } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const bookingIndex = bookings.findIndex(
      (b) => b.id === bookingId && b.userId === userId,
    );

    if (bookingIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    bookings[bookingIndex].status = "cancelled";

    return res.json({
      success: true,
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    console.error("Cancel booking error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to cancel booking",
    });
  }
};

export const handleDownloadInvoice: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { bookingId } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const booking = bookings.find(
      (b) => b.id === bookingId && b.userId === userId,
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Generate simple text invoice
    const invoice = `
LUXEDRIVE RENTAL INVOICE
========================
Booking #${booking.confirmationNumber}
Date: ${new Date(booking.createdAt).toLocaleDateString()}

Customer: ${(req as any).userEmail}
Car: ${booking.carBrand} ${booking.carName}

Pickup: ${booking.pickupLocation} - ${booking.pickupDate}
Dropoff: ${booking.dropoffLocation} - ${booking.dropoffDate}

Total Cost: $${booking.totalCost.toFixed(2)}
Status: ${booking.status}

Thank you for choosing LuxeDrive!
    `.trim();

    res.set({
      "Content-Type": "text/plain",
      "Content-Disposition": `attachment; filename="invoice-${bookingId}.txt"`,
    });

    return res.send(invoice);
  } catch (error) {
    console.error("Download invoice error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to download invoice",
    });
  }
};
