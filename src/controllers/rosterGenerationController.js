const { generateRoster } = require("../services/rosteringService");

exports.generateRosterForEvent = async (req, res) => {
  try {
    const { eventId, date } = req.body;
    if (!eventId || !date) {
      return res.status(400).json({ message: "Event ID and date are required." });
    }

    const generatedRosters = await generateRoster(eventId, new Date(date));

    res.status(200).json({ message: "Roster generated successfully", rosters: generatedRosters });
  } catch (error) {
    console.error("Error generating roster:", error);
    res.status(500).json({ message: "Error generating roster", error: error.message });
  }
};
