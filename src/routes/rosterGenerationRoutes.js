const express = require("express");
const { generateRosterForEvent } = require("../controllers/rosterGenerationController");

const router = express.Router();

router.post("/generate", generateRosterForEvent);

module.exports = router;