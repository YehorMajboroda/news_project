require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const newsRoutes = require('./routes/newsRoutes');

const AppError = require('./utils/AppError');

const app = express();

app.use(express.json());
app.use(express.static('public'));
// ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);

// 404 middleware
app.use((req, res, next) => {
    next(new AppError('Маршрут не знайдено', 404));
});

// CENTRAL ERROR HANDLER
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Внутрішня помилка сервера'
    });
});

// DB + SERVER
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB успішно підключено');

        app.listen(process.env.PORT || 3000, () => {
            console.log(`Сервер запущено на порту ${process.env.PORT || 3000}`);
        });
    })
    .catch((err) => {
        console.log('Помилка підключення до бази даних:', err.message);
    });