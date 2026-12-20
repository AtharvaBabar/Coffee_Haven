
const mongoose = require("mongoose");

// Define the structure of a coffee menu product.
const menuSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: Number.isFinite,
                message: "Price must be a valid number.",
            },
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
            maxlength: 500,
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
