const TimeEntry = require("../models/TimeEntry");

const startTimer = async (req, res) => {
  try {
    const { task } = req.body;

    const timeEntry = await TimeEntry.create({
      task,
      startTime: new Date(),
    });

    res.status(201).json(timeEntry);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const stopTimer = async (req, res) => {
  try {
    const { id } = req.params;

    const timeEntry = await TimeEntry.findById(id);

    if (!timeEntry) {
      return res.status(404).json({
        message: "Time Entry not found",
      });
    }

    timeEntry.endTime = new Date();

    timeEntry.duration = Math.floor(
      (timeEntry.endTime - timeEntry.startTime) / 1000
    );

    await timeEntry.save();

    res.status(200).json(timeEntry);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTimeEntries = async (req, res) => {
  try {
    const entries = await TimeEntry.find().populate("task");

    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  startTimer,
  stopTimer,
  getTimeEntries,
};