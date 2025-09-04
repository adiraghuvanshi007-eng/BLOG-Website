const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true,
    maxlength: 200
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true
  },
  content: { type: String, required: true },
  excerpt: { type: String, maxlength: 300 },
  coverImage: {
    publicId: String,
    url: String,
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  categories: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category' 
  }],
  tags: [{ 
    type: String, 
    lowercase: true, 
    trim: true 
  }],
  isPublished: { type: Boolean, default: true },
  publishedAt: { type: Date, default: Date.now },
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  viewsCount: { type: Number, default: 0 },
}, { timestamps: true });

PostSchema.index({ title: 'text', content: 'text', tags: 1 });
PostSchema.index({ author: 1, createdAt: -1 });
PostSchema.index({ isPublished: 1, publishedAt: -1 });

PostSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  if (this.isModified('content') && !this.excerpt) {
    this.excerpt = this.content.replace(/<[^>]*>/g, '').substring(0, 300);
  }
  next();
});

module.exports = mongoose.model('Post', PostSchema);