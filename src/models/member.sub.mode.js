const mongoose = require("mongoose");

const memberSub = new mongoose.Schema(
  {
    member_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    hub_plan_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hub_plan",
      required: true,
    },
    hub_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hub",
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration_in_days: {
      type: Number,
      required: true,
    },
    start_date: {
      type: Date,
      required: true,
    },
    end_date: {
      type: Date,
      required: true,
    },
    discount_price: Number,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("member_subs", memberSub);
