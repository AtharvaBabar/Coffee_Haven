
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import the MongoDB connection function.
const connectDB = require("./config/db");

// Import contact routes.
const contactRoutes = require("./routes/contactRoutes");

// Initialize the Express application.
const app = express();

// Read the port from environment variables.
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic API route to check whether the server is running.
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Coffee Haven API!",
    });
});

// Contact form API routes.
app.use("/api/contact", contactRoutes);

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
