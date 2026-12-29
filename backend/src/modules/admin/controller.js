
const {
  getAllUsers,
  blockUser,
  unblockUser
} = require("./service");

// Get all users
const getUsers = async (req, res) => {
  try {
    const search = (req.query.search || "").trim();
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values"
      });
    }

    const result = await getAllUsers(search, page, limit);

    return res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Block user
const block = async (req, res) => {
  try {
    const user = await blockUser(req.params.id);

    return res.status(200).json({
      success: true,
      message: "User blocked successfully",
      user
    });
  } catch (error) {
    const status = error.name === "CastError" ? 400 :
      error.message === "User not found" ? 404 : 500;

    return res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Unblock user
const unblock = async (req, res) => {
  try {
    const user = await unblockUser(req.params.id);

    return res.status(200).json({
      success: true,
      message: "User unblocked successfully",
      user
    });
  } catch (error) {
    const status = error.name === "CastError" ? 400 :
      error.message === "User not found" ? 404 : 500;

    return res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getUsers,
  block,
  unblock
};
