
const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
require("dotenv").config();

// Import the MongoDB connection function.
const connectDB = require("./config/db");

// Import API routes.
const contactRoutes = require("./routes/contactRoutes");
const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Initialize the Express application.
const app = express();

// Read the port from environment variables.
const PORT = process.env.PORT || 5000;

// Configure rate limiting for sensitive endpoints.
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many authentication attempts. Please try again later.",
    },
});

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many contact submissions. Please try again later.",
    },
});

const orderLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many order requests. Please try again later.",
    },
});

// Allow requests from the frontend application.
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
    })
);

// Parse incoming JSON requests with a size limit.
app.use(express.json({ limit: "10kb" }));

// Basic API health-check route.
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Coffee Haven API!",
    });
});

// Apply rate limits before registering the corresponding routes.
app.use("/api/auth", authLimiter);
app.post("/api/contact", contactLimiter);
app.post("/api/orders", orderLimiter);

// Register API routes.
app.use("/api/contact", contactRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// Handle requests to unknown API routes.
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found.",
    });
});

// Central error-handling middleware.
app.use((error, req, res, next) => {
    console.error("Server error:", error.message);

    // Handle malformed JSON requests.
    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body.",
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error.",
    });
});

// Connect to MongoDB before starting the server.
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Coffee Haven server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

// Start the application.
startServer();
