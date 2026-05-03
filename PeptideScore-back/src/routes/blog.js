const express = require("express");
const router = express.Router();
const {
  getAllBlogs,
  getBlogBySlug,
  getFirst3Blogs,
  getRelatedBlogs,
  incrementBlogViews,
} = require("../controllers/blogController");

router.get("/", getAllBlogs);
router.get("/related-blogs/", getRelatedBlogs);
router.get("/home-blogs", getFirst3Blogs);
router.get("/:slug", getBlogBySlug);
router.get("/like-up/:slug", incrementBlogViews);

module.exports = router;
