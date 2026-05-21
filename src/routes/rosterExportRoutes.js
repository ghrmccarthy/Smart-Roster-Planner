const express = require("express");
const { exportRoster, shareRoster } = require("../controllers/rosterExportController");

const router = express.Router();

router.get("/export", exportRoster);
router.post("/share", shareRoster);

module.exports = router;