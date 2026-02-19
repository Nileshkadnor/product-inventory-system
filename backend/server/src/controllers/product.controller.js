const Product = require("../models/product.model");
const { getPagination } = require("../utils/pagination");

// Create Product
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// Get Products with Search + Filter + Pagination
exports.getProducts = async (req, res, next) => {
  try {
    const { page, limit, search = "", categories } = req.query;

    const { skip, perPage } = getPagination(page, limit);

    let filter = {
      name: { $regex: search, $options: "i" }
    };

    if (categories) {
      filter.categories = { $in: categories.split(",") };
    }

    const products = await Product.find(filter)
      .populate("categories", "name")
      .skip(skip)
      .limit(perPage)
      .sort({ createdAt: -1 })
      .lean();

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      totalPages: Math.ceil(total / perPage)
    });
  } catch (error) {
    next(error);
  }
};

// Delete Product
exports.deleteProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};
