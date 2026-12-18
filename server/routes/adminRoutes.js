
const express = require("express");

const User = require("../models/User");
const Menu = require("../models/Menu");
const Order = require("../models/Order");
const Contact = require("../models/Contact");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// ADMIN ORDER MANAGEMENT
// ========================================

// Get all customer orders (admin only)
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

// Update an order's status (admin only)
router.put("/orders/:id/status", protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        // Only allow valid order statuses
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

// Get all products for admin management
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

// Add a new menu product
router.post("/products", protect, adminOnly, async (req, res) => {
    try {
        const { name, description, price, category, image } = req.body;

        if (
            !name?.trim() ||
            !description?.trim() ||
            price === undefined ||
            !category ||
            !image?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all product details.",
            });
        }

        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid product price.",
            });
        }

        if (!["Hot Coffee", "Cold Coffee"].includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product category.",
            });
        }

        const product = await Menu.create({
            name: name.trim(),
            description: description.trim(),
            price: Number(price),
            category,
            image: image.trim(),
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

// Update an existing menu product
router.put("/products/:id", protect, adminOnly, async (req, res) => {
    try {
        const { name, description, price, category, image } = req.body;

        if (
            !name?.trim() ||
            !description?.trim() ||
            price === undefined ||
            !category ||
            !image?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all product details.",
            });
        }

        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid product price.",
            });
        }

        if (!["Hot Coffee", "Cold Coffee"].includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product category.",
            });
        }

        const product = await Menu.findByIdAndUpdate(
            req.params.id,
            {
                name: name.trim(),
                description: description.trim(),
                price: Number(price),
                category,
                image: image.trim(),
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

// Delete a menu product
router.delete("/products/:id", protect, adminOnly, async (req, res) => {
    try {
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

// Get all customer contact messages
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

// Update a message's read status
router.put("/messages/:id/read", protect, adminOnly, async (req, res) => {
    try {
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

// Delete a customer contact message
router.delete("/messages/:id", protect, adminOnly, async (req, res) => {
    try {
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

// Get all registered customers with their order counts
router.get("/customers", protect, adminOnly, async (req, res) => {
    try {
        const search = req.query.search?.trim();

        // Only retrieve customer accounts, not admin accounts
        const filter = { role: "customer" };

        // Search customers by name or email
        if (search) {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { name: { $regex: escapedSearch, $options: "i" } },
                { email: { $regex: escapedSearch, $options: "i" } },
            ];
        }

        const customers = await User.find(filter)
            .select("name email createdAt")
            .sort({ createdAt: -1 })
            .lean();

        // Get order counts and spending for each registered customer
        const customerIds = customers.map((customer) => customer._id);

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

        // Attach order statistics to each customer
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

// Get an individual customer's details and order history
router.get("/customers/:id", protect, adminOnly, async (req, res) => {
    try {
        // Validate the customer ID
        if (!require("mongoose").Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID.",
            });
        }

        // Find only registered customer accounts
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

        // Find all orders associated with this customer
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

// Get dashboard statistics (admin only)
router.get("/stats", protect, adminOnly, async (req, res) => {
    try {
        // Count all registered customers
        const totalCustomers = await User.countDocuments({
            role: "customer",
        });

        // Count all menu products
        const totalProducts = await Menu.countDocuments();

        // Count all orders
        const totalOrders = await Order.countDocuments();

        // Calculate revenue, excluding cancelled orders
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

module.exports = router;
