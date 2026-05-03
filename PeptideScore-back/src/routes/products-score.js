const express = require("express");
const router = express.Router();
const {
  getProductScores,
  getProductsWithVendors,
  getProductsWithVendorsById,
} = require("../controllers/productsScoreController");

router.get("/all-products-associated", getProductsWithVendors);
router.get("/product-associated/:id", getProductsWithVendorsById);
router.get("/:slug", getProductScores);

module.exports = router;
