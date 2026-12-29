
require("dotenv").config();

const connectDB = require("../config/database");
const User = require("../modules/users/model");
const bcrypt = require("bcryptjs");

const updateAdminPassword = async () => {
  try {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Get admin credentials from .env
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    // 3. Validate environment variables
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin email or password is missing from .env");
    }

    // 4. Find the existing admin
    const admin = await User.findOne({
      email: ADMIN_EMAIL.toLowerCase().trim(),
      role: "ADMIN"
    });

    if (!admin) {
      throw new Error("Admin account not found");
    }

    // 5. Hash the new password
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

    // 6. Update the existing admin
    admin.passwordHash = passwordHash;
    await admin.save();

    console.log("Admin password updated successfully");

  } catch (error) {
    console.error("Password update failed:", error.message);
  } finally {
    process.exit();
  }
};

updateAdminPassword();
