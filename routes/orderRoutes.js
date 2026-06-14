const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Place Order
router.post("/", async (req, res) => {

    try {

        const order = new Order(req.body);

        await order.save();

        res.status(201).json({
            success: true,
            order
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// Get Orders of User
router.get("/:userId", async (req, res) => {

    try {

        const orders =
            await Order.find({
                userId: req.params.userId
            })
            .populate("products.productId");

        res.json(orders);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;