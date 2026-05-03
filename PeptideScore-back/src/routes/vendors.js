const express = require("express");
const router = express.Router();
const {
  getAllVendors,
  getVendorList,
  getProductsWithVendors,
  getVendorByVendorName,
  claimProfileVendor,
  updateDescription,
} = require("../controllers/vendorController");

router.get("/", getAllVendors);
router.get("/vendorlist", getVendorList);
router.get("/:id", getVendorByVendorName);
router.get("/home/products", getProductsWithVendors);
router.post("/claim", claimProfileVendor);
router.patch("/description", updateDescription);

module.exports = router;
