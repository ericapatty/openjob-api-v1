import pool from '../db/pool.js';
import { NotFoundError } from '../exceptions/index.js';
import { generateId } from '../utils/id.js';

const columns = 'id, name, created_at, updated_at';

const categoryService = {
  async addCategory({ name }) {
    const { rows } = await pool.query(
      `INSERT INTO categories (id, name) VALUES ($1, $2) RETURNING ${columns}`,
      [generateId('category'), name],
    );
    return rows[0];
  },

  async getCategories() {
    const { rows } = await pool.query(`SELECT ${columns} FROM categories ORDER BY created_at DESC`);
    return rows;
  },

  async getCategoryById(id) {
    const { rows } = await pool.query(`SELECT ${columns} FROM categories WHERE id = $1`, [id]);
    if (rows.length === 0) {
      throw new NotFoundError('Category tidak ditemukan');
    }
    return rows[0];
  },

  async updateCategory(id, { name }) {
    const { rowCount } = await pool.query(
      'UPDATE categories SET name = $1, updated_at = current_timestamp WHERE id = $2',
      [name, id],
    );
    if (rowCount === 0) {
      throw new NotFoundError('Gagal memperbarui category. Id tidak ditemukan');
    }
  },

  async deleteCategory(id) {
    const { rowCount } = await pool.query('DELETE FROM categories WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Gagal menghapus category. Id tidak ditemukan');
    }
  },

  async verifyCategoryExists(id) {
    const { rowCount } = await pool.query('SELECT 1 FROM categories WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Category tidak ditemukan');
    }
  },
};

export default categoryService;
