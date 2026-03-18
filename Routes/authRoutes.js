const express = require("express");
const router = express.Router();

const registerUser = require("../controllers/registerController");
const loginUser = require("../controllers/loginController");
const updateEmail = require("../controllers/updateEmail");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/update-email", updateEmail);

module.exports = router;