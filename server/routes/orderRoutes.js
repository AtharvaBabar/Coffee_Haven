
const express = require("express");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Menu = require("../models/Menu");
const { protect, optionalAuth } = require("../middleware/authMiddleware");

const router = express.Router();

// Create an order for either a guest or a logged-in customer
router.post("/", optionalAuth, async (req, res) => {
    try {
        const {
            customerName,
            customerEmail,
            customerPhone,
            customerAddress,
            items,
        } = req.body;

        // Validate customer information
        if (
            !customerName ||
            !customerEmail ||
            !customerPhone ||
            !customerAddress ||
            !items ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required order details.",
            });
        }

        let calculatedTotal = 0;
        const verifiedItems = [];

        // Verify products and calculate prices using database values
        for (const item of items) {
            if (
                !mongoose.Types.ObjectId.isValid(item.productId) ||
                !Number.isInteger(Number(item.quantity)) ||
                Number(item.quantity) < 1
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product or quantity.",
                });
            }

            const product = await Menu.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "One of the selected products was not found.",
                });
            }

            verifiedItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: Number(item.quantity),
            });

            calculatedTotal += product.price * Number(item.quantity);
        }

        // Link the order to the logged-in customer when available
        const order = await Order.create({
            user: req.user ? req.user.userId : null,
            customerName,
            customerEmail,
            customerPhone,
            customerAddress,
            items: verifiedItems,
            totalAmount: calculatedTotal,
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            data: order,
        });
    } catch (error) {
        console.error("Order creation error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to place order.",
        });
    }
});

// Get orders belonging to the logged-in customer
router.get("/my-orders", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.userId,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            data: orders,
        });
    } catch (error) {
        console.error("Fetch customer orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch your orders.",
        });
    }
});

module.exports = router;
