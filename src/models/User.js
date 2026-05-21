const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["Administrator", "Organizer", "Participant"],
    default: "Participant",
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
