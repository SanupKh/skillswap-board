const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Shape of the user object sent back to the client (never includes the password)
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio,
  location: user.location,
  offers: user.offers,
  wants: user.wants,
  avatar: user.avatar,
  avgRating: user.avgRating,
  reviewCount: user.reviewCount,
});

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return fail(res, 400, 'Name, email and password are required');
    }
    if (!emailPattern.test(email)) {
      return fail(res, 400, 'Please enter a valid email');
    }
    if (password.length < 6) {
      return fail(res, 400, 'Password must be at least 6 characters');
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return fail(res, 409, 'An account with this email already exists');
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return fail(res, 400, 'Email and password are required');
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      '+password'
    );

    // Same message for unknown email and wrong password, so attackers learn nothing
    if (!user || !(await user.matchPassword(password))) {
      return fail(res, 401, 'Invalid email or password');
    }

    res.json({
      success: true,
      token: generateToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
