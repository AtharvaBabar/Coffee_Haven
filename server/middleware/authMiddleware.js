
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify a token when one is provided, but allow guests to continue
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // No token means this is a guest request
    if (!authHeader) {
        return next();
    }

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization format.",
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = {
            userId: decoded.userId,
            role: decoded.role,
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please log in again.",
        });
    }
};

// Require authentication for protected routes
const protect = (req, res, next) => {
    return optionalAuth(req, res, () => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in to access this resource.",
            });
        }

        next();
    });
};

// Restrict access to administrators
const adminOnly = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in first.",
            });
        }

        // Fetch the latest user role from the database
        const user = await User.findById(req.user.userId).select("role");

        if (!user || user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin privileges required.",
            });
        }

        next();
    } catch (error) {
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
