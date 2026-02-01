import { RequestHandler } from "express";
import { findUserById } from "../db/users";

export const authMiddleware: RequestHandler = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    // Decode token - format: userId:email:role
    const decoded = Buffer.from(token, "base64").toString("ascii");
    const [userId, email, role] = decoded.split(":");

    if (!userId || !email) {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    // Verify user exists and is active
    const user = findUserById(userId);
    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "User not found or inactive",
      });
    }

    // Attach user info to request
    (req as any).userId = userId;
    (req as any).userEmail = email;
    (req as any).userRole = role || user.role;

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

// Middleware to check if user is admin
export const adminMiddleware: RequestHandler = (req, res, next) => {
  const userRole = (req as any).userRole;

  if (userRole !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required",
    });
  }

  next();
};
