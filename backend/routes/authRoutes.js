const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authController");

console.log("AUTH ROUTES LOADED");
console.log("TEST ROUTE EXIST");
// Register route

router.get("/test", (req, res) => {
  console.log("TEST ROUTE WORKING");
  res.json({ message: "Route working" });
});
router.post("/register", registerUser);


router.post("/login", (req, res, next) => {
  console.log("Login route called");
  next();
}, loginUser);

module.exports = router;