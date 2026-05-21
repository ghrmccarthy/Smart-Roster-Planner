const Availability = require("../models/Availability");

// Create an Availability entry
exports.createAvailability = async (req, res) => {
  try {
    const newAvailability = new Availability(req.body);
    await newAvailability.save();
    res.status(201).json(newAvailability);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all Availability entries (can filter by participant or date)
exports.getAvailabilities = async (req, res) => {
  try {
    const filter = {};
    if (req.query.participantId) {
      filter.participant = req.query.participantId;
    }
    if (req.query.date) {
      filter.date = new Date(req.query.date);
    }

    const availabilities = await Availability.find(filter)
      .populate("participant", "email")
      .populate("dutyPreferences.dutyId", "name event");
    res.status(200).json(availabilities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single Availability entry by ID
exports.getAvailabilityById = async (req, res) => {
  try {
    const availability = await Availability.findById(req.params.id)
      .populate("participant", "email")
      .populate("dutyPreferences.dutyId", "name event");
    if (!availability) return res.status(404).json({ message: "Availability entry not found" });
    res.status(200).json(availability);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update an Availability entry
exports.updateAvailability = async (req, res) => {
  try {
    const availability = await Availability.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!availability) return res.status(404).json({ message: "Availability entry not found" });
    res.status(200).json(availability);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete an Availability entry
exports.deleteAvailability = async (req, res) => {
  try {
    const availability = await Availability.findByIdAndDelete(req.params.id);
    if (!availability) return res.status(404).json({ message: "Availability entry not found" });
    res.status(200).json({ message: "Availability entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
