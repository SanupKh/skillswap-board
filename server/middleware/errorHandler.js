// Handles requests to routes that do not exist
const notFound = (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
};

// One place that turns any error into a clean JSON response
const errorHandler = (err, req, res, next) => {
  // Bad or expired login token
  if (err.name === 'JsonWebTokenError') {
    return res
      .status(401)
      .json({ success: false, message: 'Not authorized, invalid token' });
  }
  if (err.name === 'TokenExpiredError') {
    return res
      .status(401)
      .json({ success: false, message: 'Session expired, please log in again' });
  }

  // Duplicate key (for example the same email registered twice at once)
  if (err.code === 11000) {
    return res
      .status(409)
      .json({ success: false, message: 'That value is already in use' });
  }

  // Mongoose schema validation
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
    return res.status(400).json({ success: false, message });
  }

  // Invalid ObjectId in a URL, for example /api/users/abc
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid id' });
  }

  // Anything else is an unexpected error: log it so you can debug
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server error',
  });
};

module.exports = { notFound, errorHandler };
