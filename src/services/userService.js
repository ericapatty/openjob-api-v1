import bcrypt from 'bcryptjs';
import pool from '../db/pool.js';
import { InvariantError, NotFoundError } from '../exceptions/index.js';
import { generateId } from '../utils/id.js';

const userService = {
  async addUser({ name, email, password, role }) {
    const existing = await pool.query('SELECT 1 FROM users WHERE email = $1', [email]);
    if (existing.rowCount > 0) {
      throw new InvariantError('Gagal menambahkan user. Email sudah digunakan.');
    }

    const id = generateId('user');
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const { rows } = await pool.query(
        `INSERT INTO users (id, name, email, password, role)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, name, email, role, created_at`,
        [id, name, email, hashedPassword, role],
      );
      return rows[0];
    } catch (error) {
      // 23505 = unique_violation (misalnya dua request dengan email sama bersamaan)
      if (error.code === '23505') {
        throw new InvariantError('Gagal menambahkan user. Email sudah digunakan.');
      }
      throw error;
    }
  },

  async getUserById(id) {
    const { rows } = await pool.query(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1',
      [id],
    );
    if (rows.length === 0) {
      throw new NotFoundError('User tidak ditemukan');
    }
    return rows[0];
  },

  async getUserByEmail(email) {
    const { rows } = await pool.query('SELECT id, password FROM users WHERE email = $1', [email]);
    return rows[0];
  },

  async verifyUserExists(id) {
    const { rowCount } = await pool.query('SELECT 1 FROM users WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('User tidak ditemukan');
    }
  },
};

export default userService;
