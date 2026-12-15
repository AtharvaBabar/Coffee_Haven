
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Menu = require("./models/Menu");

// Initial Coffee Haven menu products.
const menuItems = [
    {
        name: "Classic Cappuccino",
        description: "Rich espresso topped with smooth, velvety milk foam.",
        price: 180,
        category: "Hot Coffee",
        image:
            "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80",
    },
    {
        name: "Signature Espresso",
        description: "Bold, aromatic espresso with a rich and lasting finish.",
        price: 140,
        category: "Hot Coffee",
        image:
            "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80",
    },
    {
        name: "Caffè Latte",
        description: "A balanced blend of espresso and steamed milk.",
        price: 190,
        category: "Hot Coffee",
        image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
    },
    {
        name: "Iced Caramel Latte",
        description: "Chilled espresso, creamy milk and caramel sweetness.",
        price: 220,
        category: "Cold Coffee",
        image:
            "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80",
    },
    {
        name: "Classic Cold Coffee",
        description: "A refreshing, creamy coffee served over ice.",
        price: 200,
        category: "Cold Coffee",
        image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    },
    {
        name: "Mocha Frappe",
        description: "A chilled chocolate and coffee blend.",
        price: 240,
        category: "Cold Coffee",
        image:
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    },
];

// Insert or update products without creating duplicates.
const seedMenu = async () => {
    try {
        await connectDB();

        for (const item of menuItems) {
            await Menu.updateOne(
                { name: item.name },
                { $set: item },
                { upsert: true }
            );
        }

        console.log("Coffee Haven menu seeded successfully!");
        console.log(`${menuItems.length} menu products processed.`);
    } catch (error) {
        console.error("Menu seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

// Run the seed script.
seedMenu();
