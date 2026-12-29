
const express = require("express");
const cors = require("cors");
const adminRoutes = require("./modules/admin/routes");
const authRoutes = require("./modules/auth/routes");
const otpRoutes = require("./modules/otps/routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DiecastVault Backend is running!"
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", otpRoutes);

module.exports = app;
