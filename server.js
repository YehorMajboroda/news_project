require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Маршрут не знайдено',
        data: null
    });
});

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