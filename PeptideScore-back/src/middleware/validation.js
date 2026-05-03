const { body, param, validationResult } = require("express-validator");

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
        value: error.value,
      })),
    });
  }

  next();
};

// User registration validation
const validateRegistration = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),

  handleValidationErrors,
];

// User login validation
const validateLogin = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address"),

  body("password").notEmpty().withMessage("Password is required"),

  handleValidationErrors,
];

// OAuth user validation
const validateOAuth = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address"),

  body("provider")
    .isIn(["google", "facebook", "twitter", "tiktok"])
    .withMessage("Provider must be one of: google, facebook, twitter, tiktok"),

  body("socialId").notEmpty().withMessage("Social ID is required"),

  body("avatar").optional().isURL().withMessage("Avatar must be a valid URL"),

  handleValidationErrors,
];

// Parameter validation
const validateObjectId = (paramName) => [
  param(paramName)
    .isMongoId()
    .withMessage(`${paramName} must be a valid MongoDB ObjectId`),

  handleValidationErrors,
];

const validateCalculate = (req, res, next) => {
  const { syringeMl, peptideMg, waterMl, doseMg } = req.body;

  if (
    syringeMl == null ||
    peptideMg == null ||
    waterMl == null ||
    doseMg == null
  ) {
    return res.status(400).json({
      success: false,
      error: "All fields are required",
    });
  }

  if (syringeMl <= 0 || peptideMg <= 0 || waterMl <= 0 || doseMg <= 0) {
    return res.status(400).json({
      success: false,
      error: "All values must be positive numbers",
    });
  }

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateOAuth,
  validateObjectId,
  handleValidationErrors,
  validateCalculate,
};
