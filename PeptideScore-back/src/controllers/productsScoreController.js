// controllers/productsScoreController.js
const axios = require("axios");
const { normalizeForSearch } = require("../utils/normalizeSearch");

const PAYLOAD_URL = process.env.PAYLOAD_URL;
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getVendorByIdOrName = async (vendorIdentifier) => {
  vendorIdentifier = vendorIdentifier
    .replace(/-reviews$/, "")
    .trim()
    .toLowerCase();
  const methods = [
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/vendors?where[id][equals]=${vendorIdentifier}&depth=2`,
        {
          headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
        }
      );
      return response.data.docs[0] ?? null;
    },
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/vendors?where[vendorName][equals]=${vendorIdentifier}&depth=2`,
        {
          headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
        }
      );
      return response.data.docs[0] ?? null;
    },
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/vendors?where[vendorName][contains]=${encodeURIComponent(
          vendorIdentifier
        )}&depth=2`,
        {
          headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
        }
      );
      return response.data.docs[0] ?? null;
    },
  ];

  for (const method of methods) {
    try {
      const vendor = await method();
      if (vendor) return vendor;
    } catch {
      continue;
    }
  }

  const allVendorsResponse = await axios.get(
    `${PAYLOAD_URL}/api/vendors?limit=200&depth=2`,
    {
      headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
    }
  );

  const normalizedSearch = normalizeForSearch(vendorIdentifier);
  const match = allVendorsResponse.data.docs.find(
    (vendor) => normalizeForSearch(vendor.vendorName) === normalizedSearch
  );

  if (match) {
    const fullVendorResponse = await axios.get(
      `${PAYLOAD_URL}/api/vendors/${match.id}?depth=2`,
      {
        headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
      }
    );
    return fullVendorResponse.data;
  }

  return null;
};

const getProductScores = async (req, res) => {
  try {
    const { slug } = req.params;
    if (!slug)
      return res
        .status(400)
        .json({ success: false, message: "Vendor identifier is required" });

    const vendorData = await getVendorByIdOrName(slug);
    if (!vendorData)
      return res
        .status(404)
        .json({ success: false, message: "Vendor not found" });

    const response = await axios.get(
      `${PAYLOAD_URL}/api/product-scores?where[vendor][equals]=${vendorData.id}&depth=2&limit=0`,
      { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
    );

    const docs = response.data.docs;

    const vendorInfo = {
      id: vendorData.id,
      name: vendorData.vendorName,
      vendorName: vendorData.vendorName,
      description: vendorData.description,
      rating: vendorData.rating,
      count: vendorData.count,
      min: vendorData.min,
      max: vendorData.max,
      from: vendorData.from,
      status: vendorData.status,
      vendorDomain: vendorData.vendorDomain,
      subscription: vendorData.subscription,
      claimedAt: vendorData.claimedAt,
      latest: vendorData.to,
    };

    const productArray = [];
    docs.forEach((score) => {
      const product = score.product;
      if (!product) return;
      if (!productArray[product.id]) {
        productArray[product.id] = {
          name: product.name,
          min: score.score,
          max: score.score,
          sum: score.score,
          count: 1,
          latest: score.updatedAt,
          oldest: score.createdAt,
        };
      } else {
        productArray[product.id].min = Math.min(
          productArray[product.id].min,
          score.score
        );
        productArray[product.id].max = Math.max(
          productArray[product.id].max,
          score.score
        );
        productArray[product.id].sum += score.score;
        productArray[product.id].count++;
        productArray[product.id].latest = new Date(
          Math.max(
            new Date(productArray[product.id].latest),
            new Date(score.updatedAt)
          )
        ).toISOString();
        productArray[product.id].oldest = new Date(
          Math.min(
            new Date(productArray[product.id].oldest),
            new Date(score.createdAt)
          )
        ).toISOString();
      }
    });

    const objectToArray = (obj) => {
      return Object.keys(obj).map((key) => ({
        id: key,
        ...obj[key],
      }));
    };
    const products = objectToArray(productArray);

    res.status(200).json({
      success: true,
      data: {
        vendor: vendorInfo,
        products: products,
        total: products.length,
      },
    });
  } catch (error) {
    console.error("Error fetching product-scores for vendor:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error fetching product-scores for vendor",
      error: error.message,
    });
  }
};

const findProduct = async (idOrName) => {
  const methods = [
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/products?where[id][equals]=${idOrName}&depth=2`,
        { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
      );
      return response.data.docs[0]
        ? { data: response.data.docs[0], method: "id" }
        : null;
    },
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/products?where[name][equals]=${idOrName}&depth=2`,
        { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
      );
      return response.data.docs[0]
        ? { data: response.data.docs[0], method: "name" }
        : null;
    },
    async () => {
      try {
        const response = await axios.get(
          `${PAYLOAD_URL}/api/products?where[name][contains]=${encodeURIComponent(
            idOrName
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
      if (result) return result.data;
    } catch (error) {
      continue;
    }
  }

  const normalizedSearch = normalizeForSearch(idOrName);
  const allProductsResponse = await axios.get(
    `${PAYLOAD_URL}/api/products?depth=1`,
    { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
  );

  const match = allProductsResponse.data.docs.find(
    (product) => normalizeForSearch(product.name) === normalizedSearch
  );

  if (match) {
    const fullProductResponse = await axios.get(
      `${PAYLOAD_URL}/api/products/${match.id}?depth=2`,
      { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
    );
    return fullProductResponse.data;
  }

  return null;
};

// GET all products and vendors associated
const getProductsWithVendors = async (req, res) => {
  try {
    const scoresResponse = await axios.get(
      `${PAYLOAD_URL}/api/product-scores?depth=2&limit=0`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const { docs } = scoresResponse.data;
    // const productMap = {};
    const scoreArray = [];
    docs.forEach((score) => {
      const product = score.product;
      const vendor = score.vendor;

      if (!product || !vendor) return;
      if (!scoreArray[product.id]) {
        scoreArray[product.id] = {
          index: product.index,
          name: product.name,
          min: score.score,
          max: score.score,
          sum: score.score,
          count: 1,
          latest: score.updatedAt,
          vendors: [score.vendor],
        };
      } else {
        scoreArray[product.id].min = Math.min(
          scoreArray[product.id].min,
          score.score
        );
        scoreArray[product.id].max = Math.max(
          scoreArray[product.id].max,
          score.score
        );
        scoreArray[product.id].sum += score.score;
        scoreArray[product.id].count++;
        scoreArray[product.id].latest = new Date(
          Math.max(
            new Date(scoreArray[product.id].latest),
            new Date(score.updatedAt)
          )
        ).toISOString();
        if (!scoreArray[product.id].vendors.find((v) => v.id === vendor.id))
          scoreArray[product.id].vendors.push(score.vendor);
      }
    });

    for (const key in scoreArray) {
      scoreArray[key].vendors.sort((a, b) => b.rating - a.rating);
    }

    const objectToArray = (obj) => {
      return Object.keys(obj).map((key) => ({
        id: key,
        ...obj[key],
      }));
    };
    const scores = objectToArray(scoreArray);
    scores.sort((a, b) => a.index - b.index);
    res.status(200).json({
      success: true,
      data: scores,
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

//Get products and vendors associated by ID
const getProductsWithVendorsById = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await findProduct(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const scoresResponse = await axios.get(
      `${PAYLOAD_URL}/api/product-scores?where[product][equals]=${product.id}&depth=2&limit=0`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const { docs } = scoresResponse.data;

    const vendorArray = [];
    docs.forEach((score) => {
      const vendor = score.vendor;
      if (!vendor) return;
      if (!vendorArray[vendor.id]) {
        vendorArray[vendor.id] = {
          name: vendor.vendorName,
          min: score.score,
          max: score.score,
          sum: score.score,
          count: 1,
          latest: score.updatedAt,
          oldest: score.createdAt,
        };
      } else {
        vendorArray[vendor.id].min = Math.min(
          vendorArray[vendor.id].min,
          score.score
        );
        vendorArray[vendor.id].max = Math.max(
          vendorArray[vendor.id].max,
          score.score
        );
        vendorArray[vendor.id].sum += score.score;
        vendorArray[vendor.id].count++;
        vendorArray[vendor.id].latest = new Date(
          Math.max(
            new Date(vendorArray[vendor.id].latest),
            new Date(score.updatedAt)
          )
        ).toISOString();
        vendorArray[vendor.id].oldest = new Date(
          Math.min(
            new Date(vendorArray[vendor.id].oldest),
            new Date(score.createdAt)
          )
        ).toISOString();
      }
    });

    const objectToArray = (obj) => {
      return Object.keys(obj).map((key) => ({
        id: key,
        ...obj[key],
      }));
    };
    const vendors = objectToArray(vendorArray);

    res.status(200).json({
      success: true,
      data: {
        product,
        vendors: vendors,
      },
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

module.exports = {
  getProductScores,
  getVendorByIdOrName,
  getProductsWithVendors,
  getProductsWithVendorsById,
  findProduct,
};
