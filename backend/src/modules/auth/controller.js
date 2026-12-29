
const { adminLogin, registerUser } = require("./service");

// Admin Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const result = await adminLogin(email, password);

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      token: result.token,
      admin: result.admin
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message
    });
  }
};

// User Registration
const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    const user = await registerUser(
      name,
      email,
      phone,
      password
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user
    });

  } catch (error) {
    const status = error.message === "Email already registered"
      ? 409
      : 500;

    return res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { login, register };
