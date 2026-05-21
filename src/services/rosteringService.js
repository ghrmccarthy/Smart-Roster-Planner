const Roster = require("../models/Roster");
const Availability = require("../models/Availability");
const User = require("../models/User");
const Duty = require("../models/Duty");

const generateRoster = async (eventId, date) => {
  // 1. Fetch all relevant data for the event, duties, participants, and their availabilities/preferences
  const duties = await Duty.find({ event: eventId });
  const participants = await User.find({ role: { $in: ["Participant", "Organizer"] } }); // Or a more specific filter
  const availabilities = await Availability.find({ date: date }).populate("participant");

  // 2. Initialize an empty roster for the given date
  const newRosters = [];

  // 3. Implement the rostering algorithm logic here
  //    - Iterate through duties and their required participants
  //    - For each slot, find eligible participants based on:
  //        - Availability (must be available)
  //        - Skills (if required by duty)
  //        - Preferences (prioritize preferred, avoid avoided)
  //        - Fair distribution (consider past assignments - requires fetching Roster history)
  //        - Couple-pairing constraints (if applicable)

  // Placeholder for the complex rostering logic
  for (const duty of duties) {
    for (let i = 0; i < duty.requiredParticipants; i++) {
      // Basic assignment for demonstration, without full algorithm logic
      // In a real scenario, this would select the best participant
      if (participants.length > 0) {
        const assignedParticipant = participants[i % participants.length]; // Simple round-robin for now

        const rosterEntry = new Roster({
          duty: duty._id,
          participant: assignedParticipant._id,
          date: date,
          timeSlot: duty.timeSlots[0] || { startTime: "00:00", endTime: "23:59" }, // Default if no specific time slot
          status: "assigned",
        });
        newRosters.push(rosterEntry);
      }
    }
  }

  // 4. Save the generated roster entries to the database
  await Roster.insertMany(newRosters);

  return newRosters;
};

module.exports = { generateRoster };
