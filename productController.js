const fs = require("fs");

const DB_FILE = "./data.json";

function readData() {
    if (!fs.existsSync(DB_FILE)) return [];
    return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeData(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// GET
exports.getProducts = (req, res) => {
    res.json(readData());
};

// CREATE
exports.createProduct = (req, res) => {
    const products = readData();

    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price,
        description: req.body.description
    };

    products.push(newProduct);
    writeData(products);

    res.status(201).json(newProduct);
};

// DELETE
exports.deleteProduct = (req, res) => {
    let products = readData();

    products = products.filter(p => p.id !== parseInt(req.params.id));

    writeData(products);

    res.json({ message: "Product deleted" });
};