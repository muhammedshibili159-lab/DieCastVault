require("dotenv").config();

const connectDB = require("../config/database");
const User = require("../modules/users/model");
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
  try {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Get admin details from .env
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    // 3. Check whether all details are provided
    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin details are missing from .env");
    }

    // 4. Check whether admin already exists
    const existingAdmin = await User.findOne({
      email: ADMIN_EMAIL.toLowerCase().trim(),
      role: "ADMIN"
    });

    if (existingAdmin) {
      console.log("Admin account already exists");
      return;
    }

    // 5. Hash the password
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

    // 6. Create admin account
    const admin = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      passwordHash,
      role: "ADMIN"
    });

    console.log("Admin account created successfully:", admin.email);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    process.exit();
  }
};

createAdmin();