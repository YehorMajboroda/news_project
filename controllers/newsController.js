const News = require('../models/News');
const AppError = require('../utils/AppError');

// GET all news
exports.getAllNews = async (req, res, next) => {
    try {
        const news = await News.find().populate('createdBy', 'name email');

        res.status(200).json({
            success: true,
            data: news
        });
    } catch (err) {
        next(err);
    }
};

// GET one news
exports.getNews = async (req, res, next) => {
    try {
        const news = await News.findById(req.params.id).populate('createdBy', 'name email');

        if (!news) {
            return next(new AppError('Новину не знайдено', 404));
        }

        res.status(200).json({
            success: true,
            data: news
        });
    } catch (err) {
        next(err);
    }
};

// CREATE news
exports.createNews = async (req, res, next) => {
    try {
        const news = await News.create({
            ...req.body,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            data: news
        });
    } catch (err) {
        next(err);
    }
};

// UPDATE news
exports.updateNews = async (req, res, next) => {
    try {
        const news = await News.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!news) {
            return next(new AppError('Новину не знайдено', 404));
        }

        res.status(200).json({
            success: true,
            data: news
        });
    } catch (err) {
        next(err);
    }
};

// DELETE news
exports.deleteNews = async (req, res, next) => {
    try {
        const news = await News.findByIdAndDelete(req.params.id);

        if (!news) {
            return next(new AppError('Новину не знайдено', 404));
        }

        res.status(200).json({
            success: true,
            message: 'Новину видалено'
        });
    } catch (err) {
        next(err);
    }
};