
const mongoose = require("mongoose");

// Connect to the Coffee Haven MongoDB database.
const connectDB = async () => {
    // Make sure the MongoDB connection string is configured.
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing from the environment variables.");
    }

    // Establish the MongoDB connection.
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");
};

module.exports = connectDB;
