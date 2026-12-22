const { body, validationResult } = require('express-validator');

// Runs after the rules: stops the request with a 400 if any rule failed
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const list = errors.array();
  return res.status(400).json({
    success: false,
    message: list[0].msg,
    errors: list.map((e) => ({ field: e.path, message: e.msg })),
  });
};

const registerRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .bail()
    .isLength({ max: 60 })
    .withMessage('Name must be 60 characters or less'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .bail()
    .isEmail()
    .withMessage('Please enter a valid email')
    .toLowerCase(),
  body('password')
    .isString()
    .withMessage('Password is required')
    .bail()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginRules = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .bail()
    .isEmail()
    .withMessage('Please enter a valid email')
    .toLowerCase(),
  body('password').notEmpty().withMessage('Password is required'),
];

const skillRules = (field) => [
  body(field)
    .optional()
    .isArray({ max: 20 })
    .withMessage(`${field} must be a list of up to 20 skills`),
  body(`${field}.*`)
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 40 })
    .withMessage('Each skill must be 1 to 40 characters'),
];

const updateProfileRules = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Name cannot be empty')
    .bail()
    .isLength({ max: 60 })
    .withMessage('Name must be 60 characters or less'),
  body('bio')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Bio must be 300 characters or less'),
  body('location')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Location must be 100 characters or less'),
  body('avatar')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Avatar link is too long'),
  ...skillRules('offers'),
  ...skillRules('wants'),
];

module.exports = { validate, registerRules, loginRules, updateProfileRules };
