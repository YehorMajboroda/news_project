const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.register = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        // Перевірка заповнення всіх полів
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Усі поля є обов\'язковими',
                data: null
            });
        }

        // Перевірка збігу паролів
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Паролі не збігаються',
                data: null
            });
        }

        // Перевірка існування користувача
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Користувач з таким email вже існує',
                data: null
            });
        }

        // Хешування пароля
        const hashedPassword = await bcrypt.hash(password, 10);

        // Створення нового користувача
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Відповідь без пароля
        res.status(201).json({
            success: true,
            message: 'Реєстрація успішна',
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            }
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
            data: null
        });
    }
};