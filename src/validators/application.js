import Joi from 'joi';

const statuses = ['pending', 'reviewed', 'accepted', 'rejected', 'withdrawn'];

export const addApplicationSchema = Joi.object({
  user_id: Joi.string().trim(),
  job_id: Joi.string().trim().required(),
  status: Joi.string().valid(...statuses).default('pending'),
});

export const updateApplicationSchema = Joi.object({
  status: Joi.string().valid(...statuses).required(),
});
