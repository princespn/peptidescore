const express = require("express");
const router = express.Router();
const {
  getAllReviews,
  getReviewsByVendorID,
  createBlogComment,
  createReview,
} = require("../controllers/reviewsController");

router.post("/create", createReview);
router.post("/blog-comment", createBlogComment);
router.get("/", getAllReviews);
router.get("/vendor/:id", getReviewsByVendorID);

module.exports = router;
