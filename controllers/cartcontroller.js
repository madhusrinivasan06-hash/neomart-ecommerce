const Cart = require("../models/Cart");

// ADD TO CART
exports.addToCart = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { productId } = req.body;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            });
        } else {
            const itemIndex = cart.items.findIndex(
                item => item.productId.toString() === productId
            );

            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += 1;
            } else {
                cart.items.push({ productId, quantity: 1 });
            }
        }

        await cart.save();

        res.json({ message: "Added to cart", cart });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET CART
exports.getCart = async (req, res) => {
    try {
        const userId = req.user.userId;

        const cart = await Cart.findOne({ userId }).populate("items.productId");

        res.json(cart);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// REMOVE ITEM
exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { productId } = req.body;

        const cart = await Cart.findOne({ userId });

        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );

        await cart.save();

        res.json({ message: "Removed from cart", cart });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};