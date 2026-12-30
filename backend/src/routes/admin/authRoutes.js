
const express = require("express");
const router = express.Router();

const authController = require("../../controllers/admin/authController");

// Admin login
router.post("/admin/login", authController.login);

// Admin logout
router.post("/admin/logout", authController.logout);

module.exports = router;
