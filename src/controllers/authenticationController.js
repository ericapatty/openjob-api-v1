import bcrypt from 'bcryptjs';
import { AuthenticationError } from '../exceptions/index.js';
import authenticationService from '../services/authenticationService.js';
import userService from '../services/userService.js';
import tokenManager from '../utils/tokenManager.js';

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await userService.getUserByEmail(email);
  const isMatch = user ? await bcrypt.compare(password, user.password) : false;

  if (!isMatch) {
    throw new AuthenticationError('Kredensial yang Anda berikan salah');
  }

  const accessToken = tokenManager.generateAccessToken({ id: user.id });
  const refreshToken = tokenManager.generateRefreshToken({ id: user.id });
  await authenticationService.addRefreshToken(refreshToken);

  res.status(200).json({
    status: 'success',
    message: 'Authentication berhasil ditambahkan',
    data: { accessToken, refreshToken },
  });
};

export const refreshAuthentication = async (req, res) => {
  const { refreshToken } = req.body;

  // Pastikan signature valid dan token tercatat di database
  const { id } = tokenManager.verifyRefreshToken(refreshToken);
  await authenticationService.verifyRefreshToken(refreshToken);

  const accessToken = tokenManager.generateAccessToken({ id });

  res.status(200).json({
    status: 'success',
    message: 'Access token berhasil diperbarui',
    data: { accessToken },
  });
};

export const logout = async (req, res) => {
  const { refreshToken } = req.body;

  await authenticationService.verifyRefreshToken(refreshToken);
  await authenticationService.deleteRefreshToken(refreshToken);

  res.status(200).json({
    status: 'success',
    message: 'Refresh token berhasil dihapus',
  });
};
