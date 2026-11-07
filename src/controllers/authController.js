const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");

const formatUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

// POST /api/auth/register
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (await User.findOne({ email })) {
    throw new ApiError(409, "Email already registered");
  }

  // role is never taken from the request: everyone who registers is a "user"
  const user = await User.create({ name, email, password });
  res.status(201).json({ user: formatUser(user), token: generateToken(user._id) });
});

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  // same message for wrong email or wrong password, so attackers learn nothing
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  res.json({ user: formatUser(user), token: generateToken(user._id) });
});

// GET /api/auth/me
exports.getMe = (req, res) => {
  res.json({ user: formatUser(req.user) });
};
