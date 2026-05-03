const express = require("express");
const router = express.Router();
const { getIaDataUSer } = require("../../controllers/content/iaDataUserController");

router.get("/", getIaDataUSer);

module.exports = router;
