const express = require("express");
const router = express.Router();

// Import controller functions
const { register, login } = require("../controllers/authController");

// Register user
router.post("/register", register);

// Login user
router.post("/login", login);

// Export router
module.exports = router;