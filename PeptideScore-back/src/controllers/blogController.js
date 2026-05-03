const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

// GET all blogs with pagination
const getAllBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const response = await axios.get(
      `${PAYLOAD_URL}/api/blog-posts?page=${page}&limit=${limit}&depth=2`,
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
      message: "Error fetching blogs",
      error: error.message,
    });
  }
};

// GET 3 most recent blogs
const getFirst3Blogs = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/blog-posts?limit=3&sort=-publishedAt&depth=2`,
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
      message: "Error fetching latest blogs",
      error: error.message,
    });
  }
};

// GET blog by slug
const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const response = await axios.get(
      `${PAYLOAD_URL}/api/blog-posts?where[slug][equals]=${slug}&depth=1`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    if (response.data.docs.length === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json({
      success: true,
      data: response.data.docs[0],
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching blog", error: error.message });
  }
};

//GET related blogs
const getRelatedBlogs = async (req, res) => {
  try {
    const { slug, limit = 3 } = req.query;

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Slug parameter is required",
      });
    }

    const response = await axios.get(
      `${PAYLOAD_URL}/api/blog-posts?limit=${
        limit * 2
      }&depth=1&sort=-publishedAt`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const relatedPosts = response.data.docs
      .filter((post) => post.slug !== slug)
      .slice(0, limit);

    res.json({
      success: true,
      data: relatedPosts,
    });
  } catch (error) {
    console.error("Error fetching related posts:", error.message);
    res.status(500).json({
      success: false,
      message: "Error fetching related posts",
      error: error.message,
    });
  }
};

//Increment view Blogs
async function incrementBlogViews(req, res) {
  const { slug } = req.params;
  try {
    const { data } = await axios.get(
      `${PAYLOAD_URL}/api/blog-posts?where[slug][equals]=${slug}`,
      {
        headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
      }
    );

    if (!data.docs || data.docs.length === 0) {
      throw new Error("Blog not found");
    }

    const blog = data.docs[0];

    await axios.patch(
      `${PAYLOAD_URL}/api/blog-posts/${blog.id}`,
      { views: (blog.views || 0) + 1 },
      {
        headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` },
      }
    );

    res.json({ success: true, message: "Incremented successfully" });
  } catch (err) {
    console.error("Error incrementing views:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
}

module.exports = {
  getAllBlogs,
  getFirst3Blogs,
  getBlogBySlug,
  getRelatedBlogs,
  incrementBlogViews,
};
