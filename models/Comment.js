const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Текст коментаря обов\'язковий'],
    trim: true,
    minlength: 5,
    maxlength: 500
  },
  news: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'News',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: { type: Date, default: Date.now }
});


commentSchema.index({ news: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Comment', commentSchema);
