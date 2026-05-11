const catchAsync = require('../utils/catchAsync');
const newsService = require('../services/newsService');

// GET ALL
exports.getAllNews = catchAsync(async (req, res) => {
    const news = await newsService.getAll();

    res.status(200).json({
        success: true,
        data: news
    });
});

// GET ONE
exports.getNews = catchAsync(async (req, res) => {
    const news = await newsService.getById(req.params.id);

    res.status(200).json({
        success: true,
        data: news
    });
});

// CREATE
exports.createNews = catchAsync(async (req, res) => {
    const news = await newsService.create(req.body, req.user._id);

    res.status(201).json({
        success: true,
        data: news
    });
});

// UPDATE
exports.updateNews = catchAsync(async (req, res) => {
    const news = await newsService.update(
        req.params.id,
        req.body,
        req.user
    );

    res.status(200).json({
        success: true,
        data: news
    });
});

// DELETE
exports.deleteNews = catchAsync(async (req, res) => {
    await newsService.delete(req.params.id);

    res.status(200).json({
        success: true,
        message: 'Новину видалено'
    });
});