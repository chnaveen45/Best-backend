const User = require("../models/User");

const getDashboard = async (req, res) => {
  try {

    const userId = req.params.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const dashboardData = {
       name: user.name,
      balance: user.balance,
      dueAmount: user.dueAmount,
      dueDate: user.dueDate,
      meterNumber: user.meterNumber,
      lastCommunication: user.lastCommunication,
      monthlyUsage: user.monthlyUsage,
      avgDailyUsage: user.avgDailyUsage,
      peakUsage: user.peakUsage
    };

    res.json(dashboardData);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = getDashboard;