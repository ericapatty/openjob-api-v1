import { AuthenticationError } from '../exceptions/index.js';
import tokenManager from '../utils/tokenManager.js';

const authenticate = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    throw new AuthenticationError('Missing authentication');
  }

  const token = header.slice('Bearer '.length).trim();
  const { id } = tokenManager.verifyAccessToken(token);

  req.auth = { id };
  next();
};

export default authenticate;
