const User = require("../models/User");
const bcrypt = require("bcrypt");

const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    res.json({
      message: "Login Successful",
      user
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = loginUser;