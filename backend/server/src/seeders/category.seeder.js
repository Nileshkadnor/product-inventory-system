require("dotenv").config();
const mongoose = require("mongoose");
const Category = require("../models/category.model");

mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  const categories = ["Electronics", "Clothing", "Books", "Sports"];

  for (let name of categories) {
    await Category.updateOne(
      { name },
      { name },
      { upsert: true }
    );
  }

  console.log("✅ Categories Seeded");
  process.exit();
};

seed();
