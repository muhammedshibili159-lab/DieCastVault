const mongoose = require("mongoose");

// 1. OTP Schema
const otpSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    otpHash: {
      type: String,
      required: true
    },
    purpose: {
      type: String,
      enum: [
        "REGISTER",
        "FORGOT_PASSWORD",
        "PROFILE_UPDATE",
        "EMAIL_CHANGE"
      ],
      required: true
    },
    expiresAt: {
      type: Date,
      required: true
    },
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// 2. OTP Attempt Schema
const otpAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    purpose: {
      type: String,
      required: true
    },
    attempts: {
      type: Number,
      default: 0
    },
    lockedUntil: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

// Ensure one attempt record per user and purpose
otpAttemptSchema.index(
  { userId: 1, purpose: 1 },
  { unique: true }
);

// 3. Create both models
const OTP = mongoose.model("OTP", otpSchema);
const OTPAttempt = mongoose.model("OTPAttempt", otpAttemptSchema);

// 4. Export both
module.exports = { OTP, OTPAttempt };