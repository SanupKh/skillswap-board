const express = require('express');
const {
  listPosts,
  createPost,
  getPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validators');
const {
  createPostRules,
  updatePostRules,
} = require('../middleware/postValidators');

const router = express.Router();

// /  must come before /:id
router.get('/', listPosts);
router.post('/', protect, createPostRules, validate, createPost);
router.get('/:id', getPost);
router.put('/:id', protect, updatePostRules, validate, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
