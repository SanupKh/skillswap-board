const { body } = require('express-validator');

const createReviewRules = [
  body('requestId')
    .notEmpty()
    .withMessage('Request id is required')
    .bail()
    .isMongoId()
    .withMessage('Invalid request id'),
  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .bail()
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be a whole number from 1 to 5')
    .toInt(),
  body('comment')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment must be 500 characters or less'),
];

module.exports = { createReviewRules };
