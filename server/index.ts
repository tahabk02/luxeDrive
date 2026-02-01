import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleLogin,
  handleRegister,
  handleLogout,
  handleGetUser,
} from "./routes/auth";
import {
  handleGetProfile,
  handleUpdateProfile,
  handleChangePassword,
  handleUploadProfileImage,
} from "./routes/users";
import {
  handleGetUserBookings,
  handleGetBookingById,
  handleCreateBooking,
  handleCancelBooking,
  handleDownloadInvoice,
} from "./routes/bookings";
import {
  handleGetAllCars,
  handleGetFeaturedCars,
  handleGetCarById,
  handleCheckAvailability,
} from "./routes/cars";
import { authMiddleware } from "./middleware/auth";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Authentication routes (no auth required)
  app.post("/api/auth/register", handleRegister);
  app.post("/api/auth/login", handleLogin);
  app.post("/api/auth/logout", handleLogout);
  app.get("/api/auth/user", handleGetUser);

  // User profile routes (auth required)
  app.get("/api/users/profile", authMiddleware, handleGetProfile);
  app.put("/api/users/profile", authMiddleware, handleUpdateProfile);
  app.post("/api/users/change-password", authMiddleware, handleChangePassword);
  app.post(
    "/api/users/profile-image",
    authMiddleware,
    handleUploadProfileImage,
  );

  // Booking routes (auth required)
  app.get("/api/bookings/my-bookings", authMiddleware, handleGetUserBookings);
  app.get("/api/bookings/:bookingId", authMiddleware, handleGetBookingById);
  app.post("/api/bookings", authMiddleware, handleCreateBooking);
  app.post(
    "/api/bookings/:bookingId/cancel",
    authMiddleware,
    handleCancelBooking,
  );
  app.get(
    "/api/bookings/:bookingId/invoice",
    authMiddleware,
    handleDownloadInvoice,
  );

  // Cars routes (public)
  app.get("/api/cars", handleGetAllCars);
  app.get("/api/cars/featured", handleGetFeaturedCars);
  app.get("/api/cars/:carId", handleGetCarById);
  app.post("/api/cars/:carId/availability", handleCheckAvailability);

  return app;
}
