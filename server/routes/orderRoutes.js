
const express = require("express");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Menu = require("../models/Menu");

const router = express.Router();

// POST /api/orders - Create a new order
router.post("/", async (req, res) => {
    try {
        const { customer, items } = req.body;

        // Validate customer information
        if (
            !customer?.name ||
            !customer?.email ||
            !customer?.phone ||
            !customer?.address
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all customer details.",
            });
        }

        // Validate cart items
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty.",
            });
        }

        // Fetch actual product prices from MongoDB
        const orderItems = [];
        let totalAmount = 0;

        for (const item of items) {
            if (
                !mongoose.isValidObjectId(item.productId) ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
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
                    message: "A product in your cart was not found.",
                });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
            });

            totalAmount += product.price * item.quantity;
        }

        // Save the order in MongoDB
        const order = await Order.create({
            customer,
            items: orderItems,
            totalAmount,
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
            message: "Unable to place your order.",
        });
    }
});

module.exports = router;
