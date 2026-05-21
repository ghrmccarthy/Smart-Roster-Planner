const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  eventType: {
    type: String,
    enum: ["one-off", "recurring"],
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  // For recurring events
  recurrence: {
    type: String, // e.g., "daily", "weekly", "monthly"
  },
  recurrenceEnds: {
    type: Date, // or after X occurrences
  },
});

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
