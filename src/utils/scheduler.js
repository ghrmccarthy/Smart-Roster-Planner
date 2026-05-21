const mongoose = require("mongoose");

const generateRecurringEvents = (event) => {
  const events = [];
  // Placeholder for logic to generate recurring event dates
  // This would involve libraries like \'rrule\' or custom date calculations
  // For now, it will return an array with the initial event for one-off types
  if (event.eventType === "one-off") {
    events.push(event);
  } else if (event.eventType === "recurring") {
    // Example: Daily recurrence for 7 days after startDate
    let currentDate = new Date(event.startDate);
    while (currentDate <= event.endDate) {
      events.push({
        ...event.toObject(), // Create a new object to avoid modifying the original
        startDate: new Date(currentDate), // Ensure unique date object for each event
        endDate: new Date(currentDate), // For daily, end date is same as start date
        _id: new mongoose.Types.ObjectId(), // Generate new ID for each occurrence
      });
      currentDate.setDate(currentDate.getDate() + 1); // Move to next day

      if (events.length > 365) { // Prevent infinite loops for very long recurrences
        console.warn("Too many recurring events generated, stopping at 365.");
        break;
      }
    }
  }
  return events;
};

module.exports = { generateRecurringEvents };
