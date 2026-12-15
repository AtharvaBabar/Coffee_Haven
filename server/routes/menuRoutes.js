
const express = require("express");
const Menu = require("../models/Menu");

// Create an Express router for menu-related routes.
const router = express.Router();

// Get all menu products.
router.get("/", async (req, res) => {
    try {
        const menuItems = await Menu.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: menuItems.length,
            data: menuItems,
        });
    } catch (error) {
        console.error("Menu fetch error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch menu items.",
        });
    }
});

module.exports = router;
