
const mongoose = require("mongoose");

// Individual products included in an order.
const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu",
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        max: 100,
        validate: {
            validator: Number.isInteger,
            message: "Quantity must be a whole number.",
        },
    },
});

// Main order schema.
const orderSchema = new mongoose.Schema(
    {
        // Optional: links an order to a registered customer.
        // Guest orders will have no user value.
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        customerName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },
        customerEmail: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            maxlength: 254,
        },
        customerPhone: {
            type: String,
            required: true,
            trim: true,
            maxlength: 20,
        },
        customerAddress: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500,
        },
        items: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: (items) => items.length > 0,
                message: "An order must contain at least one product.",
            },
        },
        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },
        status: {
            type: String,
            enum: [
                "Pending",
                "Confirmed",
                "Preparing",
                "Out for Delivery",
                "Delivered",
                "Cancelled",
            ],
            default: "Pending",
        },
    },
    { timestamps: true }
);

// Create and export the Order model.
const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
