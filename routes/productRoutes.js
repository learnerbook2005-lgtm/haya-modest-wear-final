const express = require ("express");
const Product = require("../models/Product");
const router = express.Router();

const {
    addProduct,
    getProducts
} = require("../controllers/productController");

router.post("/add",
addProduct);
router.get("/",getProducts);

module.exports = router;