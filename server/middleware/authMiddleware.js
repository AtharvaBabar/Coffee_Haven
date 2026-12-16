
const jwt = require("jsonwebtoken");

// Verify JWT and protect private API routes
const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Check whether the authorization token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login.",
            });
        }

        // Extract the token from the Authorization header
        const token = authHeader.split(" ")[1];

        // Verify the token using the private JWT secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach authenticated user information to the request
        req.user = {
            userId: decoded.userId,
            role: decoded.role,
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token.",
        });
    }
};

// Restrict access to administrator accounts
const adminOnly = (req, res, next) => {
    if (req.user?.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Administrator access required.",
        });
    }

    next();
};

module.exports = { protect, adminOnly };
