const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ADD PRODUCT
router.post("/", async (req, res) => {
    try {

        const product = new Product({
            name: req.body.name,
            price: req.body.price,
            image: req.body.image,
            category: req.body.category
        });

        await product.save();

        res.json({
            message: "Product Added Successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

module.exports = router;
// DELETE PRODUCT
router.delete("/:id", async (req, res) => {
    try {

        await Product.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Product Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});
router.post("/", async (req,res)=>{

    try{

        const product =
            new Product(req.body);

        await product.save();

        res.json({
            message:"Product Added"
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});
router.delete("/:id", async (req, res) => {

    try {

        await Product.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Product Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});