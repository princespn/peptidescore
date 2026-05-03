const ProductTest = require("../models/ProductTest");
const axios = require("axios");

const {
  getVendorByIdOrName,
} = require("../controllers/productsScoreController");
const { findProduct } = require("../controllers/productsScoreController.js");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getAllProductTests = async (req, res) => {
  try {
    const productTests = await ProductTest.find().sort({ testDate: -1 });

    const responseData = {
      success: true,
      count: productTests.length,
      data: productTests.map((test) => test.getPublicData()),
    };

    res.status(200).json(responseData);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error fetching product tests",
    });
  }
};

const getProductTestsByProduct = async (req, res) => {
  try {
    const { productName } = req.params;
    const productTests = await ProductTest.findByProduct(productName).sort({
      testDate: -1,
    });

    const responseData = {
      success: true,
      count: productTests.length,
      data: productTests.map((test) => test.getPublicData()),
    };

    res.status(200).json(responseData);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error fetching product tests",
    });
  }
};

const getProductTestsByVendor = async (req, res) => {
  try {
    const { vendorName } = req.params;
    const productTests = await ProductTest.findByVendor(vendorName).sort({
      testDate: -1,
    });

    const responseData = {
      success: true,
      count: productTests.length,
      data: productTests.map((test) => test.getPublicData()),
    };

    res.status(200).json(responseData);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error fetching product tests",
    });
  }
};

const getRecentProductTests = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const productTests = await ProductTest.getRecentTests(limit);

    const responseData = {
      success: true,
      count: productTests.length,
      data: productTests.map((test) => test.getPublicData()),
    };

    res.status(200).json(responseData);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error fetching recent product tests",
    });
  }
};

const getProductTestsByVendorAndProduct = async (req, res) => {
  try {
    const { vendorName, productName } = req.params;

    const product = await findProduct(productName);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const vendor = await getVendorByIdOrName(vendorName);
    if (!vendor) {
      return res
        .status(404)
        .json({ success: false, message: "Vendor not found" });
    }

    const response = await axios.get(
      `${PAYLOAD_URL}/api/product-results?where[vendor.id][equals]=${vendor.id}&where[product.id][equals]=${product.id}&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    let docs = response?.data?.docs || [];

    if (docs.length === 0) {
      return res.status(404).json({
        success: false,
        count: 0,
        data: [],
        message: "No results found for this vendor and product",
      });
    }

    const mergedResults = docs.flatMap((doc) => doc.results || []);
    const newDocs = docs
      .map((doc, index) => {
        if (index === 0) {
          return {
            ...doc,
            results: mergedResults,
          };
        }
        return null;
      })
      .filter(Boolean);

    res.status(200).json({
      success: true,
      count: mergedResults.length,
      data: newDocs,
    });
  } catch (error) {
    console.error(
      "Error fetching product tests:",
      error.response?.data || error
    );
    res.status(500).json({
      success: false,
      message: "Server error fetching product tests",
    });
  }
};

module.exports = {
  getAllProductTests,
  getProductTestsByProduct,
  getProductTestsByVendor,
  getRecentProductTests,
  getProductTestsByVendorAndProduct,
};
