const mongoose = require("mongoose");

const dutySchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  requiredParticipants: {
    type: Number,
    required: true,
    min: 1,
  },
  timeSlots: [
    {
      startTime: { type: String, required: true }, // Consider changing to Date for better manipulation
      endTime: { type: String, required: true },   // Consider changing to Date for better manipulation
    },
  ],
  // Optional: skills or roles required for this duty
  requiredSkills: [
    {
      type: String,
      trim: true,
    },
  ],
});

const Duty = mongoose.model("Duty", dutySchema);

module.exports = Duty;
