
const express = require("express");
const mongoose = require("mongoose");

const Order = require("../models/Order");
const Menu = require("../models/Menu");

const { protect, optionalAuth } = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// CREATE CUSTOMER ORDER
// ========================================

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

        // Validate required customer information
        if (
            typeof customerName !== "string" ||
            !customerName.trim() ||
            typeof customerEmail !== "string" ||
            !customerEmail.trim() ||
            typeof customerPhone !== "string" ||
            !customerPhone.trim() ||
            typeof customerAddress !== "string" ||
            !customerAddress.trim() ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required order details.",
            });
        }

        // Normalize customer information
        const normalizedName = customerName.trim();
        const normalizedEmail = customerEmail.trim().toLowerCase();
        const normalizedPhone = customerPhone.trim();
        const normalizedAddress = customerAddress.trim();

        // Validate email format and domain structure
        const emailRegex =
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

        if (
            normalizedEmail.length > 254 ||
            !emailRegex.test(normalizedEmail)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address.",
            });
        }

        // Validate Indian mobile number (10 digits, starting from 6-9)
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!phoneRegex.test(normalizedPhone)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid 10-digit mobile number.",
            });
        }

        // Prevent excessively long customer information
        if (
            normalizedName.length > 100 ||
            normalizedAddress.length > 500
        ) {
            return res.status(400).json({
                success: false,
                message: "Some customer details exceed the allowed length.",
            });
        }

        // Limit the number of products in a single order
        if (items.length > 50) {
            return res.status(400).json({
                success: false,
                message: "An order cannot contain more than 50 items.",
            });
        }

        let calculatedTotal = 0;
        const verifiedItems = [];
        const usedProductIds = new Set();

        // Verify products and calculate prices using database values
        for (const item of items) {
            if (
                !item ||
                typeof item !== "object" ||
                Array.isArray(item) ||
                !mongoose.Types.ObjectId.isValid(item.productId) ||
                !Number.isSafeInteger(item.quantity) ||
                item.quantity < 1 ||
                item.quantity > 100
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product or quantity.",
                });
            }

            // Prevent duplicate product entries in one order
            const productId = item.productId.toString();

            if (usedProductIds.has(productId)) {
                return res.status(400).json({
                    success: false,
                    message: "Duplicate products are not allowed in an order.",
                });
            }

            usedProductIds.add(productId);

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
                quantity: item.quantity,
            });

            calculatedTotal += product.price * item.quantity;
        }

        // Ensure the calculated order total is a valid number
        if (!Number.isFinite(calculatedTotal)) {
            return res.status(400).json({
                success: false,
                message: "Unable to calculate the order total.",
            });
        }

        // Link the order to the logged-in customer when available
        const order = await Order.create({
            user: req.user ? req.user.userId : null,
            customerName: normalizedName,
            customerEmail: normalizedEmail,
            customerPhone: normalizedPhone,
            customerAddress: normalizedAddress,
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

// ========================================
// CUSTOMER ORDER HISTORY
// ========================================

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
