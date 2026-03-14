const mongoose = require("mongoose");

const hubPlanModel = new mongoose.Schema(
  {
    name: {
      type: {},
      required: true,
    },
    days: Number,
    price: Number,
    discount_price: Number,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("hub_plans", hubPlanModel);
