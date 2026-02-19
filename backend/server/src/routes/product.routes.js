const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  deleteProduct
} = require("../controllers/product.controller");

const { productValidation } = require("../validators/product.validator");
const { validate } = require("../middlewares/validate.middleware");

router.post("/", productValidation, validate, createProduct);
router.get("/", getProducts);
router.delete("/:id", deleteProduct);

module.exports = router;
