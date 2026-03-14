const mongoose = require("mongoose");

const userDaysWorkoutModel = new mongoose.Schema(
  {
    day: {
      type: String,
      required: true,
    },
    workout_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "workout",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

module.exports = mongoose.model("user_days_workouts", userDaysWorkoutModel);
