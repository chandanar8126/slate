const mongoose = require("mongoose");
require("dotenv").config();

console.log(process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("CONNECTED SUCCESSFULLY ✅");
    process.exit(0);
  })
  .catch((err) => {
    console.log("FULL ERROR:");
    console.log(err);
    process.exit(1);
  });