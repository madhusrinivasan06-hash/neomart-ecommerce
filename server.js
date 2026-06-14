const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("./models/User");
const Product = require("./models/Product");
const auth = require("./middleware/auth");

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ======================
// CONFIG
// ======================
const JWT_SECRET =
    process.env.JWT_SECRET ||
    "neomart_secret_key";

// ======================
// ROUTES
// ======================

app.use(
    "/api/products",
    require("./routes/productRoutes")
);

app.use(
    "/api/cart",
    require("./routes/cartRoutes")
);

app.use(
    "/api/orders",
    require("./routes/orderRoutes")
);

// ======================
// API TEST
// ======================

app.get("/api", (req, res) => {
    res.json({
        success: true,
        message: "NeoMart API Working 🚀"
    });
});

// ======================
// GET ALL USERS (TEST)
// ======================

app.get("/api/users", async (req, res) => {
    try {
        const users = await User.find();

        res.json(users);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
});

// ======================
// REGISTER
// ======================

app.post("/api/register", async (req, res) => {

    try {

        const {
            username,
            email,
            password
        } = req.body;

        const existingUser =
            await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });

        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: "Registration Successful"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

});

// ======================
// LOGIN
// ======================

app.post("/api/login", async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        const user =
            await User.findOne({ email });

        if (!user) {

            return res.status(400).json({
                success: false,
                message: "User not found"
            });

        }

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isMatch) {

            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            });

        }

        const token = jwt.sign(
            {
                userId: user._id
            },
            JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            success: true,
            message: "Login successful",
            token,
            email: user.email,
            username: user.username,
            userId: user._id
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

});

// ======================
// ADMIN STATS (PROTECTED)
// ======================

app.get(
    "/api/admin/stats",
    auth,
    async (req, res) => {

        try {

            const userCount =
                await User.countDocuments();

            const productCount =
                await Product.countDocuments();

            res.json({
                success: true,
                users: userCount,
                products: productCount
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });

        }

    }
);

// ======================
// HEALTH CHECK
// ======================

app.get("/api/health", (req, res) => {

    res.json({
        success: true,
        status: "OK",
        database: "Connected"
    });

});

// ======================
// DATABASE CONNECTION
// ======================

mongoose
.connect(
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/neomart"
)
.then(() => {

    console.log("✅ MongoDB Connected");

    const PORT =
        process.env.PORT || 5000;

    app.listen(PORT, () => {

        console.log(
            `🚀 Server running at http://localhost:${PORT}`
        );

    });

})
.catch((err) => {

    console.log(
        "❌ MongoDB Error:",
        err
    );

});