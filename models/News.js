const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    headline: {
        type: String,
        required: [true, 'Заголовок є обов\'язковим'],
        trim: true
    },
    body: {
        type: String,
        required: [true, 'Текст новини є обов\'язковим']
    },
    category: {
        type: String,
        required: [true, 'Категорія є обов\'язковою'],
        trim: true
    },
    source: {
        type: String,
        required: [true, 'Джерело є обов\'язковим'],
        trim: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    publishedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('News', newsSchema);