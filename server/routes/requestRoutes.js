const express = require('express');
const {
  createRequest,
  listSent,
  listReceived,
} = require('../controllers/requestController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validators');
const { createRequestRules } = require('../middleware/requestValidators');

const router = express.Router();

// Every route in this file needs a valid token
router.use(protect);

router.post('/', createRequestRules, validate, createRequest);
router.get('/sent', listSent);
router.get('/received', listReceived);

module.exports = router;
