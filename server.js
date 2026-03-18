require("dotenv").config();
const express = require("express");
const cors = require("cors");


const connectDB = require("./config/db");
const authRoutes = require("./Routes/authRoutes");
const dashboardRoutes = require("./Routes/dashboardRoutes");


const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api", dashboardRoutes);
app.get("/", (req, res) => {
  res.send("Hello from Express on Vercel");
});
// app.listen(5000, () => {
//   console.log("Server running");
// });