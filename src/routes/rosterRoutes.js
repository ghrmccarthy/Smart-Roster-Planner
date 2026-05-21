const express = require("express");
const { createRoster, getRosters, getRosterById, updateRoster, deleteRoster } = require("../controllers/rosterController");

const router = express.Router();

router.post("/", createRoster);
router.get("/", getRosters);
router.get("/:id", getRosterById);
router.put("/:id", updateRoster);
router.delete("/:id", deleteRoster);

module.exports = router;