import pool from '../db/pool.js';
import { InvariantError } from '../exceptions/index.js';

const authenticationService = {
  async addRefreshToken(token) {
    await pool.query('INSERT INTO authentications (token) VALUES ($1) ON CONFLICT DO NOTHING', [token]);
  },

  async verifyRefreshToken(token) {
    const { rowCount } = await pool.query('SELECT 1 FROM authentications WHERE token = $1', [token]);
    if (rowCount === 0) {
      throw new InvariantError('Refresh token tidak valid');
    }
  },

  async deleteRefreshToken(token) {
    await pool.query('DELETE FROM authentications WHERE token = $1', [token]);
  },
};

export default authenticationService;
