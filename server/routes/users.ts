import { RequestHandler } from "express";

// In-memory user profiles (replace with database)
const userProfiles: Map<string, any> = new Map();

export const handleGetProfile: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId; // From auth middleware

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const profile = userProfiles.get(userId);

    if (!profile) {
      // Return default profile if not found
      return res.json({
        id: userId,
        email: (req as any).userEmail || "user@example.com",
        firstName: "User",
        lastName: "Name",
        phone: "",
        address: "",
        city: "",
        zipCode: "",
        country: "",
        licenseNumber: "",
        licenseExpiry: "",
        createdAt: new Date().toISOString(),
      });
    }

    return res.json(profile);
  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
};

export const handleUpdateProfile: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const {
      firstName,
      lastName,
      phone,
      address,
      city,
      zipCode,
      country,
      licenseNumber,
      licenseExpiry,
    } = req.body;

    const updatedProfile = {
      id: userId,
      email: (req as any).userEmail || "user@example.com",
      firstName: firstName || "User",
      lastName: lastName || "Name",
      phone: phone || "",
      address: address || "",
      city: city || "",
      zipCode: zipCode || "",
      country: country || "",
      licenseNumber: licenseNumber || "",
      licenseExpiry: licenseExpiry || "",
      createdAt: new Date().toISOString(),
    };

    userProfiles.set(userId, updatedProfile);

    return res.json(updatedProfile);
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};

export const handleChangePassword: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const { currentPassword, newPassword, confirmPassword } = req.body;

    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // In production, verify currentPassword against hashed password in database
    // For now, just accept it

    return res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
};

export const handleUploadProfileImage: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    // In production, upload to cloud storage (S3, Cloudinary, etc.)
    // For now, just return a placeholder URL
    const imageUrl = `/uploads/profiles/${userId}-${Date.now()}.jpg`;

    return res.json({
      imageUrl,
    });
  } catch (error) {
    console.error("Upload image error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to upload image",
    });
  }
};
