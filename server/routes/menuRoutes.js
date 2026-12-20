
const express = require("express");
const Menu = require("../models/Menu");

// Create an Express router for menu-related routes.
const router = express.Router();

// Get menu products with optional search and category filters.
router.get("/", async (req, res) => {
    try {
        const { search, category } = req.query;

        // Build the database query dynamically.
        const filter = {};

        // Search products by name or description.
        if (search) {
            if (typeof search !== "string" || search.trim().length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid search query.",
                });
            }

            const searchTerm = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { name: { $regex: searchTerm, $options: "i" } },
                { description: { $regex: searchTerm, $options: "i" } },
            ];
        }

        // Filter products by category.
        if (category) {
            if (!["Hot Coffee", "Cold Coffee"].includes(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid menu category.",
                });
            }

            filter.category = category;
        }

        // Fetch matching products, newest first.
        const menuItems = await Menu.find(filter).sort({ createdAt: -1 });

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
