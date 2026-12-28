const mongoose = require('mongoose');
const { CATEGORIES, MODES, POST_STATUSES } = require('../utils/constants');

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    offerSkill: {
      type: String,
      required: [true, 'Skill you can teach is required'],
      trim: true,
      lowercase: true,
      maxlength: 40,
    },
    wantSkill: {
      type: String,
      required: [true, 'Skill you want to learn is required'],
      trim: true,
      lowercase: true,
      maxlength: 40,
    },
    category: {
      type: String,
      enum: { values: CATEGORIES, message: 'Invalid category' },
      default: 'Other',
    },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    mode: {
      type: String,
      enum: { values: MODES, message: 'Invalid mode' },
      default: 'both',
    },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    status: {
      type: String,
      enum: { values: POST_STATUSES, message: 'Invalid status' },
      default: 'open',
    },
  },
  { timestamps: true }
);

// Indexes used by browse and filters
postSchema.index({ offerSkill: 1 });
postSchema.index({ wantSkill: 1 });
postSchema.index({ author: 1 });
postSchema.index({ category: 1 });
postSchema.index({ status: 1, createdAt: -1 }); // newest open posts first

module.exports = mongoose.model('Post', postSchema);
