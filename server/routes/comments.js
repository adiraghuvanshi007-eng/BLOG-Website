const express = require('express');
const router = express.Router();
const {
  createComment,
  getComments,
  deleteComment
} = require('../controllers/commentController');
const { auth } = require('../middleware/auth');
const { validateComment } = require('../middleware/validation');

// @route   GET /api/comments/:postId
// @desc    Get comments for a post
// @access  Public
router.get('/:postId', getComments);

// @route   POST /api/comments/:postId
// @desc    Create comment
// @access  Private
router.post('/:postId', auth, validateComment, createComment);

// @route   DELETE /api/comments/:id
// @desc    Delete comment
// @access  Private
router.delete('/:id', auth, deleteComment);

module.exports = router;