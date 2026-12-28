import pool from '../db/pool.js';
import { NotFoundError } from '../exceptions/index.js';
import { generateId } from '../utils/id.js';
import { buildUpdateQuery, escapeLike } from '../utils/queryBuilder.js';
import companyService from './companyService.js';
import categoryService from './categoryService.js';

const baseSelect = `
  SELECT j.id, j.company_id, c.name AS company_name,
         j.category_id, cat.name AS category_name,
         j.title, j.description, j.job_type, j.experience_level,
         j.location_type, j.location_city, j.salary_min, j.salary_max,
         j.is_salary_visible, j.status, j.created_at, j.updated_at
  FROM jobs j
  JOIN companies c ON c.id = j.company_id
  JOIN categories cat ON cat.id = j.category_id`;

const updatableColumns = [
  'company_id',
  'category_id',
  'title',
  'description',
  'job_type',
  'experience_level',
  'location_type',
  'location_city',
  'salary_min',
  'salary_max',
  'is_salary_visible',
  'status',
];

const jobService = {
  async addJob(payload) {
    await companyService.verifyCompanyExists(payload.company_id);
    await categoryService.verifyCategoryExists(payload.category_id);

    const { rows } = await pool.query(
      `INSERT INTO jobs (id, company_id, category_id, title, description, job_type,
                         experience_level, location_type, location_city,
                         salary_min, salary_max, is_salary_visible, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING id`,
      [
        generateId('job'),
        payload.company_id,
        payload.category_id,
        payload.title,
        payload.description ?? null,
        payload.job_type ?? null,
        payload.experience_level ?? null,
        payload.location_type ?? null,
        payload.location_city ?? null,
        payload.salary_min ?? null,
        payload.salary_max ?? null,
        payload.is_salary_visible ?? false,
        payload.status ?? 'open',
      ],
    );
    return rows[0];
  },

  // Mendukung pencarian: ?title=... dan ?company-name=...
  async getJobs({ title, companyName } = {}) {
    const conditions = [];
    const values = [];

    if (title) {
      values.push(`%${escapeLike(title)}%`);
      conditions.push(`j.title ILIKE $${values.length}`);
    }
    if (companyName) {
      values.push(`%${escapeLike(companyName)}%`);
      conditions.push(`c.name ILIKE $${values.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(`${baseSelect} ${where} ORDER BY j.created_at DESC`, values);
    return rows;
  },

  async getJobsByCompanyId(companyId) {
    const { rows } = await pool.query(
      `${baseSelect} WHERE j.company_id = $1 ORDER BY j.created_at DESC`,
      [companyId],
    );
    return rows;
  },

  async getJobsByCategoryId(categoryId) {
    const { rows } = await pool.query(
      `${baseSelect} WHERE j.category_id = $1 ORDER BY j.created_at DESC`,
      [categoryId],
    );
    return rows;
  },

  async getJobById(id) {
    const { rows } = await pool.query(`${baseSelect} WHERE j.id = $1`, [id]);
    if (rows.length === 0) {
      throw new NotFoundError('Job tidak ditemukan');
    }
    return rows[0];
  },

  async updateJob(id, payload) {
    if (payload.company_id) await companyService.verifyCompanyExists(payload.company_id);
    if (payload.category_id) await categoryService.verifyCategoryExists(payload.category_id);

    const query = buildUpdateQuery('jobs', id, payload, updatableColumns);
    const { rowCount } = await pool.query(query);
    if (rowCount === 0) {
      throw new NotFoundError('Gagal memperbarui job. Id tidak ditemukan');
    }
  },

  async deleteJob(id) {
    const { rowCount } = await pool.query('DELETE FROM jobs WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Gagal menghapus job. Id tidak ditemukan');
    }
  },

  async verifyJobExists(id) {
    const { rowCount } = await pool.query('SELECT 1 FROM jobs WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Job tidak ditemukan');
    }
  },
};

export default jobService;
