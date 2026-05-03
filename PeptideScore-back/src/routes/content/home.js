const express = require("express");
const router = express.Router();
const { getHome } = require("../../controllers/content/homeController");

router.get("/", getHome);

module.exports = router;
