const express = require('express');
const router = express.Router();
const { 
  getAllProductTests,
  getProductTestsByProduct,
  getProductTestsByVendor,
  getRecentProductTests,
  getProductTestsByVendorAndProduct
} = require('../controllers/productTestController');

router.get('/', getAllProductTests);
router.get('/recent', getRecentProductTests);
router.get('/product/:productName', getProductTestsByProduct);
router.get('/vendor/:vendorName', getProductTestsByVendor);
router.get('/result/:vendorName/:productName', getProductTestsByVendorAndProduct);

module.exports = router; 