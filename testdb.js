const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/neomart")
.then(() => {
    console.log("✅ MongoDB Connected");
    process.exit();
})
.catch(err => {
    console.log("❌ Error:", err);
    process.exit();
});