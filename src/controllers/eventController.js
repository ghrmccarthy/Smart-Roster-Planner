const Event = require("../models/Event");
const { generateRecurringEvents } = require("../utils/scheduler");

// Create an Event
exports.createEvent = async (req, res) => {
  try {
    const { eventType, ...eventData } = req.body;

    if (eventType === "recurring") {
      const tempEvent = new Event({ ...eventData, eventType });
      const generatedEvents = generateRecurringEvents(tempEvent);

      const savedEvents = [];
      for (const event of generatedEvents) {
        // Ensure the _id is not reused if it was already set by generateRecurringEvents placeholder
        // Mongoose will generate a new one if _id is not provided or is null/undefined
        const newEventInstance = new Event(event);
        await newEventInstance.save();
        savedEvents.push(newEventInstance);
      }
      res.status(201).json(savedEvents);

    } else {
      const newEvent = new Event(req.body);
      await newEvent.save();
      res.status(201).json(newEvent);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all Events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("organizer", "email role");
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single Event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("organizer", "email role");
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update an Event
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete an Event
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
