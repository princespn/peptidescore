const express = require("express");
const router = express.Router();
const { getFeatures } = require("../../controllers/content/featuresController");

router.get("/", getFeatures);

module.exports = router;
