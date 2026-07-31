const express = require("express");
const router = express.Router();

const {
  startTimer,
  stopTimer,
  getTimeEntries,
} = require("../controllers/timeEntryController");

router.post("/start", startTimer);

router.put("/stop/:id", stopTimer);

router.get("/", getTimeEntries);

module.exports = router;