const Post = require('../models/Post');
const escapeRegex = require('../utils/escapeRegex');
const { MODES } = require('../utils/constants');

const authorFields = 'name location bio offers wants avgRating reviewCount';
const listAuthorFields = 'name location avgRating reviewCount';

// Query values must be plain text (blocks tricks like ?skill[$ne]=x)
const text = (value) => (typeof value === 'string' ? value.trim() : '');

// Case-insensitive "contains" match
const contains = (value) => new RegExp(escapeRegex(value), 'i');

// Finds a post and makes sure the logged-in user owns it
const findOwnPost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404).json({ success: false, message: 'Post not found' });
    return null;
  }
  if (post.author.toString() !== req.user._id.toString()) {
    res
      .status(403)
      .json({ success: false, message: 'You can only change your own posts' });
    return null;
  }
  return post;
};

// GET /api/posts  (public)
// Filters: skill, offer, want, category, location, mode. Paging: page, limit
const listPosts = async (req, res, next) => {
  try {
    const skill = text(req.query.skill);
    const offer = text(req.query.offer);
    const want = text(req.query.want);
    const category = text(req.query.category);
    const location = text(req.query.location);
    const mode = text(req.query.mode).toLowerCase();

    const filter = { status: 'open' };

    // skill matches either what is offered or what is wanted
    if (skill) filter.$or = [{ offerSkill: contains(skill) }, { wantSkill: contains(skill) }];
    if (offer) filter.offerSkill = contains(offer);
    if (want) filter.wantSkill = contains(want);
    if (category) {
      filter.category = new RegExp(`^${escapeRegex(category)}$`, 'i');
    }
    if (location) filter.location = contains(location);
    // "online" also shows posts that work both ways
    if (MODES.includes(mode)) filter.mode = { $in: [mode, 'both'] };

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);

    const [total, posts] = await Promise.all([
      Post.countDocuments(filter),
      Post.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('author', listAuthorFields),
    ]);

    res.json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      count: posts.length,
      posts,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/posts
const createPost = async (req, res, next) => {
  try {
    const { offerSkill, wantSkill, category, description, mode, location } =
      req.body;

    const post = await Post.create({
      author: req.user._id, // always the logged-in user, never taken from the body
      offerSkill,
      wantSkill,
      category,
      description,
      mode,
      location,
    });

    res.status(201).json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

// GET /api/posts/:id  (public)
const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      'author',
      authorFields
    );

    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: 'Post not found' });
    }

    res.json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

// PUT /api/posts/:id  (owner only)
const updatePost = async (req, res, next) => {
  try {
    const post = await findOwnPost(req, res);
    if (!post) return;

    // Only these fields can be changed. The author can never be changed.
    const allowed = [
      'offerSkill',
      'wantSkill',
      'category',
      'description',
      'mode',
      'location',
      'status',
    ];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) post[field] = req.body[field];
    });

    await post.save();
    res.json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/posts/:id  (owner only)
const deletePost = async (req, res, next) => {
  try {
    const post = await findOwnPost(req, res);
    if (!post) return;

    await post.deleteOne();
    res.json({ success: true, message: 'Post deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { listPosts, createPost, getPost, updatePost, deletePost };
