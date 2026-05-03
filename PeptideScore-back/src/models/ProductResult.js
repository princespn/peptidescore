const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    table: { type: [[String]], required: true }
});

module.exports = mongoose.model("product-result", resultSchema);
