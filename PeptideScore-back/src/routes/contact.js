const express = require("express");
const router = express.Router();
const { createSubmission } = require("../controllers/contactController");

router.post("/create", createSubmission);
module.exports = router;
