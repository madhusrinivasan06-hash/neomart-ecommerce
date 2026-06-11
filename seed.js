const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/neomart");

const products = [
    { name: "iPhone 15 Pro", price: 129999, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500" },
    { name: "Samsung Galaxy S24 Ultra", price: 119999, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
    { name: "MacBook Pro M3", price: 220000, image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=500" }
];

async function seed() {
    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("Products inserted");
    mongoose.disconnect();
}

seed();