
// ========================================
// IMPORTS AND CONFIGURATION
// ========================================

const express = require("express");
const Contact = require("../models/Contact");

// Create an Express router for contact-related routes.
const router = express.Router();

// ========================================
// CONTACT FORM
// ========================================

// Handle contact form submissions.
router.post("/", async (req, res) => {
    try {
        // Ensure the request body is a valid object.
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid contact information.",
            });
        }

        const { name, email, subject, message } = req.body;

        // Ensure all required fields are strings.
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid information in all fields.",
            });
        }

        // Remove unnecessary spaces and normalize the email.
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanSubject = subject.trim();
        const cleanMessage = message.trim();

        // Check that no field is empty.
        if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields.",
            });
        }

        // Validate email format.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            cleanEmail.length > 254 ||
            !emailPattern.test(cleanEmail)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        // Prevent excessively large submissions.
        if (
            cleanName.length > 100 ||
            cleanSubject.length > 150 ||
            cleanMessage.length > 2000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length.",
            });
        }

        // Create and save the contact message in MongoDB.
        const newContact = await Contact.create({
            name: cleanName,
            email: cleanEmail,
            subject: cleanSubject,
            message: cleanMessage,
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

// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;
