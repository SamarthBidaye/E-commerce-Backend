const mongoose = require("mongoose");

const productsSchema = mongoose.Schema({
    name: { type: String },
    price: { type: Number },
    description: { type: String },
    imageurl: { type: String }
})
const products = mongoose.model('products', productsSchema);
module.exports = products;