const Joi = require('joi');

exports.createNewsSchema = Joi.object({
  headline: Joi.string().min(5).max(200).required()
    .messages({
      'string.empty': 'Заголовок не може бути порожнім',
      'string.min': 'Заголовок має містити мінімум 5 символів',
      'string.max': 'Заголовок не може бути більше 200 символів',
      'any.required': 'Заголовок обов\'язковий'
    }),
  body: Joi.string().min(10).required()
    .messages({
      'string.empty': 'Текст новини не може бути порожнім',
      'string.min': 'Текст новини має містити мінімум 10 символів',
      'any.required': 'Текст новини обов\'язковий'
    }),
  category: Joi.string().required()
    .messages({
      'string.empty': 'Категорія не може бути порожньою',
      'any.required': 'Категорія обов\'язкова'
    }),
  source: Joi.string().required()
    .messages({
      'string.empty': 'Джерело не може бути порожнім',
      'any.required': 'Джерело обов\'язкове'
    })
});

exports.updateNewsSchema = Joi.object({
  headline: Joi.string().min(5).max(200),
  body: Joi.string().min(10),
  category: Joi.string(),
  source: Joi.string()
});
