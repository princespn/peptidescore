const express = require('express');
const router = express.Router();
const { getAllProducts, getProductsWithVendorRatings, addProductResult, getProductResultById, editProductResultById, getProductResults, deleteProductResultById } = require('../controllers/productController');

router.get('/', getAllProducts);
router.get('/with-vendor-ratings', getProductsWithVendorRatings);
router.post('/results', addProductResult);
router.get('/results/:id', getProductResultById);
router.get('/results', getProductResults);
router.put('/results/:id', editProductResultById);
router.delete('/results/:id', deleteProductResultById);
module.exports = router;