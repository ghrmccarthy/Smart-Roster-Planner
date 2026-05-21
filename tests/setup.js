const mongoose = require("mongoose");

module.exports = async () => {
  console.log("Connecting to MongoDB for tests...");
  await mongoose.connect("mongodb://localhost:27017/smart-roster-planner-test");
  console.log("MongoDB test connection established.");
  // You can also seed data here if needed
};
