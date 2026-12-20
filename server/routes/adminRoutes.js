
// ========================================
// IMPORTS AND CONFIGURATION
// ========================================

const express = require("express");
const mongoose = require("mongoose");

const User = require("../models/User");
const Menu = require("../models/Menu");
const Order = require("../models/Order");
const Contact = require("../models/Contact");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// ADMIN ORDER MANAGEMENT
// ========================================

// Get all customer orders (admin only).
router.get("/orders", protect, adminOnly, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        console.error("Admin orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch customer orders.",
        });
    }
});

// Update an order's status (admin only).
router.put("/orders/:id/status", protect, adminOnly, async (req, res) => {
    try {
        // Validate the order ID before querying MongoDB.
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID.",
            });
        }

        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Confirmed",
            "Preparing",
            "Out for Delivery",
            "Delivered",
            "Cancelled",
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status.",
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found.",
            });
        }

        order.status = status;
        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully.",
            order,
        });
    } catch (error) {
        console.error("Update order status error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update order status.",
        });
    }
});

// ========================================
// ADMIN PRODUCT MANAGEMENT
// ========================================

// Get all products for admin management.
router.get("/products", protect, adminOnly, async (req, res) => {
    try {
        const products = await Menu.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: products.length,
            products,
        });
    } catch (error) {
        console.error("Admin products fetch error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch products.",
        });
    }
});

// Add a new menu product.
router.post("/products", protect, adminOnly, async (req, res) => {
    try {
        const { name, description, price, category, image } = req.body;

        // Validate required fields and their data types.
        if (
            typeof name !== "string" ||
            typeof description !== "string" ||
            typeof category !== "string" ||
            typeof image !== "string" ||
            price === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid product details.",
            });
        }

        const trimmedName = name.trim();
        const trimmedDescription = description.trim();
        const trimmedImage = image.trim();

        // Validate text fields and their maximum lengths.
        if (
            !trimmedName ||
            trimmedName.length > 100 ||
            !trimmedDescription ||
            trimmedDescription.length > 500 ||
            !trimmedImage ||
            trimmedImage.length > 500
        ) {
            return res.status(400).json({
                success: false,
                message: "Product details are missing or exceed the allowed length.",
            });
        }

        // Validate the product price.
        if (
            (typeof price !== "number" && typeof price !== "string") ||
            (typeof price === "string" && !price.trim()) ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid product price.",
            });
        }

        // Only allow supported menu categories.
        if (!["Hot Coffee", "Cold Coffee"].includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product category.",
            });
        }

        const product = await Menu.create({
            name: trimmedName,
            description: trimmedDescription,
            price: Number(price),
            category,
            image: trimmedImage,
        });

        return res.status(201).json({
            success: true,
            message: "Product added successfully.",
            product,
        });
    } catch (error) {
        console.error("Add product error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add product.",
        });
    }
});

// Update an existing menu product.
router.put("/products/:id", protect, adminOnly, async (req, res) => {
    try {
        // Validate the product ID before querying MongoDB.
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID.",
            });
        }

        const { name, description, price, category, image } = req.body;

        // Validate required fields and their data types.
        if (
            typeof name !== "string" ||
            typeof description !== "string" ||
            typeof category !== "string" ||
            typeof image !== "string" ||
            price === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid product details.",
            });
        }

        const trimmedName = name.trim();
        const trimmedDescription = description.trim();
        const trimmedImage = image.trim();

        // Validate text fields and their maximum lengths.
        if (
            !trimmedName ||
            trimmedName.length > 100 ||
            !trimmedDescription ||
            trimmedDescription.length > 500 ||
            !trimmedImage ||
            trimmedImage.length > 500
        ) {
            return res.status(400).json({
                success: false,
                message: "Product details are missing or exceed the allowed length.",
            });
        }

        // Validate the product price.
        if (
            (typeof price !== "number" && typeof price !== "string") ||
            (typeof price === "string" && !price.trim()) ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid product price.",
            });
        }

        // Only allow supported menu categories.
        if (!["Hot Coffee", "Cold Coffee"].includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product category.",
            });
        }

        const product = await Menu.findByIdAndUpdate(
            req.params.id,
            {
                name: trimmedName,
                description: trimmedDescription,
                price: Number(price),
                category,
                image: trimmedImage,
            },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully.",
            product,
        });
    } catch (error) {
        console.error("Update product error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update product.",
        });
    }
});

// Delete a menu product.
router.delete("/products/:id", protect, adminOnly, async (req, res) => {
    try {
        // Validate the product ID before querying MongoDB.
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID.",
            });
        }

        const product = await Menu.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully.",
        });
    } catch (error) {
        console.error("Delete product error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete product.",
        });
    }
});

// ========================================
// ADMIN CUSTOMER MESSAGE MANAGEMENT
// ========================================

// Get all customer contact messages.
router.get("/messages", protect, adminOnly, async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: messages.length,
            messages,
        });
    } catch (error) {
        console.error("Admin messages fetch error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch customer messages.",
        });
    }
});

// Update a message's read status.
router.put("/messages/:id/read", protect, adminOnly, async (req, res) => {
    try {
        // Validate the message ID before querying MongoDB.
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID.",
            });
        }

        const { isRead } = req.body;

        if (typeof isRead !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid read status.",
            });
        }

        const message = await Contact.findByIdAndUpdate(
            req.params.id,
            { isRead },
            { new: true, runValidators: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: "Customer message not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Message read status updated successfully.",
            contactMessage: message,
        });
    } catch (error) {
        console.error("Update message status error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update message status.",
        });
    }
});

// Delete a customer contact message.
router.delete("/messages/:id", protect, adminOnly, async (req, res) => {
    try {
        // Validate the message ID before querying MongoDB.
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID.",
            });
        }

        const message = await Contact.findByIdAndDelete(req.params.id);

        if (!message) {
            return res.status(404).json({
                success: false,
                message: "Customer message not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer message deleted successfully.",
        });
    } catch (error) {
        console.error("Delete customer message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete customer message.",
        });
    }
});

// ========================================
// ADMIN CUSTOMER MANAGEMENT
// ========================================

// Get all registered customers with order counts and spending.
router.get("/customers", protect, adminOnly, async (req, res) => {
    try {
        // Validate the optional customer search query.
        if (
            req.query.search !== undefined &&
            (typeof req.query.search !== "string" ||
                req.query.search.length > 100)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer search query.",
            });
        }

        const search = req.query.search?.trim();

        // Only retrieve customer accounts, not admin accounts.
        const filter = { role: "customer" };

        // Search customers by name or email.
        if (search) {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { name: { $regex: escapedSearch, $options: "i" } },
                { email: { $regex: escapedSearch, $options: "i" } },
            ];
        }

        // Fetch matching customers, newest first.
        const customers = await User.find(filter)
            .select("name email createdAt")
            .sort({ createdAt: -1 })
            .lean();

        const customerIds = customers.map((customer) => customer._id);

        // Calculate order count and spending for each customer.
        const orderStats = await Order.aggregate([
            {
                $match: {
                    user: { $in: customerIds },
                },
            },
            {
                $group: {
                    _id: "$user",
                    totalOrders: { $sum: 1 },
                    totalSpent: {
                        $sum: {
                            $cond: [
                                { $ne: ["$status", "Cancelled"] },
                                "$totalAmount",
                                0,
                            ],
                        },
                    },
                },
            },
        ]);

        // Map order statistics to their corresponding customers.
        const statsMap = new Map(
            orderStats.map((stat) => [stat._id.toString(), stat])
        );

        const customerList = customers.map((customer) => {
            const stats = statsMap.get(customer._id.toString());

            return {
                ...customer,
                totalOrders: stats?.totalOrders || 0,
                totalSpent: stats?.totalSpent || 0,
            };
        });

        return res.status(200).json({
            success: true,
            count: customerList.length,
            customers: customerList,
        });
    } catch (error) {
        console.error("Admin customers fetch error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch customers.",
        });
    }
});

// Get an individual customer's details and order history.
router.get("/customers/:id", protect, adminOnly, async (req, res) => {
    try {
        // Validate the customer ID before querying MongoDB.
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID.",
            });
        }

        const customer = await User.findOne({
            _id: req.params.id,
            role: "customer",
        }).select("name email createdAt");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found.",
            });
        }

        const orders = await Order.find({ user: customer._id })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            customer,
            totalOrders: orders.length,
            orders,
        });
    } catch (error) {
        console.error("Admin customer details error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch customer details.",
        });
    }
});

// ========================================
// ADMIN DASHBOARD STATISTICS
// ========================================

// Get dashboard statistics (admin only).
router.get("/stats", protect, adminOnly, async (req, res) => {
    try {
        const totalCustomers = await User.countDocuments({
            role: "customer",
        });

        const totalProducts = await Menu.countDocuments();

        const totalOrders = await Order.countDocuments();

        // Exclude cancelled orders from the revenue calculation.
        const revenueResult = await Order.aggregate([
            {
                $match: {
                    status: { $ne: "Cancelled" },
                },
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" },
                },
            },
        ]);

        const totalRevenue = revenueResult.length > 0
            ? revenueResult[0].totalRevenue
            : 0;

        return res.status(200).json({
            success: true,
            stats: {
                totalOrders,
                totalRevenue,
                totalCustomers,
                totalProducts,
            },
        });
    } catch (error) {
        console.error("Admin dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard statistics.",
        });
    }
});

// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;
