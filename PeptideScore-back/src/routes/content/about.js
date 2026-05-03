const express = require("express");
const router = express.Router();
const { getAbout } = require("../../controllers/content/aboutController");

router.get("/", getAbout);

module.exports = router;
