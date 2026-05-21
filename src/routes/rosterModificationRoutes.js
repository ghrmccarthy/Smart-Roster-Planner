const express = require("express");
const { requestDutySwap, approveDutySwap, manualRosterAdjustment } = require("../controllers/rosterModificationController");

const router = express.Router();

router.post("/swap/request", requestDutySwap);
router.post("/swap/approve", approveDutySwap);
router.put("/manual-adjust", manualRosterAdjustment);

module.exports = router;