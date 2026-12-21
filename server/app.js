const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);
app.use(express.json());

// Health check: used to confirm the server is running
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'SkillSwap API is running' });
});

// Routes
app.use('/api/auth', authRoutes);

// Unknown route handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Central error handler (expanded on Day 3)
app.use((err, req, res, next) => {
  console.error(err.stack);

  // Duplicate key (for example the same email registered twice at the same time)
  if (err.code === 11000) {
    return res
      .status(409)
      .json({ success: false, message: 'That value is already in use' });
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
    return res.status(400).json({ success: false, message });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server error',
  });
});

module.exports = app;
