const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protects a route: only requests with a valid token get through
const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authorized, no token' });
    }

    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'User no longer exists' });
    }

    req.user = user; // available in every controller after this middleware
    next();
  } catch (error) {
    next(error); // invalid or expired tokens are handled in errorHandler.js
  }
};

module.exports = { protect };
