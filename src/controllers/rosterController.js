const Roster = require("../models/Roster");

// Create a Roster entry
exports.createRoster = async (req, res) => {
  try {
    const newRoster = new Roster(req.body);
    await newRoster.save();
    res.status(201).json(newRoster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all Roster entries (can filter by duty, participant, or date)
exports.getRosters = async (req, res) => {
  try {
    const filter = {};
    if (req.query.dutyId) {
      filter.duty = req.query.dutyId;
    }
    if (req.query.participantId) {
      filter.participant = req.query.participantId;
    }
    if (req.query.date) {
      filter.date = new Date(req.query.date);
    }

    const rosters = await Roster.find(filter)
      .populate("duty", "name event")
      .populate("participant", "email");
    res.status(200).json(rosters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single Roster entry by ID
exports.getRosterById = async (req, res) => {
  try {
    const roster = await Roster.findById(req.params.id)
      .populate("duty", "name event")
      .populate("participant", "email");
    if (!roster) return res.status(404).json({ message: "Roster entry not found" });
    res.status(200).json(roster);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a Roster entry
exports.updateRoster = async (req, res) => {
  try {
    const roster = await Roster.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!roster) return res.status(404).json({ message: "Roster entry not found" });
    res.status(200).json(roster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a Roster entry
exports.deleteRoster = async (req, res) => {
  try {
    const roster = await Roster.findByIdAndDelete(req.params.id);
    if (!roster) return res.status(404).json({ message: "Roster entry not found" });
    res.status(200).json({ message: "Roster entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
