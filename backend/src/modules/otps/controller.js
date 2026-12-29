
const User = require("../users/model");
const { generateOTP, verifyOTP } = require("./service");
const { OTP } = require("./model");


const resetAdminPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      role: "ADMIN"
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found"
      });
    }

    // Check whether OTP was successfully verified
    const verifiedOTP = await OTP.findOne({
      userId: user._id,
      purpose: "FORGOT_PASSWORD",
      isVerified: true
    });

    if (!verifiedOTP) {
      return res.status(400).json({
        success: false,
        message: "Please verify your OTP first"
      });
    }

    // Hash the new password
    const bcrypt = require("bcryptjs");
    user.passwordHash = await bcrypt.hash(newPassword, 10);

    await user.save();

    // Remove the used OTP
    await OTP.deleteOne({ _id: verifiedOTP._id });

    res.status(200).json({
      success: true,
      message: "Password reset successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Send OTP for forgot password
const sendForgotPasswordOTP = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      role: "ADMIN"
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found"
      });
    }

    await generateOTP(user, "FORGOT_PASSWORD");

    res.status(200).json({
      success: true,
      message: "OTP sent to your registered email"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const verifyForgotPasswordOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      role: "ADMIN"
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found"
      });
    }

    await verifyOTP(user._id, "FORGOT_PASSWORD", otp);

    res.status(200).json({
      success: true,
      message: "OTP verified successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  sendForgotPasswordOTP,
  verifyForgotPasswordOTP,
  resetAdminPassword
};
