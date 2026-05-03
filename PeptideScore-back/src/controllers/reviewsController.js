const axios = require("axios");
const { normalizeForSearch } = require("../utils/normalizeSearch");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getAllReviews = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const response = await axios.get(
      `${PAYLOAD_URL}/api/comments?page=${page}&limit=${limit}&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    res.json({
      success: true,
      data: response.data.docs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching reviews",
      error: error.message,
    });
  }
};

// GET vendor by vendorName
const getReviewsByVendorID = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await axios.get(
      `${PAYLOAD_URL}/api/comments?where[vendor.id][equals]=${id}&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    if (response.data.docs.length === 0) {
      return res
        .status(404)
        .json({ message: "No reviews found for this vendor" });
    }

    res.json({
      success: true,
      data: response.data.docs,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching reviews", error: error.message });
  }
};
//This function is because in client side, the vendor sometime is an id, other name other name_case
const findVendor = async (idOrName) => {
  idOrName = idOrName
    .replace(/-reviews$/, "")
    .trim()
    .toLowerCase();

  const methods = [
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/vendors?where[id][equals]=${idOrName}&depth=2`,
        { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
      );
      return response.data.docs[0]
        ? { data: response.data.docs[0], method: "id" }
        : null;
    },
    async () => {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/vendors?where[vendorName][equals]=${idOrName}&depth=2`,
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

  // Búsqueda manual por slug
  const normalizedSearch = normalizeForSearch(idOrName);
  const allVendorsResponse = await axios.get(
    `${PAYLOAD_URL}/api/vendors?limit=200&depth=1`,
    { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
  );

  const match = allVendorsResponse.data.docs.find(
    (vendor) => normalizeForSearch(vendor.vendorName) === normalizedSearch
  );

  if (match) {
    const fullVendorResponse = await axios.get(
      `${PAYLOAD_URL}/api/vendors/${match.id}?depth=2`,
      { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
    );
    return fullVendorResponse.data;
  }

  return null;
};

const createReview = async (req, res) => {
  try {
    const { user, vendor: vendorInput, rating, comment } = req.body;

    if (!user || !vendorInput || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: user, vendor, rating, comment",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // Find vendor flexible way
    const vendor = await findVendor(vendorInput);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
        vendorInput,
      });
    }

    // Create review
    const response = await axios.post(
      `${PAYLOAD_URL}/api/comments`,
      { user, vendor: vendor.id, rating, comment },
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.status(201).json({
      success: true,
      data: response.data.doc,
      message: "Review created successfully",
    });
  } catch (error) {
    console.error(
      "Error creating review:",
      error.response?.data || error.message
    );
    res.status(500).json({
      success: false,
      message: "Error creating review",
      error: error.response?.data || error.message,
    });
  }
};
// CREATE comment for blog
const createBlogComment = async (req, res) => {
  try {
    const { user, blog: blogIdOrSlug, comment } = req.body;
    if (!user || !blogIdOrSlug || !comment) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: user, blog, comment",
      });
    }

    if (typeof comment !== "string" || comment.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Comment must be a non-empty string",
      });
    }

    if (comment.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot exceed 2000 characters",
      });
    }
    let blog;
    try {
      const response = await axios.get(
        `${PAYLOAD_URL}/api/blog-posts/${blogIdOrSlug}?depth=1`,
        {
          headers: {
            Authorization: `users API-Key ${PAYLOAD_SECRET}`,
          },
        }
      );
      blog = response.data;
    } catch (idError) {
      try {
        const response = await axios.get(
          `${PAYLOAD_URL}/api/blog-posts?where[slug][equals]=${blogIdOrSlug}&depth=1`,
          {
            headers: {
              Authorization: `users API-Key ${PAYLOAD_SECRET}`,
            },
          }
        );
        blog = response.data.docs[0];
      } catch (slugError) {
        return res.status(404).json({
          success: false,
          message: "Blog post not found",
        });
      }
    }

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    const commentData = {
      user: user.trim(),
      comment: comment.trim(),
      blog: blog.id,
      targetType: "blog",
      status: "approved",
    };

    const response = await axios.post(
      `${PAYLOAD_URL}/api/comments`,
      commentData,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
          "Content-Type": "application/json",
        },
      }
    );

    const newComment = response.data.doc;

    try {
      await axios.patch(
        `${PAYLOAD_URL}/api/blog-posts/${blog.id}`,
        {
          comments: [...(blog.comments || []), newComment.id],
        },
        {
          headers: {
            Authorization: `users API-Key ${PAYLOAD_SECRET}`,
            "Content-Type": "application/json",
          },
        }
      );
    } catch (updateError) {
      console.error("Error updating blog comments:", updateError.message);
    }

    res.status(201).json({
      success: true,
      data: response.data.doc,
      message: "Comment created successfully",
    });
  } catch (error) {
    console.error(
      "Error creating blog comment:",
      error.response?.data || error.message
    );

    if (error.response?.data?.errors) {
      const errorMessage =
        error.response.data.errors[0]?.message || "Validation error";
      return res.status(400).json({
        success: false,
        message: errorMessage,
        error: error.response.data,
      });
    }

    res.status(500).json({
      success: false,
      message: "Error creating comment",
      error: error.message,
    });
  }
};

//!under tests
// UPDATE comment (approved, moderate, etc.)
const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, comment } = req.body;
    if (!status && !comment) {
      return res.status(400).json({
        success: false,
        message: "No fields to update provided. Provide status or comment.",
      });
    }
    const updateData = {};
    if (status) {
      if (!["pending", "approved", "rejected"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Status must be one of: pending, approved, rejected",
        });
      }
      updateData.status = status;
    }

    if (comment) {
      if (typeof comment !== "string" || comment.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: "Comment must be a non-empty string",
        });
      }
      if (comment.length > 1000) {
        return res.status(400).json({
          success: false,
          message: "Comment cannot exceed 1000 characters",
        });
      }
      updateData.comment = comment.trim();
    }
    const response = await axios.patch(
      `${PAYLOAD_URL}/api/comments/${id}`,
      updateData,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      success: true,
      data: response.data.doc,
      message: "Comment updated successfully",
    });
  } catch (error) {
    console.error(
      "Error updating comment:",
      error.response?.data || error.message
    );

    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Error updating comment",
      error: error.message,
    });
  }
};

// DELETE comment
const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    await axios.delete(`${PAYLOAD_URL}/api/comments/${id}`, {
      headers: {
        Authorization: `users API-Key ${PAYLOAD_SECRET}`,
      },
    });

    res.json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    console.error(
      "Error deleting comment:",
      error.response?.data || error.message
    );

    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Error deleting comment",
      error: error.message,
    });
  }
};

module.exports = {
  getAllReviews,
  getReviewsByVendorID,
  createReview,
  createBlogComment,
  findVendor,
};
