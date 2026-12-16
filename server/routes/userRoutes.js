
const express = require("express");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/users/profile - Get logged-in user's profile
router.get("/profile", protect, async (req, res) => {
    try {
        // Find the authenticated user without exposing their password
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User account not found.",
            });
        }

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        console.error("Profile retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve user profile.",
        });
    }
});

module.exports = router;
