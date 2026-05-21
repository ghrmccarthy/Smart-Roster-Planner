const express = require("express");
const { createDuty, getDuties, getDutyById, updateDuty, deleteDuty } = require("../controllers/dutyController");

const router = express.Router();

router.post("/", createDuty);
router.get("/", getDuties);
router.get("/:id", getDutyById);
router.put("/:id", updateDuty);
router.delete("/:id", deleteDuty);

module.exports = router;