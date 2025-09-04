const Post = require('../models/Post');
const Like = require('../models/Like');
const Comment = require('../models/Comment');

const createPost = async (req, res) => {
  try {
    const { title, content, categories, tags, coverImage } = req.body;

    const post = new Post({
      title,
      content,
      author: req.user.id,
      categories: categories || [],
      tags: tags || [],
      coverImage: coverImage || {}
    });

    await post.save();
    await post.populate('author', 'username avatar');
    await post.populate('categories', 'name slug color');

    res.status(201).json({
      message: 'Post created successfully',
      post
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';
    const category = req.query.category || '';

    let query = { isPublished: true };

    if (search) {
      query.$text = { $search: search };
    }

    if (category) {
      query.categories = category;
    }

    const posts = await Post.find(query)
      .populate('author', 'username avatar')
      .populate('categories', 'name slug color')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getPost = async (req, res) => {
  try {
    const { slug } = req.params;

    const post = await Post.findOne({ slug, isPublished: true })
      .populate('author', 'username avatar bio social')
      .populate('categories', 'name slug color');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Increment view count
    await Post.findByIdAndUpdate(post._id, { $inc: { viewsCount: 1 } });

    res.json({ post });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, categories, tags, coverImage } = req.body;

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content, categories, tags, coverImage },
      { new: true }
    ).populate('author', 'username avatar').populate('categories', 'name slug color');

    res.json({
      message: 'Post updated successfully',
      post: updatedPost
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Post.findByIdAndDelete(id);
    await Comment.deleteMany({ post: id });
    await Like.deleteMany({ post: id });

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const toggleLike = async (req, res) => {
  try {
    const { id } = req.params;

    const existingLike = await Like.findOne({ post: id, user: req.user.id });

    if (existingLike) {
      await Like.findByIdAndDelete(existingLike._id);
      await Post.findByIdAndUpdate(id, { $inc: { likesCount: -1 } });
      res.json({ message: 'Post unliked', liked: false });
    } else {
      await Like.create({ post: id, user: req.user.id });
      await Post.findByIdAndUpdate(id, { $inc: { likesCount: 1 } });
      res.json({ message: 'Post liked', liked: true });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLike
};