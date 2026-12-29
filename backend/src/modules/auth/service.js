
const User = require("../users/model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Admin Login
const adminLogin = async (email, password) => {
  const admin = await User.findOne({
    email: email.toLowerCase().trim(),
    role: "ADMIN"
  });

  if (admin.isBlocked) {
  throw new Error("Your admin account is blocked");
}

  if (!admin) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    admin.passwordHash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: admin._id,
      role: admin.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
  );

  return {
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    }
  };
};

// User Registration
const registerUser = async (name, email, phone, password) => {
  // 1. Check whether email already exists
  const existingUser = await User.findOne({
    email: email.toLowerCase().trim()
  });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  // 2. Hash the password
  const passwordHash = await bcrypt.hash(password, 10);

  // 3. Create a normal user
  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    phone: phone || null,
    passwordHash,
    role: "USER"
  });

  // 4. Return safe user details
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role
  };
};

module.exports = {
  adminLogin,
  registerUser
};
