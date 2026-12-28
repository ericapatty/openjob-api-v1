import pool from '../db/pool.js';
import { NotFoundError } from '../exceptions/index.js';
import { generateId } from '../utils/id.js';
import { buildUpdateQuery } from '../utils/queryBuilder.js';

const columns = 'id, name, location, description, created_at, updated_at';

const companyService = {
  async addCompany({ name, location, description }) {
    const { rows } = await pool.query(
      `INSERT INTO companies (id, name, location, description)
       VALUES ($1, $2, $3, $4) RETURNING ${columns}`,
      [generateId('company'), name, location, description ?? null],
    );
    return rows[0];
  },

  async getCompanies() {
    const { rows } = await pool.query(`SELECT ${columns} FROM companies ORDER BY created_at DESC`);
    return rows;
  },

  async getCompanyById(id) {
    const { rows } = await pool.query(`SELECT ${columns} FROM companies WHERE id = $1`, [id]);
    if (rows.length === 0) {
      throw new NotFoundError('Company tidak ditemukan');
    }
    return rows[0];
  },

  async updateCompany(id, payload) {
    const query = buildUpdateQuery('companies', id, payload, ['name', 'location', 'description']);
    const { rowCount } = await pool.query(query);
    if (rowCount === 0) {
      throw new NotFoundError('Gagal memperbarui company. Id tidak ditemukan');
    }
  },

  async deleteCompany(id) {
    const { rowCount } = await pool.query('DELETE FROM companies WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Gagal menghapus company. Id tidak ditemukan');
    }
  },

  async verifyCompanyExists(id) {
    const { rowCount } = await pool.query('SELECT 1 FROM companies WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Company tidak ditemukan');
    }
  },
};

export default companyService;
