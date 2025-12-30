// middlewares/validateUser.js
const Joi = require("joi");

// схема валидации пользователя
const userSchema = Joi.object({
  username: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  password: Joi.string().min(6).max(50).required(),
}).or("username", "email");

module.exports = function validateUser(req, res, next) {
  const { error } = userSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      code: 400,
      message: error.details[0].message,
    });
  }

  next();
};
