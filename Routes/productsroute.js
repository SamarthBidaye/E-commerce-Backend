const express = require("express");
const router = express.Router();

//import Products Schema to use
const Products = require("../models/products");
const auth = require("../middleware/register_auth")
    // Data Write to server.
    //CRUD Method
    //Create----->
router.post('/products', auth, async(req, res) => {
        try {
            const { name, price, description, imageurl } = req.body;
            const newdata = new Products({ name, price, description, imageurl });
            if (!name || !price || !description || !imageurl) return res.send('Connot Feed Empty Details')
            await newdata.save();
            res.status(201).json(newdata);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error in Products", error: error.message });
        }
    })
    //CRUD 
    //R ---- Read data---->
router.get('/products', auth, async(req, res) => {
    const viewproducts = await Products.find(); // MongoDB find() then finds all the data from the object.
    res.json(viewproducts);
})

//Find Product by name using findOne({})  // Dynamic Routing /:
router.get('/products/:name', auth, async(req, res) => {
    try {
        const findproducts = await Products.findOne({ name: req.params.name });
        if (!findproducts) return res.status(400).json("Product Not Found");
        res.send(findproducts);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching product",
            error
        });
    }
})

//Update Product 
router.put('/products/update/:name', auth, async(req, res) => {
    try {
        const update = await Products.findOneAndUpdate({ name: req.params.name }, //  Correct: Search by name
            { $set: req.body }, { new: true } //  Return updated document
        );
        if (!update) return res.status(400).json('Product Not Found');
        res.json(update);
    } catch (error) {
        return res.status(500).json({ message: "Error In Handling the Update", error: error.message });

    }
})

//Delete Product 
router.delete("/products/delete/:id", auth, async(req, res) => {
    try {
        await Products.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error });
    }
});

module.exports = router;