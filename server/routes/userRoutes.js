
// ========================================
// IMPORTS AND CONFIGURATION
// ========================================

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Validate email format.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validate that the request body is a plain object.
const isValidRequestBody = (body) =>
    body !== null &&
    typeof body === "object" &&
    !Array.isArray(body);

// Validate the authenticated user's ID.
const isValidUserId = (userId) =>
    mongoose.Types.ObjectId.isValid(userId);

// ========================================
// CUSTOMER PROFILE
// ========================================

// Get the logged-in customer's profile.
router.get("/profile", protect, async (req, res) => {
    try {
        // Validate the authenticated user's ID.
        if (!isValidUserId(req.user.userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID.",
            });
        }

        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        console.error("Profile fetch error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch profile.",
        });
    }
});

// Update the customer's name and email.
router.put("/profile", protect, async (req, res) => {
    try {
        // Validate the authenticated user's ID.
        if (!isValidUserId(req.user.userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID.",
            });
        }

        // Validate the request body.
        if (!isValidRequestBody(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid profile information.",
            });
        }

        const { name, email } = req.body;

        // Validate input types.
        if (
            typeof name !== "string" ||
            typeof email !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid name and email.",
            });
        }

        const cleanName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // Validate required fields.
        if (!cleanName || !normalizedEmail) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required.",
            });
        }

        // Validate field lengths.
        if (
            cleanName.length > 100 ||
            normalizedEmail.length > 254
        ) {
            return res.status(400).json({
                success: false,
                message: "Name or email exceeds the allowed length.",
            });
        }

        // Validate email format.
        if (!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        // Check whether another user already uses this email.
        const existingUser = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: req.user.userId },
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "This email address is already registered.",
            });
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user.userId,
            {
                name: cleanName,
                email: normalizedEmail,
            },
            {
                new: true,
                runValidators: true,
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            data: updatedUser,
        });
    } catch (error) {
        console.error("Profile update error:", error.message);

        // Handle duplicate email errors.
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This email address is already registered.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update profile.",
        });
    }
});

// ========================================
// CUSTOMER PASSWORD MANAGEMENT
// ========================================

// Change the customer's password.
router.put("/change-password", protect, async (req, res) => {
    try {
        // Validate the authenticated user's ID.
        if (!isValidUserId(req.user.userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID.",
            });
        }

        // Validate the request body.
        if (!isValidRequestBody(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid password information.",
            });
        }

        const { currentPassword, newPassword } = req.body;

        // Validate password input types and required values.
        if (
            typeof currentPassword !== "string" ||
            typeof newPassword !== "string" ||
            !currentPassword ||
            !newPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "Both password fields are required.",
            });
        }

        // Validate new password length.
        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "New password must contain at least 8 characters.",
            });
        }

        // bcrypt processes a maximum of 72 password bytes.
        if (
            Buffer.byteLength(currentPassword, "utf8") > 72 ||
            Buffer.byteLength(newPassword, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must not exceed 72 bytes.",
            });
        }

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        // Verify the current password.
        const isPasswordCorrect = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect.",
            });
        }

        // Hash the new password before saving it.
        user.password = await bcrypt.hash(newPassword, 12);
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password changed successfully!",
        });
    } catch (error) {
        console.error("Password change error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to change password.",
        });
    }
});

// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;
