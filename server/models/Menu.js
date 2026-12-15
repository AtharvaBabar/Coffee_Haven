
const mongoose = require("mongoose");

// Define the structure of a coffee menu product.
const menuSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        category: {
            type: String,
            required: true,
            enum: ["Hot Coffee", "Cold Coffee"],
        },

        image: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        // Automatically maintain creation and update dates.
        timestamps: true,
    }
);

// Create and export the Menu model.
const Menu = mongoose.model("Menu", menuSchema);

module.exports = Menu;
