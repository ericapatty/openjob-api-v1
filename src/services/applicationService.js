import pool from '../db/pool.js';
import { NotFoundError } from '../exceptions/index.js';
import { generateId } from '../utils/id.js';
import userService from './userService.js';
import jobService from './jobService.js';

const baseSelect = `
  SELECT a.id, a.user_id, a.job_id, a.status, a.created_at, a.updated_at,
         j.title AS job_title, c.name AS company_name
  FROM applications a
  JOIN jobs j ON j.id = a.job_id
  JOIN companies c ON c.id = j.company_id`;

const applicationService = {
  async addApplication({ user_id: userId, job_id: jobId, status }) {
    await userService.verifyUserExists(userId);
    await jobService.verifyJobExists(jobId);

    const { rows } = await pool.query(
      `INSERT INTO applications (id, user_id, job_id, status)
       VALUES ($1, $2, $3, $4) RETURNING id, user_id, job_id, status, created_at`,
      [generateId('application'), userId, jobId, status],
    );
    return rows[0];
  },

  async getApplications() {
    const { rows } = await pool.query(`${baseSelect} ORDER BY a.created_at DESC`);
    return rows;
  },

  async getApplicationById(id) {
    const { rows } = await pool.query(`${baseSelect} WHERE a.id = $1`, [id]);
    if (rows.length === 0) {
      throw new NotFoundError('Application tidak ditemukan');
    }
    return rows[0];
  },

  async getApplicationsByUserId(userId) {
    const { rows } = await pool.query(
      `${baseSelect} WHERE a.user_id = $1 ORDER BY a.created_at DESC`,
      [userId],
    );
    return rows;
  },

  async getApplicationsByJobId(jobId) {
    const { rows } = await pool.query(
      `${baseSelect} WHERE a.job_id = $1 ORDER BY a.created_at DESC`,
      [jobId],
    );
    return rows;
  },

  async updateApplicationStatus(id, { status }) {
    const { rowCount } = await pool.query(
      'UPDATE applications SET status = $1, updated_at = current_timestamp WHERE id = $2',
      [status, id],
    );
    if (rowCount === 0) {
      throw new NotFoundError('Gagal memperbarui application. Id tidak ditemukan');
    }
  },

  async deleteApplication(id) {
    const { rowCount } = await pool.query('DELETE FROM applications WHERE id = $1', [id]);
    if (rowCount === 0) {
      throw new NotFoundError('Gagal menghapus application. Id tidak ditemukan');
    }
  },
};

export default applicationService;
