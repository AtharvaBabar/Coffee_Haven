
const express = require("express");
const Contact = require("../models/Contact");

// Create an Express router for contact-related routes.
const router = express.Router();

// Handle contact form submissions.
router.post("/", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Check that all required fields are provided.
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields.",
            });
        }

        // Basic email format validation.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        // Create and save the contact message in MongoDB.
        const newContact = await Contact.create({
            name,
            email,
            subject,
            message,
        });

        return res.status(201).json({
            success: true,
            message: "Your message has been submitted successfully!",
            data: {
                id: newContact._id,
            },
        });
    } catch (error) {
        console.error("Contact form error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again later.",
        });
    }
});

module.exports = router;
