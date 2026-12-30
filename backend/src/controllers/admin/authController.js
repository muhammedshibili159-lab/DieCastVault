
const authService = require("../../services/admin/authService");

// Admin login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Call the authentication service
    const result = await authService.loginAdmin(email, password);

   // Store Admin Access Token in HttpOnly cookie
res.cookie("adminAccessToken", result.accessToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 15 * 60 * 1000,
});

// Store Admin Refresh Token in HttpOnly cookie
res.cookie("adminRefreshToken", result.refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

    // Send admin details to frontend
    res.status(200).json({
      success: true,
      message: "Admin login successful",
      admin: result.admin,
    });
  } catch (error) {
    next(error);
  }
};

// Admin logout
const logout = (req, res, next) => {
  try {
   // Clear Admin Access Token
res.clearCookie("adminAccessToken", {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
});

// Clear Admin Refresh Token
res.clearCookie("adminRefreshToken", {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
});

    res.status(200).json({
      success: true,
      message: "Admin logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  logout,
};
