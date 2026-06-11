const Product = require("../models/Product");
const Order = require("../models/Order");
const Cart = require("../models/Cart");

// PLACE ORDER (CART → ORDER)
exports.placeOrder = async (req, res) => {
    try {
        const userId = req.user.userId;

        const cart = await Cart.findOne({ userId });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        // Calculate total (simple logic)
        let totalAmount = 0;

        for (const item of cart.items) {
        const product = await Product.findById(item.productId);

        if (product) {
        totalAmount += product.price * item.quantity;
        }
       }
        const order = new Order({
            userId,
            items: cart.items,
            totalAmount
        });

        await order.save();

        // clear cart after order
        cart.items = [];
        await cart.save();

        res.json({
            message: "Order placed successfully",
            order
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET USER ORDERS
exports.getOrders = async (req, res) => {
    try {
        const userId = req.user.userId;

        const orders = await Order.find({ userId }).sort({ createdAt: -1 });

        res.json(orders);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};