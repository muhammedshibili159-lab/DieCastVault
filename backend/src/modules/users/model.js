const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    referredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      default: null
    },

    collectorHandle: {
      type: String,
      unique: true,
      sparse: true,
      trim: true
    },

   passwordHash: {
  type: String,
  required: function () {
    return !this.googleId;
  },
  default: null
},

    googleId: {
      type: String,
      default: null
    },

    avatar: {
      type: String,
      default: null
    },

    role: {
      type: String,
      enum: ["ADMIN", "USER"],
      default: "USER"
    },

    status: {
  type: String,
  enum: ["ACTIVE", "INACTIVE"],
  default: "ACTIVE"
},

    isVerified: {
      type: Boolean,
      default: false
    },

    isBlocked: {
      type: Boolean,
      default: false
    },

    walletBalance: {
      type: Number,
      default: 0
    },

    referralCode: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;