// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");


// const connectDB = require("./config/db");
// const authRoutes = require("./Routes/authRoutes");
// const dashboardRoutes = require("./Routes/dashboardRoutes");


// const app = express();

// app.use(express.json());
// app.use(cors());

// connectDB();

// app.use("/api/auth", authRoutes);
// app.use("/api", dashboardRoutes);
// app.get("/", (req, res) => {
//   res.send("Hello from Express on Vercel");
// });


require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./Routes/authRoutes");
const dashboardRoutes = require("./Routes/dashboardRoutes");

const app = express();

app.use(express.json());
app.use(cors());

// ✅ Make DB connection safe
connectDB().catch(err => {
  console.error("DB connection failed:", err);
});

app.use("/api/auth", authRoutes);
app.use("/api", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("Hello from Express on Vercel 🚀");
});

// ✅ IMPORTANT: export app (NO app.listen)
module.exports = app;