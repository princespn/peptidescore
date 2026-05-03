const axios = require("axios");
const { normalizeForSearch } = require("../utils/normalizeSearch");
const { findVendor } = require("./reviewsController");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;
// @desc    Get all vendors
// @route   GET /api/vendors
// @access  Public
// GET all vendors
const getAllVendors = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 60;
    const response = await axios.get(
      `${PAYLOAD_URL}/api/vendors?depth=2&limit=0`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const { docs: vendosDocs, totalDocs, hasNextPage } = response.data;
    const scoresResponse = await axios.get(
      `${PAYLOAD_URL}/api/product-scores?depth=2&limit=0`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );
    const { docs: scoreDocs } = scoresResponse.data;
    //     // const productMap = {};
    const scoreArray = [];
    scoreDocs.forEach((score) => {
      const product = score.product;
      const vendor = score.vendor;
      if (!product || !vendor) return;
      if (!scoreArray[vendor.id]) {
        scoreArray[vendor.id] = {
          min: score.score,
          max: score.score,
          sum: score.score,
          count: 1,
          latest: score.updatedAt,
          oldest: score.createdAt,
          products: [product],
        };
      } else {
        scoreArray[vendor.id].min = Math.min(
          scoreArray[vendor.id].min,
          score.score
        );
        scoreArray[vendor.id].max = Math.max(
          scoreArray[vendor.id].max,
          score.score
        );
        scoreArray[vendor.id].sum += score.score;
        scoreArray[vendor.id].count++;
        scoreArray[vendor.id].latest = new Date(
          Math.max(
            new Date(scoreArray[vendor.id].latest),
            new Date(score.updatedAt)
          )
        ).toISOString();
        scoreArray[vendor.id].oldest = new Date(
          Math.min(
            new Date(scoreArray[vendor.id].oldest),
            new Date(score.createdAt)
          )
        ).toISOString();
        if (!scoreArray[vendor.id].products.find((p) => p.id === product.id))
          scoreArray[vendor.id].products.push(product);
      }
    });
    const vendorsWithStats = await Promise.all(
      vendosDocs.map(async (vendor) => {
        try {
          return {
            ...vendor,
            latest: vendor?.updatedAt, //TODO should be "to"
            products: {
              products: scoreArray[vendor.id]?.products.length || 0,
              count: scoreArray[vendor.id]?.count || 0,
              avg:
                scoreArray[vendor.id]?.sum / scoreArray[vendor.id]?.count || 0,
              min: scoreArray[vendor.id]?.min || 0,
              max: scoreArray[vendor.id]?.max || 0,
              oldest: scoreArray[vendor.id]?.oldest || null,
              mostRecent: scoreArray[vendor.id]?.latest || null,
            },
          };
        } catch (error) {
          console.error(
            `Error fetching stats for vendor ${vendor.vendorName}:`,
            error.message
          );
          return {
            ...vendor,
            stats: {
              products: 0,
              count: 0,
              avg: 0,
              min: 0,
              max: 0,
              oldest: null,
              mostRecent: null,
            },
          };
        }
      })
    );
    res.status(200).json({
      success: true,
      page,
      limit,
      total: totalDocs,
      hasMore: hasNextPage,
      data: vendorsWithStats,
    });
  } catch (error) {
    console.error("Error fetching vendors:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error fetching vendors",
      error: error.message,
    });
  }
};

//Get only vendors
const getVendorList = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 60;
    const response = await axios.get(
      `${PAYLOAD_URL}/api/vendors?depth=2&limit=0`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    res.status(200).json({
      success: true,
      data: response.data.docs,
    });
  } catch (error) {
    console.error("Error fetching vendors:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error fetching vendors",
      error: error.message,
    });
  }
};

//GET all products with vendors
const getProductsWithVendors = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 60;

    const response = await axios.get(
      `${PAYLOAD_URL}/api/product-scores?page=${page}&limit=${limit}&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const { docs, totalDocs, hasNextPage } = response.data;

    const productMap = {};

    docs.forEach((score) => {
      const product = score.product;
      const vendor = score.vendor;

      if (!product || !vendor) return;

      if (!productMap[product.id]) {
        productMap[product.id] = {
          product: {
            id: product.id,
            name: product.name,
            slug: product.slug,
          },
          vendors: [],
        };
      }

      productMap[product.id].vendors.push({
        id: vendor.id,
        name: vendor.vendorName,
        slug: vendor.slug,
        score: score.score,
        createdAt: score.createdAt,
        updatedAt: score.updatedAt,
      });
    });
    const productsWithVendors = Object.values(productMap);

    res.status(200).json({
      success: true,
      page,
      limit,
      total: totalDocs,
      hasMore: hasNextPage,
      data: productsWithVendors,
    });
  } catch (error) {
    console.error("Error fetching products with vendors:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error fetching products with vendors",
      error: error.message,
    });
  }
};
// GET vendor by vendorName
const getVendorByVendorName = async (req, res) => {
  try {
    const { id } = req.params;

    const methods = [
      async () => {
        const response = await axios.get(
          `${PAYLOAD_URL}/api/vendors?where[id][equals]=${id}&depth=2`,
          { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
        );
        return response.data.docs[0]
          ? { data: response.data.docs[0], method: "id" }
          : null;
      },
      async () => {
        const response = await axios.get(
          `${PAYLOAD_URL}/api/vendors?where[vendorName][equals]=${id}&depth=2`,
          { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
        );
        return response.data.docs[0]
          ? { data: response.data.docs[0], method: "name" }
          : null;
      },

      async () => {
        try {
          const response = await axios.get(
            `${PAYLOAD_URL}/api/vendors?where[vendorName][contains]=${encodeURIComponent(
              id
            )}&depth=2`,
            { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
          );
          return response.data.docs[0]
            ? { data: response.data.docs[0], method: "contains" }
            : null;
        } catch {
          return null;
        }
      },
    ];

    for (const method of methods) {
      try {
        const result = await method();
        if (result) {
          return res.json({
            success: true,
            data: result.data,
            foundBy: result.method,
          });
        }
      } catch (error) {
        console.log(`Failed:`, error.message);
        continue;
      }
    }
    const normalizedSearch = normalizeForSearch(id);
    const allVendorsResponse = await axios.get(
      `${PAYLOAD_URL}/api/vendors?limit=200&depth=1`,
      { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
    );

    const match = allVendorsResponse.data.docs.find((vendor) => {
      const vendorSlug = normalizeForSearch(vendor.vendorName);
      return vendorSlug === normalizedSearch;
    });

    if (match) {
      const fullVendorResponse = await axios.get(
        `${PAYLOAD_URL}/api/vendors/${match.id}?depth=2`,
        { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
      );

      return res.json({
        success: true,
        data: fullVendorResponse.data,
        foundBy: "slug_manual",
      });
    }

    return res.status(404).json({
      message: "Vendor not found",
      attemptedId: id,
      normalizedSearch: normalizedSearch,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching vendor",
      error: error.message,
    });
  }
};

//Claim Profile vendors
const claimProfileVendor = async (req, res) => {
  try {
    const { userEmail, vendorId } = req.body;

    const vendorResponse = await axios.get(
      `${PAYLOAD_URL}/api/vendors/${vendorId}?depth=1`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const vendor = vendorResponse.data;

    if (!vendor.vendorDomain) {
      return res.status(400).json({
        message: "Vendor does not have a domain configured",
      });
    }

    const getDomain = (email) => email?.toLowerCase().split("@").pop() || "";

    const userDomain = getDomain(userEmail);
    const vendorDomain = getDomain(vendor.vendorDomain);

    const status = userDomain === vendorDomain ? "claimed" : "pending";

    const user = userEmail;

    const updateResponse = await axios.patch(
      `${PAYLOAD_URL}/api/vendors/${vendorId}`,
      {
        status: status,
        claimedBy: user,
        claimedAt: new Date().toISOString(),
      },
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      success: true,
      data: updateResponse.data,
      status: status,
      message:
        status === "claimed"
          ? "Vendor claimed successfully!"
          : "Claim submitted for manual review",
    });
  } catch (error) {
    console.error("Claim error:", error.response?.data || error.message);

    if (error.response?.status === 404) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    res.status(500).json({
      message: "Error claiming vendor",
      error: error.message,
    });
  }
};

//Create vendor internal
const createVendorInternal = async (vendorData) => {
  const response = await axios.post(`${PAYLOAD_URL}/api/vendors`, vendorData, {
    headers: {
      Authorization: `users API-Key ${PAYLOAD_SECRET}`,
      "Content-Type": "application/json",
    },
  });
  return response.data.doc;
};

//Create vendor functional
const createVendor = async (req, res) => {
  try {
    const vendorDoc = await createVendorInternal(req.body);
    res.status(201).json({
      success: true,
      data: vendorDoc,
      message: "Vendor created successfully",
    });
  } catch (error) {
    console.error(
      "Error creating vendor:",
      error.response?.data || error.message
    );
    res.status(500).json({
      success: false,
      message: "Error creating vendor",
      error: error.response?.data || error.message,
    });
  }
};
//update  description`s vendor

const updateDescription = async (req, res) => {
  try {
    const { vendorId, description } = req.body;

    if (!vendorId || !description) {
      return res.status(400).json({
        success: false,
        message: "Vendor ID and description are required",
      });
    }

    const { id } = await findVendor(vendorId);

    console.log("El id es :" + id);

    const response = await axios.patch(
      `${process.env.PAYLOAD_URL}/api/vendors/${id}`,
      { description },
      {
        headers: {
          Authorization: `users API-Key ${process.env.PAYLOAD_SECRET}`,
        },
      }
    );

    res.status(200).json({
      success: true,
      data: response.data,
      message: "Vendor description updated successfully",
    });
  } catch (error) {
    console.error(
      "Error updating vendor description:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: "Error updating vendor description",
      error: error.response?.data || error.message,
    });
  }
};

module.exports = {
  getProductsWithVendors,
  getAllVendors,
  getVendorList,
  getVendorByVendorName,
  claimProfileVendor,
  createVendorInternal,
  createVendor,
  updateDescription,
};
