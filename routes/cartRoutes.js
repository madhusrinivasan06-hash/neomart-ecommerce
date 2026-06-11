const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

// temporary cart (simple version for now)
let carts = {};

// ADD TO CART
router.post("/add", auth, (req, res) => {
    const userId = req.user.userId;
    const { productId } = req.body;

    if (!carts[userId]) {
        carts[userId] = [];
    }

    carts[userId].push({ productId, quantity: 1 });

    res.json({
        message: "Added to cart",
        cart: carts[userId]
    });
});

// GET CART
router.get("/", auth, (req, res) => {
    const userId = req.user.userId;

    res.json({
        cart: carts[userId] || []
    });
});

// REMOVE ITEM
router.post("/remove", auth, (req, res) => {
    const userId = req.user.userId;
    const { productId } = req.body;

    if (!carts[userId]) return res.json({ cart: [] });

    carts[userId] = carts[userId].filter(
        item => item.productId !== productId
    );

    res.json({
        message: "Removed",
        cart: carts[userId]
    });
});

module.exports = router;