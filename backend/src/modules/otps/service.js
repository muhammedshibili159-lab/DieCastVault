
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const { OTP, OTPAttempt } = require("./model");
const transporter = require("../../config/email");

// Generate and send OTP
const generateOTP = async (user, purpose) => {
  // 1. Find the attempt record
  let attemptRecord = await OTPAttempt.findOne({
    userId: user._id,
    purpose
  });

  // 2. Check whether the user is locked
  if (attemptRecord?.lockedUntil > new Date()) {
    throw new Error("Too many attempts. Try again after 30 minutes.");
  }

  // 3. Reset attempts if the cooldown has expired
  if (attemptRecord?.lockedUntil && attemptRecord.lockedUntil <= new Date()) {
    attemptRecord.attempts = 0;
    attemptRecord.lockedUntil = null;
    await attemptRecord.save();
  }

  // 4. Create an attempt record if one doesn't exist
  if (!attemptRecord) {
    attemptRecord = await OTPAttempt.create({
      userId: user._id,
      purpose,
      attempts: 0,
      lockedUntil: null
    });
  }

  // 5. Generate a 6-digit OTP
  const otp = crypto.randomInt(100000, 1000000).toString();

  // 6. Hash the OTP
  const otpHash = await bcrypt.hash(otp, 10);

  // 7. Delete previous OTPs for the same purpose
  await OTP.deleteMany({
    userId: user._id,
    purpose
  });

  // 8. Store the new OTP
  await OTP.create({
    userId: user._id,
    otpHash,
    purpose,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000)
  });

  // 9. Send OTP through email
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: "DiecastVault Verification OTP",
    text: `Your OTP is ${otp}. It expires in 5 minutes.`
  });

  return true;
};

// Verify OTP
const verifyOTP = async (userId, purpose, enteredOTP) => {
  // 1. Find the attempt record
  const attemptRecord = await OTPAttempt.findOne({
    userId,
    purpose
  });

  if (!attemptRecord) {
    throw new Error("OTP attempt record not found");
  }

  // 2. Check whether the user is locked
  if (attemptRecord.lockedUntil > new Date()) {
    throw new Error("Too many attempts. Try again after 30 minutes.");
  }

  // 3. Reset attempts if the cooldown has expired
  if (attemptRecord.lockedUntil && attemptRecord.lockedUntil <= new Date()) {
    attemptRecord.attempts = 0;
    attemptRecord.lockedUntil = null;
    await attemptRecord.save();
  }

  // 4. Find an unexpired OTP
  const otpRecord = await OTP.findOne({
    userId,
    purpose,
    expiresAt: { $gt: new Date() },
    isVerified: false
  });

  if (!otpRecord) {
    throw new Error("OTP expired or not found");
  }

  // 5. Compare entered OTP with stored hash
  const isMatch = await bcrypt.compare(
    enteredOTP,
    otpRecord.otpHash
  );

  // 6. Handle incorrect OTP
  if (!isMatch) {
    attemptRecord.attempts += 1;

    if (attemptRecord.attempts >= 5) {
      attemptRecord.lockedUntil = new Date(
        Date.now() + 30 * 60 * 1000
      );
    }

    await attemptRecord.save();

    if (attemptRecord.attempts >= 5) {
      throw new Error("Too many attempts. Try again after 30 minutes.");
    }

    throw new Error("Invalid OTP");
  }

  // 7. Mark OTP as verified
  otpRecord.isVerified = true;
  await otpRecord.save();

  // 8. Reset failed attempts after successful verification
  attemptRecord.attempts = 0;
  attemptRecord.lockedUntil = null;
  await attemptRecord.save();

  return true;
};

module.exports = {
  generateOTP,
  verifyOTP
};
