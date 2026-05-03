// /routes/calculate.routes.js
const express = require("express");
const router = express.Router();
const { calculateDose } = require("../controllers/calculateController.js");
const { validateCalculate } = require("../middleware/validation.js");

router.post("/", validateCalculate, calculateDose);

module.exports = router;
