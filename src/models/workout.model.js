const mongoose = require("mongoose");

const workoutModel = new mongoose.Schema(
  {
    name: {
      type: Object,
      required: true,
    },
    description: Object,
    image: String,
    hub_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hub",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("workouts", workoutModel);
