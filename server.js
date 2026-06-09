require("dotenv").config();
const dns = require("dns");
const cors = require("cors");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const userRoute = require("./routes/userRoute");
const testRoute = require("./routes/testRoute");
const authRoute = require("./routes/authRoute");



const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/user", userRoute);
app.use("/api", testRoute);
app.use("/api/auth", authRoute);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Failed");
    console.log(err);
  });

// Test Route
app.get("/", (req, res) => {
  res.send("Server running Smoothly 🚀");
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

app.use("/api/user", userRoute);