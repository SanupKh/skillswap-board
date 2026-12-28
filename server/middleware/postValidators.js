const { body } = require('express-validator');
const { CATEGORIES, MODES, POST_STATUSES } = require('../utils/constants');

const skill = (field, label) =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is required`)
    .bail()
    .isLength({ max: 40 })
    .withMessage(`${label} must be 40 characters or less`);

const optionalFields = [
  body('category')
    .optional()
    .isIn(CATEGORIES)
    .withMessage(`Category must be one of: ${CATEGORIES.join(', ')}`),
  body('mode')
    .optional()
    .isIn(MODES)
    .withMessage(`Mode must be one of: ${MODES.join(', ')}`),
  body('description')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be 1000 characters or less'),
  body('location')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Location must be 100 characters or less'),
];

const createPostRules = [
  skill('offerSkill', 'Skill you can teach'),
  skill('wantSkill', 'Skill you want to learn'),
  ...optionalFields,
];

const updatePostRules = [
  body('offerSkill')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Skill you can teach cannot be empty')
    .bail()
    .isLength({ max: 40 })
    .withMessage('Skill you can teach must be 40 characters or less'),
  body('wantSkill')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Skill you want to learn cannot be empty')
    .bail()
    .isLength({ max: 40 })
    .withMessage('Skill you want to learn must be 40 characters or less'),
  body('status')
    .optional()
    .isIn(POST_STATUSES)
    .withMessage(`Status must be one of: ${POST_STATUSES.join(', ')}`),
  ...optionalFields,
];

module.exports = { createPostRules, updatePostRules };
