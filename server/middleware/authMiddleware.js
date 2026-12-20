
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

// Verify a token when one is provided, but allow guests to continue.
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // No token means this is a guest request.
    if (!authHeader) {
        return next();
    }

    // Validate Bearer token format.
    const parts = authHeader.split(" ");

    if (
        parts.length !== 2 ||
        parts[0] !== "Bearer" ||
        !parts[1]
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization format.",
        });
    }

    // Ensure the JWT secret is configured.
    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is missing from environment variables.");

        return res.status(500).json({
            success: false,
            message: "Authentication service is unavailable.",
        });
    }

    const token = parts[1];

    try {
        // Verify the JWT using the secret stored in environment variables.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Ensure the token contains a valid MongoDB user ID.
        if (
            !decoded.userId ||
            !mongoose.Types.ObjectId.isValid(decoded.userId)
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload. Please log in again.",
            });
        }

        // Attach authenticated user information to the request.
        req.user = {
            userId: decoded.userId,
            role: decoded.role,
        };

        return next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please log in again.",
        });
    }
};

// Require authentication for protected routes.
const protect = (req, res, next) => {
    return optionalAuth(req, res, () => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in to access this resource.",
            });
        }

        return next();
    });
};

// Restrict access to administrators.
const adminOnly = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in first.",
            });
        }

        // Fetch the latest user role from the database.
        const user = await User.findById(req.user.userId).select("role");

        // Check whether the user exists and currently has admin privileges.
        if (!user || user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin privileges required.",
            });
        }

        return next();
    } catch (error) {
        console.error("Admin authorization error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to verify administrator access.",
        });
    }
};

module.exports = {
    optionalAuth,
    protect,
    adminOnly,
};
