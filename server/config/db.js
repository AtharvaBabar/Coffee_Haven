
const mongoose = require("mongoose");

// Connect to the local Coffee Haven MongoDB database.
const connectDB = async () => {
    try {
        // Make sure the MongoDB connection string is configured.
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from the environment variables.");
        }

        // Establish the MongoDB connection.
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);

        // Stop the application if the database connection fails.
        process.exit(1);
    }
};

module.exports = connectDB;
