const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/product.routes");
const { errorHandler } = require("./middlewares/error.middleware");
const categoryRoutes = require("./routes/category.routes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);


app.use("/api/categories", categoryRoutes);
app.use(errorHandler);

module.exports = app;
