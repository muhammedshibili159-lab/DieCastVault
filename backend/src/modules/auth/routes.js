
const express = require("express");
const router = express.Router();

const { login, register } = require("./controller");

// Admin Sign In
router.post("/admin/login", login);

// User Registration
router.post("/register", register);

module.exports = router;
