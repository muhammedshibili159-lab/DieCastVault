
const express = require("express");
const router = express.Router();

const {
  getUsers,
  block,
  unblock
} = require("./controller");

const {
  verifyToken,
  verifyAdmin
} = require("../../middleware/authMiddleware");

// Protect all admin routes
router.use(verifyToken, verifyAdmin);

// Get users
router.get("/users", getUsers);

// Block user
router.patch("/users/:id/block", block);

// Unblock user
router.patch("/users/:id/unblock", unblock);

module.exports = router;
