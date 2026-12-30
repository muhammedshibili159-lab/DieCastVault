
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

// Admin login
const loginAdmin = async (email, password) => {
  // 1. Find the admin account using email
  const admin = await User.findOne({
    email: email.toLowerCase().trim(),
    role: "ADMIN",
  });

  // 2. Check whether the admin account exists
  if (!admin) {
    throw new Error("Invalid email or password");
  }

  // 3. Check whether the admin account is blocked
  if (admin.isBlocked) {
    throw new Error("Your account has been blocked");
  }

  // 4. Compare the entered password with the stored password hash
  const isPasswordValid = await bcrypt.compare(
    password,
    admin.passwordHash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

// 5. Generate Admin Access Token
const accessToken = jwt.sign(
  {
    userId: admin._id,
    role: admin.role,
  },
  process.env.ADMIN_ACCESS_TOKEN_SECRET,
  {
    expiresIn: process.env.ADMIN_ACCESS_TOKEN_EXPIRES_IN || "15m",
  }
);

// 6. Generate Admin Refresh Token
const refreshToken = jwt.sign(
  {
    userId: admin._id,
    role: admin.role,
  },
  process.env.ADMIN_REFRESH_TOKEN_SECRET,
  {
    expiresIn: process.env.ADMIN_REFRESH_TOKEN_EXPIRES_IN || "7d",
  }
);

  // 6. Return the token and safe admin information
return {
  accessToken,
  refreshToken,
  admin: {
    _id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  },
};
}
module.exports = {
  loginAdmin,
};
