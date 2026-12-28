import Joi from 'joi';

export const addCompanySchema = Joi.object({
  name: Joi.string().trim().max(150).required(),
  location: Joi.string().trim().max(150).required(),
  description: Joi.string().allow('', null),
});

export const updateCompanySchema = Joi.object({
  name: Joi.string().trim().max(150),
  location: Joi.string().trim().max(150),
  description: Joi.string().allow('', null),
}).min(1);
