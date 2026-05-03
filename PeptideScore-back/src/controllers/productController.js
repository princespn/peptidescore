const Product = require("../models/Product");
const Vendor = require("../models/Vendor");
const ProductTest = require("../models/ProductTest");
const Result = require("../models/ProductResult");
const { isValidObjectId } = require("mongoose");
const getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const total = await Product.countDocuments();

    // Get paginated products
    const products = await Product.find()
      .skip(skip)
      .limit(limit)
      .populate("result")
      .sort({ index: 1 });

    const responseData = {
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      hasMore: skip + products.length < total,
      data: products.map((product) => product),
    };

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching products",
    });
  }
};

const getProductsWithVendorRatings = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6; // Default to 6 products for landing page

    // Get products (we can use any products, not necessarily top-rated ones)
    const products = await Product.find().limit(limit);

    // For each product, get vendors with tests and their ratings from vendors table
    const productsWithVendors = await Promise.all(
      products.map(async (product) => {
        // NOTE: In ProductTest, productName contains vendor names and vendorName contains product names
        // Get all unique vendor names that have tests for this product
        const vendorNames = await ProductTest.find({
          vendorName: new RegExp(product.name, "i"),
        }).distinct("productName");

        // Get vendor details with ratings from the Vendor table
        const vendorsWithRatings = await Vendor.find({
          name: { $in: vendorNames },
        })
          .sort({ rating: -1 })
          .limit(5); // Top 5 vendors per product by rating

        // If no vendors found in Vendor table, create fallback data
        const vendorData =
          vendorsWithRatings.length > 0
            ? vendorsWithRatings.map((vendor) => ({
                vendorName: vendor.name,
                rating: vendor.rating || 0, // Get rating from vendors table
              }))
            : vendorNames.slice(0, 5).map((vendorName) => ({
                vendorName: vendorName,
                rating: 0, // Fallback rating if vendor not found in vendors table
              }));

        return {
          name: product.name,
          vendors: vendorData,
          vendorLine: `See vendors for ${product.name}`,
        };
      })
    );

    // Filter out products with no vendors
    const validProducts = productsWithVendors.filter(
      (product) => product.vendors.length > 0
    );

    const responseData = {
      success: true,
      count: validProducts.length,
      data: validProducts,
    };

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Error fetching products with vendor ratings:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching products with vendor ratings",
    });
  }
};

const addProductResult = async (req, res) => {
  try {
    const { productId, table } = req.body;

    const result = new Result({ product: productId, table });
    await result.save();

    await Product.findByIdAndUpdate(productId, { result: result._id });

    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getProductResultById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid product ID" });
    }
    const result = await Result.findById(req.params.id).populate("product");
    if (!result) return res.status(404).json({ error: "Result not found" });
    res.status(400).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getProductResults = async (req, res) => {
  try {
    const result = await Result.find().populate("product");
    if (!result) return res.status(404).json({ error: "Result not found" });
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const editProductResultById = async (req, res) => {
  try {
    const { table } = req.body;
    const result = await Result.findByIdAndUpdate(
      req.params.id,
      { table },
      { new: true }
    );
    if (!result) return res.status(404).json({ error: "Result not found" });
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const deleteProductResultById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Result.findById(id);
    if (!result) return res.status(404).json({ error: "Result not found" });

    await Product.findByIdAndUpdate(result.product, { $unset: { result: "" } });

    await Result.findByIdAndDelete(id);

    res.json({ message: "Result deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = {
  getAllProducts,
  getProductsWithVendorRatings,
  addProductResult,
  getProductResultById,
  editProductResultById,
  getProductResults,
  deleteProductResultById,
};
