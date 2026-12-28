import Joi from 'joi';

export const categorySchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
});
