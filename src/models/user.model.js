const mongoose = require("mongoose");

const userModel = new mongoose.Schema(
  {
    name: {
      type: Object,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["member", "admin", "hub"],
    },
    hub_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hub",
    },
    permission: {
      type: [String],
      default: [],
    },
    height: String,
    weight: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("users", userModel);
