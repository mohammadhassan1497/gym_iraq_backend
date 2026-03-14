const mongoose = require("mongoose");

const hubModel = new mongoose.Schema(
  {
    name: {
      type: Object,
      required: true,
    },
    balance: {
      type: Number,
      default: 0,
    },
    logo: String,
    cover: String,
    description: String,
    address: String,
    lat: Number,
    lng: Number,
    phone1: String,
    phone2: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("hubs", hubModel);
