
const mongoose = require("mongoose");

// User schema for customer registration and authentication.
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 254,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email address.",
            ],
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            maxlength: 128,
        },

        // Increment this value to invalidate previously issued tokens.
        tokenVersion: {
            type: Number,
            default: 0,
        },

        // Customer or administrator account.
        role: {
            type: String,
            enum: ["customer", "admin"],
            default: "customer",
        },
    },
    { timestamps: true }
);

// Create and export the User model.
const User = mongoose.model("User", userSchema);

module.exports = User;
