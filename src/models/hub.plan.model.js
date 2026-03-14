const mongoose = require("mongoose");

const hubPlanModel = new mongoose.Schema(
  {
    hub_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hub",
      required: true,
    },
    name: {
      type: Object,
      required: true,
    },
    duration_in_days: Number,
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
