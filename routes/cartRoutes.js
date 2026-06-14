const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// Add to Cart
router.post("/", async (req, res) => {
    try {
        const cartItem = new Cart(req.body);

        await cartItem.save();

        res.status(201).json({
            success: true,
            cartItem
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

// Get User Cart
router.get("/:userId", async (req, res) => {
    try {

        const cart = await Cart.find({
            userId: req.params.userId
        }).populate("productId");

        res.json(cart);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

// Remove Item
router.delete("/:id", async (req, res) => {

    try {

        await Cart.findByIdAndDelete(
            req.params.id
        );

        res.json({
            success: true,
            message: "Item removed"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;