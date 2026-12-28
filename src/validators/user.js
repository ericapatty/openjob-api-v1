import Joi from 'joi';

export const addUserSchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  email: Joi.string().trim().email({ tlds: { allow: false } }).max(255).required(),
  password: Joi.string().min(6).max(100).required(),
  role: Joi.string().valid('user', 'company', 'admin').default('user'),
});
