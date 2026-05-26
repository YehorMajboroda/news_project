const Comment = require('../models/Comment');
const AppError = require('../utils/AppError');

exports.getCommentsByNews = async (newsId) => {
  return await Comment.find({ news: newsId })
    .populate('user', 'name');
};

exports.createComment = async (data, newsId, userId) => {
  return await Comment.create({
    ...data,
    news: newsId,
    user: userId
  });
};

exports.deleteComment = async (commentId, currentUser) => {
  const comment = await Comment.findById(commentId);
  if (!comment) throw new AppError('Коментар не знайдено', 404);

  if (
    comment.user.toString() !== currentUser._id.toString() &&
    currentUser.role !== 'admin'
  ) {
    throw new AppError('Ви не маєте прав видалити цей коментар', 403);
  }

  await comment.deleteOne();
  return comment;
};
