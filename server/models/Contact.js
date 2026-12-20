
// ========================================
// IMPORTS
// ========================================

const mongoose = require("mongoose");

// ========================================
// CONTACT SCHEMA
// ========================================

// Define the structure and validation rules for contact messages.
const contactSchema = new mongoose.Schema(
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
            trim: true,
            lowercase: true,
            maxlength: 254,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please provide a valid email address.",
            ],
        },

        subject: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },

        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 2000,
        },

        // Track whether the admin has read this message.
        isRead: {
            type: Boolean,
            default: false,
        },
    },
    {
        // Automatically maintain creation and update dates.
        timestamps: true,
    }
);

// ========================================
// CONTACT MODEL
// ========================================

// Create and export the Contact model.
const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;
