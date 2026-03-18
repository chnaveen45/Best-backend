const express = require("express");
const router = express.Router();
const getUserProfile = require("../controllers/getUserProfile");
const getDashboard = require("../controllers/dashboardController");

router.get("/dashboard/:userId", getDashboard);
router.get("/user/:userId", getUserProfile);

module.exports = router;