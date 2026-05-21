const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");
const eventRoutes = require("./routes/eventRoutes");
const dutyRoutes = require("./routes/dutyRoutes");
const rosterRoutes = require("./routes/rosterRoutes");
const availabilityRoutes = require("./routes/availabilityRoutes");
const rosterGenerationRoutes = require("./routes/rosterGenerationRoutes");
const rosterModificationRoutes = require("./routes/rosterModificationRoutes");
const rosterExportRoutes = require("./routes/rosterExportRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/smart-roster-planner", {
})
.then(() => console.log("MongoDB connected..."))
.catch(err => console.error(err));

app.use(express.json());

// Use Routes
app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/duties", dutyRoutes);
app.use("/api/rosters", rosterRoutes);
app.use("/api/availabilities", availabilityRoutes);
app.use("/api/roster-generation", rosterGenerationRoutes);
app.use("/api/roster-modifications", rosterModificationRoutes);
app.use("/api/roster-exports", rosterExportRoutes);

app.get("/", (req, res) => {
  res.send("Smart Roster Planner API is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
