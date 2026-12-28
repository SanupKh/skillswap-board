const mongoose = require('mongoose');
const { REQUEST_STATUSES } = require('../utils/constants');

const requestSchema = new mongoose.Schema(
  {
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    message: { type: String, trim: true, maxlength: 500, default: '' },
    status: {
      type: String,
      enum: { values: REQUEST_STATUSES, message: 'Invalid status' },
      default: 'pending',
    },
  },
  { timestamps: true }
);

requestSchema.index({ sender: 1, createdAt: -1 });
requestSchema.index({ receiver: 1, createdAt: -1 });
requestSchema.index({ post: 1, sender: 1 });

module.exports = mongoose.model('Request', requestSchema);
