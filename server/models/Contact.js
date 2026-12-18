
const mongoose = require("mongoose");

// Define the structure of a contact message.
const contactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },

        subject: {
            type: String,
            required: true,
            trim: true,
        },

        message: {
            type: String,
            required: true,
            trim: true,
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

// Create and export the Contact model.
const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;
