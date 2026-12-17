
const express = require("express");
const cors = require("cors");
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

// Middleware
app.use(cors());
app.use(express.json());

// Basic API health-check route.
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Coffee Haven API!",
    });
});

// Register API routes.
app.use("/api/contact", contactRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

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
