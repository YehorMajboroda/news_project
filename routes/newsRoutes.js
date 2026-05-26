const express = require('express');
const router = express.Router();

const protect = require('../middleware/protect');
const restrictTo = require('../middleware/restrictTo');
const validate = require('../middleware/validate');
const { createNewsSchema, updateNewsSchema } = require('../validators/newsValidators');
const commentRouter = require('./commentRoutes');


const {
    getAllNews,
    getNews,
    createNews,
    updateNews,
    deleteNews
} = require('../controllers/newsController');


router.get('/', getAllNews);
router.get('/:id', getNews);


router.post('/', protect, validate(createNewsSchema), createNews);
router.put('/:id', protect, validate(updateNewsSchema), updateNews);


router.delete('/:id', protect, restrictTo('admin'), deleteNews);

router.use('/:newsId/comments', commentRouter);

module.exports = router;