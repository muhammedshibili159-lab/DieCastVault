
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// Import route files
const adminAuthRoutes = require("./routes/admin/authRoutes");

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// Enable cookies
app.use(cookieParser());

// Configure CORS for frontend communication
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DiecastVault API is running",
  });
});

// Register API routes
app.use("/api/auth", adminAuthRoutes);

// Handle unknown API endpoints
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

module.exports = app;
