const express = require('express');
const {
  createReview,
  getUserReviews,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validators');
const { createReviewRules } = require('../middleware/reviewValidators');

const router = express.Router();

// Every route in this file needs a valid token
router.use(protect);

router.post('/', createReviewRules, validate, createReview);
router.get('/user/:id', getUserReviews);

module.exports = router;
