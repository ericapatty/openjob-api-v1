import Joi from 'joi';

const jobFields = {
  company_id: Joi.string().trim(),
  category_id: Joi.string().trim(),
  title: Joi.string().trim().max(200),
  description: Joi.string().allow('', null),
  job_type: Joi.string().trim().max(30).allow(null),
  experience_level: Joi.string().trim().max(30).allow(null),
  location_type: Joi.string().trim().max(30).allow(null),
  location_city: Joi.string().trim().max(100).allow('', null),
  salary_min: Joi.number().integer().min(0).allow(null),
  salary_max: Joi.number()
    .integer()
    .min(0)
    .allow(null)
    .when('salary_min', { is: Joi.number().exist(), then: Joi.number().min(Joi.ref('salary_min')) }),
  is_salary_visible: Joi.boolean(),
  status: Joi.string().trim().max(20),
};

export const addJobSchema = Joi.object({
  ...jobFields,
  company_id: jobFields.company_id.required(),
  category_id: jobFields.category_id.required(),
  title: jobFields.title.required(),
});

export const updateJobSchema = Joi.object(jobFields).min(1);

// Query parameter pencarian pada GET /jobs
export const searchJobsQuerySchema = Joi.object({
  title: Joi.string().allow(''),
  'company-name': Joi.string().allow(''),
}).unknown(true);
