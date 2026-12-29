
const User = require("../users/model");

// Get all normal users with search and pagination
const getAllUsers = async (search, page, limit) => {
  const filter = {
    role: "USER"
  };

  // Backend search
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } }
    ];
  }

  const skip = (page - 1) * limit;

  const [users, totalUsers] = await Promise.all([
    User.find(filter)
      .select("-passwordHash -googleId")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(filter)
  ]);

  return {
    users,
    pagination: {
      totalUsers,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      limit
    }
  };
};

// Block a user
const blockUser = async (userId) => {
  const user = await User.findOneAndUpdate(
    { _id: userId, role: "USER" },
    { isBlocked: true },
    { new: true, runValidators: true }
  ).select("-passwordHash -googleId");

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

// Unblock a user
const unblockUser = async (userId) => {
  const user = await User.findOneAndUpdate(
    { _id: userId, role: "USER" },
    { isBlocked: false },
    { new: true, runValidators: true }
  ).select("-passwordHash -googleId");

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

module.exports = {
  getAllUsers,
  blockUser,
  unblockUser
};
