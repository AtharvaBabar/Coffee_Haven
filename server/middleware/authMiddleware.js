
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

// Verify a token when one is provided, but allow guests to continue.
const optionalAuth = async (req, res, next) => {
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

    try {
        // Verify the JWT using the configured secret.
        const decoded = jwt.verify(parts[1], process.env.JWT_SECRET);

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

        // Ensure the token contains a valid version number.
        if (
            !Number.isInteger(decoded.tokenVersion) ||
            decoded.tokenVersion < 0
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid token. Please log in again.",
            });
        }

        // Fetch the latest account information from MongoDB.
        const user = await User.findById(decoded.userId).select(
            "role tokenVersion"
        );

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found. Please log in again.",
            });
        }

        // Reject tokens issued before the account's latest token version.
        if (decoded.tokenVersion !== (user.tokenVersion ?? 0)) {
            return res.status(401).json({
                success: false,
                message: "Your session has expired. Please log in again.",
            });
        }

        // Attach the latest authenticated user information to the request.
        req.user = {
            userId: user._id.toString(),
            role: user.role,
        };

        return next();
    } catch (error) {
        // Handle invalid or expired JWTs.
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token. Please log in again.",
            });
        }

        console.error("Authentication error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to verify authentication.",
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
