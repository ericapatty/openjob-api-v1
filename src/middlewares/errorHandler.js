import { ClientError } from '../exceptions/index.js';

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    status: 'failed',
    message: 'Route tidak ditemukan',
  });
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'failed',
      message: err.message,
    });
  }

  // Body JSON yang tidak valid / terlalu besar (error dari body parser Express)
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') {
    return res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.type === 'entity.parse.failed' ? 'Body request bukan JSON yang valid' : 'Body request terlalu besar',
    });
  }

  console.error(err);

  return res.status(500).json({
    status: 'error',
    message: 'Maaf, terjadi kegagalan pada server kami.',
  });
};
