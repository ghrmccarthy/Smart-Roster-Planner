const Duty = require("../models/Duty");

// Create a Duty
exports.createDuty = async (req, res) => {
  try {
    const newDuty = new Duty(req.body);
    await newDuty.save();
    res.status(201).json(newDuty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all Duties (can filter by event ID)
exports.getDuties = async (req, res) => {
  try {
    const filter = {};
    if (req.query.eventId) {
      filter.event = req.query.eventId;
    }
    const duties = await Duty.find(filter).populate("event", "name description");
    res.status(200).json(duties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single Duty by ID
exports.getDutyById = async (req, res) => {
  try {
    const duty = await Duty.findById(req.params.id).populate("event", "name description");
    if (!duty) return res.status(404).json({ message: "Duty not found" });
    res.status(200).json(duty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a Duty
exports.updateDuty = async (req, res) => {
  try {
    const duty = await Duty.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!duty) return res.status(404).json({ message: "Duty not found" });
    res.status(200).json(duty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a Duty
exports.deleteDuty = async (req, res) => {
  try {
    const duty = await Duty.findByIdAndDelete(req.params.id);
    if (!duty) return res.status(404).json({ message: "Duty not found" });
    res.status(200).json({ message: "Duty deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
