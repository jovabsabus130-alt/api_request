const express = require("express");
const protect = require("../middleware/auth");
const { getDashboard, getProfile } = require("../controllers/userController");

const router = express.Router();

router.get("/dashboard", protect, getDashboard);
router.get("/profile", protect, getProfile);

module.exports = router;