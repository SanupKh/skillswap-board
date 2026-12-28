const { body } = require('express-validator');

const createRequestRules = [
  body('postId')
    .notEmpty()
    .withMessage('Post id is required')
    .bail()
    .isMongoId()
    .withMessage('Invalid post id'),
  body('message')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Message must be 500 characters or less'),
];

module.exports = { createRequestRules };
