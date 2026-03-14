const mongoose = require("mongoose");

const hubSubModel = new mongoose.Schema(
  {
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

module.exports = mongoose.model("hub_subs", hubSubModel);
