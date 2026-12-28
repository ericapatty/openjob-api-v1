import { InvariantError } from '../exceptions/index.js';

// Middleware validasi data menggunakan Joi.
// source: 'body' (default) atau 'query'.
const validate =
  (schema, source = 'body') =>
  (req, res, next) => {
    const { error, value } = schema.validate(req[source] ?? {}, { abortEarly: true });

    if (error) {
      throw new InvariantError(error.details[0].message);
    }

    if (source === 'body') {
      req.body = value;
    } else {
      // req.query bersifat read-only di Express 5, jadi hasil validasi disimpan di res.locals.
      res.locals[source] = value;
    }

    next();
  };

export default validate;
