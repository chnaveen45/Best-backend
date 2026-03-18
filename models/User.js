// const mongoose = require("mongoose");

// const UserSchema = new mongoose.Schema({
//   fullName: {
//     type: String,
//     required: true
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   password: {
//     type: String,
//     required: true
//   }
// });

// module.exports = mongoose.model("User", UserSchema);


const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: String,
  email: String,
  password: String,

  balance: Number,
  dueAmount: Number,
  dueDate: String,

  meterNumber: String,
  lastCommunication: String,

  monthlyUsage: [Number],

  avgDailyUsage: Number,
  peakUsage: Number

});

module.exports = mongoose.model("User", userSchema);