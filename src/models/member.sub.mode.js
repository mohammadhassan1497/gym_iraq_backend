const mongoose = require("mongoose");

const cleaningItem = new mongoose.Schema(
  {
    name: {
      type: {},
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("user", cleaningItem);
