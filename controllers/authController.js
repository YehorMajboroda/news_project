const jwt = require('jsonwebtoken');
const catchAsync = require('../utils/catchAsync');
const authService = require('../services/authService');

//  JWT
const generateToken = (id, role) => {
    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
};

// cookie налаштування
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // true тільки на HTTPS (production)
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
};

// REGISTER
exports.register = catchAsync(async (req, res, next) => {

    const user = await authService.registerUser(req.body);

    const token = generateToken(user._id, user.role);

    //  cookie замість localStorage
    res.cookie('token', token, cookieOptions);

    res.status(201).json({
        success: true,
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});

// LOGIN
exports.login = catchAsync(async (req, res, next) => {

    const user = await authService.loginUser(req.body);

    const token = generateToken(user._id, user.role);

    //  cookie
    res.cookie('token', token, cookieOptions);

    res.status(200).json({
        success: true,
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});

// LOGOUT
exports.logout = catchAsync(async (req, res, next) => {

    res.cookie('token', '', {
        ...cookieOptions,
        maxAge: 0
    });

    res.status(200).json({
        success: true,
        message: 'Вихід виконано'
    });
});

// ME
exports.getMe = catchAsync(async (req, res, next) => {

    res.status(200).json({
        success: true,
        data: req.user
    });
});