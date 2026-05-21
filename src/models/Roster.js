const mongoose = require("mongoose");

const rosterSchema = new mongoose.Schema({
  duty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Duty",
    required: true,
  },
  participant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  timeSlot: {
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
  },
  status: {
    type: String,
    enum: ["assigned", "swapped", "completed", "absent"],
    default: "assigned",
  },
});

const Roster = mongoose.model("Roster", rosterSchema);

module.exports = Roster;
