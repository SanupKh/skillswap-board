const express = require('express');
const { getMe, updateMe, getMatches } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { validate, updateProfileRules } = require('../middleware/validators');

const router = express.Router();

// Every route in this file needs a valid token
router.use(protect);

router.get('/me', getMe);
router.get('/matches', getMatches);
router.put('/me', updateProfileRules, validate, updateMe);

module.exports = router;
