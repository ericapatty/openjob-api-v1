import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import { AuthenticationError, InvariantError } from '../exceptions/index.js';

const tokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, config.jwt.accessTokenKey, { expiresIn: config.jwt.accessTokenAge }),

  // jwtid (jti) membuat setiap refresh token unik, meskipun user yang sama login
  // berkali-kali dalam detik yang sama.
  generateRefreshToken: (payload) =>
    jwt.sign(payload, config.jwt.refreshTokenKey, { jwtid: randomUUID() }),

  verifyAccessToken: (token) => {
    try {
      return jwt.verify(token, config.jwt.accessTokenKey);
    } catch {
      throw new AuthenticationError('Access token tidak valid');
    }
  },

  verifyRefreshToken: (token) => {
    try {
      return jwt.verify(token, config.jwt.refreshTokenKey);
    } catch {
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

export default tokenManager;
