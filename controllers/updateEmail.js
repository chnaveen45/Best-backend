const User = require("../models/User");

const updateEmail = async (req, res) => {
  try {
    const { userId, email } = req.body;

    // 1️⃣ Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already in use"
      });
    }

    // 2️⃣ Update email
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { email },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "Email updated successfully",
      user: updatedUser
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = updateEmail;