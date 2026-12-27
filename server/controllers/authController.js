const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const ApiError = require('../utils/ApiError');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body || {};

    // Reject non-string input outright: objects here would be passed into
    // Mongo queries (NoSQL operator injection, e.g. {"$gt": ""}).
    if (
      typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80 ||
      typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== 'string' || password.length < 8
    ) {
      return next(new ApiError(400, 'Invalid name, email, or password (min 8 characters)'));
    }

    // Public registration may only create customer/provider accounts.
    // 'admin' from the request body must never be honoured.
    const safeRole = role === 'provider' ? 'provider' : 'user';

    const normalizedEmail = email.trim().toLowerCase();
    const userExists = await User.findOne({ email: normalizedEmail });

    if (userExists) {
      return next(new ApiError(400, 'User already exists'));
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: safeRole
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      return next(new ApiError(400, 'Invalid user data'));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string') {
      return next(new ApiError(401, 'Invalid email or password'));
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      return next(new ApiError(401, 'Invalid email or password'));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        rating: user.role === 'provider' ? (user.providerDetails?.rating || 5.0) : undefined,
      });
    } else {
      return next(new ApiError(404, 'User not found'));
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
