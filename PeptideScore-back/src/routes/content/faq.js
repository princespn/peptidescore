const express = require("express");
const router = express.Router();
const { getFaq } = require("../../controllers/content/faqController");

router.get("/", getFaq);

module.exports = router;
