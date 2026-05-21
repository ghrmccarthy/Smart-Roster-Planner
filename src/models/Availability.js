const mongoose = require("mongoose");

const availabilitySchema = new mongoose.Schema({
  participant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  preferenceType: {
    type: String,
    enum: ["prefer", "avoid", "unavailable"],
    default: "unavailable",
  },
  // For duty preferences (e.g., specific shifts or duty types)
  dutyPreferences: [
    {
      dutyId: { type: mongoose.Schema.Types.ObjectId, ref: "Duty" },
      preference: { type: String, enum: ["prefer", "avoid"], required: true },
    },
  ],
  // For preferred partners
  preferredPartners: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

const Availability = mongoose.model("Availability", availabilitySchema);

module.exports = Availability;
