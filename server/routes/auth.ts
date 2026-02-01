import { RequestHandler } from "express";
import {
  findUserByEmail,
  findUserById,
  createUser,
  getUserPublicData,
} from "../db/users";

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export const handleRegister: RequestHandler = (req, res) => {
  try {
    const { firstName, lastName, email, password, phone } =
      req.body as RegisterRequest;

    // Validation
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Check if user exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Create new user with client role
    const newUser = createUser({
      firstName,
      lastName,
      email,
      password, // WARNING: Never store plain passwords in production! Use bcrypt
      phone: phone || "",
      role: "client", // New users are clients by default
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful! Please login.",
      user: getUserPublicData(newUser),
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

// Login handler
export const handleLogin: RequestHandler = (req, res) => {
  try {
    const { email, password } = req.body as LoginRequest;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user
    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check password (in production, use bcrypt.compare)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Your account has been deactivated",
      });
    }

    // Generate token
    const token = Buffer.from(`${user.id}:${user.email}:${user.role}`).toString(
      "base64",
    );

    // Update last login
    user.lastLogin = new Date();

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

// Logout handler
export const handleLogout: RequestHandler = (req, res) => {
  return res.json({
    success: true,
    message: "Logout successful",
  });
};

// Get current user
export const handleGetUser: RequestHandler = (req, res) => {
  try {
    // Get token from auth middleware (already decoded)
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "No user authenticated",
      });
    }

    const user = findUserById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("GetUser error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to get user",
    });
  }
};
