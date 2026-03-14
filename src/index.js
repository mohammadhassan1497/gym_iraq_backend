const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
require("colors");
const cors = require("cors");
const formData = require("express-form-data");
const errorHandler = require("./middlewares/error");

require("./configs/db")();
const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(formData.parse());

app.listen(
  process.env.PORT || 5000,
  console.log(
    `Server Running On`.yellow.bold,
    process.env.ENV,
    `Mode On Port`.yellow.bold,
    process.env.PORT || 5000,
  ),
);

app.use(errorHandler);
