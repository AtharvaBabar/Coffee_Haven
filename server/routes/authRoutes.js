
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Validate email format.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Generate an authentication token.
const generateToken = (user) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing from environment variables.");
    }

    return jwt.sign(
        {
            userId: user._id,
            role: user.role,

            // Include the current token version for session invalidation.
            tokenVersion: user.tokenVersion ?? 0,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

// Return safe user information without the password.
const getUserDetails = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
});

// POST /api/auth/register - Register a new customer.
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate that all submitted values are strings.
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid name, email and password.",
            });
        }

        // Clean the name and email.
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Validate required fields.
        if (!cleanName || !cleanEmail || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email and password.",
            });
        }

        // Validate name and email lengths.
        if (cleanName.length > 100 || cleanEmail.length > 254) {
            return res.status(400).json({
                success: false,
                message: "Name or email exceeds the allowed length.",
            });
        }

        // Validate email format.
        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        // Validate password length.
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters.",
            });
        }

        // bcrypt only uses the first 72 bytes of a password.
        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                success: false,
                message: "Password must not exceed 72 bytes.",
            });
        }

        // Check whether the email is already registered.
        const existingUser = await User.findOne({
            email: cleanEmail,
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists.",
            });
        }

        // Hash the password before saving it.
        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: cleanName,
            email: cleanEmail,
            password: hashedPassword,
        });

        // Generate authentication token.
        const token = generateToken(user);

        return res.status(201).json({
            success: true,
            message: "Registration successful!",
            token,
            user: getUserDetails(user),
        });
    } catch (error) {
        console.error("Registration error:", error.message);

        // Handle duplicate email errors, including simultaneous requests.
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to register. Please try again.",
        });
    }
});

// POST /api/auth/login - Login an existing customer.
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate submitted values.
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid email and password.",
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        if (
            cleanEmail.length > 254 ||
            !emailPattern.test(cleanEmail) ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        // Find the registered user.
        const user = await User.findOne({
            email: cleanEmail,
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        // Compare the entered password with its stored hash.
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        // Generate authentication token.
        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: getUserDetails(user),
        });
    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to login. Please try again.",
        });
    }
});

module.exports = router;
