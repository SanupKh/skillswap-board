const Request = require('../models/Request');
const Review = require('../models/Review');
const User = require('../models/User');

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

// Recalculates a user's average rating and review count from all their reviews
const updateRating = async (userId) => {
  const [stats] = await Review.aggregate([
    { $match: { reviewee: userId } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);

  await User.findByIdAndUpdate(userId, {
    avgRating: stats ? Math.round(stats.avg * 10) / 10 : 0,
    reviewCount: stats ? stats.count : 0,
  });
};

// POST /api/reviews
const createReview = async (req, res, next) => {
  try {
    const { requestId, rating, comment } = req.body;

    const request = await Request.findById(requestId);
    if (!request) return fail(res, 404, 'Request not found');

    const me = req.user._id.toString();
    const isSender = request.sender.toString() === me;
    const isReceiver = request.receiver.toString() === me;

    if (!isSender && !isReceiver) {
      return fail(res, 403, 'You are not part of this swap');
    }
    if (request.status !== 'completed') {
      return fail(res, 400, 'You can only review a completed swap');
    }

    const already = await Review.findOne({
      request: request._id,
      reviewer: req.user._id,
    });
    if (already) return fail(res, 409, 'You already reviewed this swap');

    // You always review the other person in the swap
    const revieweeId = isSender ? request.receiver : request.sender;

    const review = await Review.create({
      request: request._id,
      reviewer: req.user._id,
      reviewee: revieweeId,
      rating,
      comment,
    });

    await updateRating(revieweeId);

    res.status(201).json({ success: true, review });
  } catch (error) {
    next(error);
  }
};

// GET /api/reviews/user/:id  (reviews written about this user)
const getUserReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.id })
      .sort({ createdAt: -1 })
      .populate('reviewer', 'name location');

    res.json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    next(error);
  }
};

module.exports = { createReview, getUserReviews };
