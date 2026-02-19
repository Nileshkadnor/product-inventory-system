const { body } = require("express-validator");

exports.productValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("quantity")
    .isInt({ min: 0 })
    .withMessage("Quantity must be positive number"),
  body("categories")
    .isArray({ min: 1 })
    .withMessage("At least one category required")
];
