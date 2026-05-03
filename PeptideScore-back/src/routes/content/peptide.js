const express = require("express");
const router = express.Router();
const { getPeptide } = require("../../controllers/content/peptideController");

router.get("/", getPeptide);

module.exports = router;
