const express = require('express');
const router = express.Router();
const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLike
} = require('../controllers/postController');
const { auth } = require('../middleware/auth');
const { validatePost } = require('../middleware/validation');

// @route   GET /api/posts
// @desc    Get all posts
// @access  Public
router.get('/', getPosts);

// @route   GET /api/posts/:slug
// @desc    Get single post
// @access  Public
router.get('/:slug', getPost);

// @route   POST /api/posts
// @desc    Create post
// @access  Private
router.post('/', auth, validatePost, createPost);

// @route   PUT /api/posts/:id
// @desc    Update post
// @access  Private
router.put('/:id', auth, validatePost, updatePost);

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private
router.delete('/:id', auth, deletePost);

// @route   POST /api/posts/:id/like
// @desc    Toggle like on post
// @access  Private
router.post('/:id/like', auth, toggleLike);

module.exports = router;