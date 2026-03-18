const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://voice3893_db_user:zgn6RmMmc06ESAQ0@bestbackend.af2xq4h.mongodb.net/?appName=Bestbackend");

    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;