const News = require('../models/News');
const AppError = require('../utils/AppError');

// GET ALL
exports.getAll = async () => {
    return await News.find().populate('createdBy', 'name email');
};

// GET ONE
exports.getById = async (id) => {
    const news = await News.findById(id).populate('createdBy', 'name email');

    if (!news) {
        throw new AppError('Новину не знайдено', 404);
    }

    return news;
};

// CREATE
exports.create = async (data, userId) => {
    return await News.create({
        ...data,
        createdBy: userId
    });
};

// UPDATE (ownership check)
exports.update = async (id, data, user) => {
    const news = await News.findById(id);

    if (!news) {
        throw new AppError('Новину не знайдено', 404);
    }

    if (
        news.createdBy.toString() !== user._id.toString() &&
        user.role !== 'admin'
    ) {
        throw new AppError('Немає доступу до редагування', 403);
    }

    Object.assign(news, data);
    await news.save();

    return news;
};

// DELETE
exports.delete = async (id) => {
    const news = await News.findByIdAndDelete(id);

    if (!news) {
        throw new AppError('Новину не знайдено', 404);
    }

    return news;
};