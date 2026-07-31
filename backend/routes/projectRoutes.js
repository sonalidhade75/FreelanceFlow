const express = require("express");
const router = express.Router();

const {
  addProject,
  getProjects,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

router.post("/", addProject);

router.get("/", getProjects);

router.put("/:id", updateProject);

router.delete("/:id", deleteProject);

module.exports = router;