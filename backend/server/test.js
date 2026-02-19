require("dotenv").config();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected Successfully ✅");
    process.exit();
  })
  .catch(err => {
    console.log("Connection Failed ❌");
    console.log(err.message);
    process.exit();
  });
