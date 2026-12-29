
const express = require("express");
const router = express.Router();

const {
  sendForgotPasswordOTP,
  verifyForgotPasswordOTP,
  resetAdminPassword
} = require("./controller");

router.post("/forgot-password", sendForgotPasswordOTP);
router.post("/verify-forgot-password", verifyForgotPasswordOTP);
router.post("/reset-password", resetAdminPassword);

module.exports = router;
