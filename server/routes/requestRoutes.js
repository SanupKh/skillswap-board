const express = require('express');
const {
  createRequest,
  listSent,
  listReceived,
  acceptRequest,
  declineRequest,
  cancelRequest,
  completeRequest,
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

router.patch('/:id/accept', acceptRequest);
router.patch('/:id/decline', declineRequest);
router.patch('/:id/cancel', cancelRequest);
router.patch('/:id/complete', completeRequest);

module.exports = router;
