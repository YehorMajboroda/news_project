const Joi = require('joi');

exports.registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required()
    .messages({
      'string.empty': 'Ім\'я не може бути порожнім',
      'string.min': 'Ім\'я має містити мінімум 2 символи',
      'any.required': 'Ім\'я обов\'язкове'
    }),
  email: Joi.string().email().required()
    .messages({
      'string.empty': 'Email не може бути порожнім',
      'string.email': 'Введіть коректний email',
      'any.required': 'Email обов\'язковий'
    }),
  password: Joi.string().min(6).required()
    .messages({
      'string.empty': 'Пароль не може бути порожнім',
      'string.min': 'Пароль має містити мінімум 6 символів',
      'any.required': 'Пароль обов\'язковий'
    }),
  confirmPassword: Joi.string().valid(Joi.ref('password')).required()
    .messages({ 'any.only': 'Паролі не збігаються' })
});

exports.loginSchema = Joi.object({
  email: Joi.string().email().required()
    .messages({ 
      'string.empty': 'Email не може бути порожнім',
      'string.email': 'Введіть коректний email',
      'any.required': 'Email обов\'язковий'
    }),
  password: Joi.string().required()
    .messages({ 
      'string.empty': 'Пароль не може бути порожнім',
      'any.required': 'Пароль обов\'язковий' 
    })
});
