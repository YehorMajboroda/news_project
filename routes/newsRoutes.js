const express = require('express');
const router = express.Router();

const protect = require('../middleware/protect');
const restrictTo = require('../middleware/restrictTo');

const {
    getAllNews,
    getNews,
    createNews,
    updateNews,
    deleteNews
} = require('../controllers/newsController');


router.get('/', getAllNews);
router.get('/:id', getNews);


router.post('/', protect, createNews);
router.put('/:id', protect, updateNews);


router.delete('/:id', protect, restrictTo('admin'), deleteNews);

module.exports = router;