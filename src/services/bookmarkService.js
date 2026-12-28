import pool from '../db/pool.js';
import { InvariantError, NotFoundError } from '../exceptions/index.js';
import { generateId } from '../utils/id.js';
import jobService from './jobService.js';

const baseSelect = `
  SELECT b.id, b.user_id, b.job_id, b.created_at,
         j.title AS job_title, c.name AS company_name
  FROM bookmarks b
  JOIN jobs j ON j.id = b.job_id
  JOIN companies c ON c.id = j.company_id`;

const bookmarkService = {
  async addBookmark(userId, jobId) {
    await jobService.verifyJobExists(jobId);

    try {
      const { rows } = await pool.query(
        `INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3)
         RETURNING id, user_id, job_id, created_at`,
        [generateId('bookmark'), userId, jobId],
      );
      return rows[0];
    } catch (error) {
      if (error.code === '23505') {
        throw new InvariantError('Job sudah ada di bookmark');
      }
      throw error;
    }
  },

  async getBookmarksByUserId(userId) {
    const { rows } = await pool.query(
      `${baseSelect} WHERE b.user_id = $1 ORDER BY b.created_at DESC`,
      [userId],
    );
    return rows;
  },

  async getBookmarkById(id, userId, jobId) {
    const { rows } = await pool.query(
      `${baseSelect} WHERE b.id = $1 AND b.user_id = $2 AND b.job_id = $3`,
      [id, userId, jobId],
    );
    if (rows.length === 0) {
      throw new NotFoundError('Bookmark tidak ditemukan');
    }
    return rows[0];
  },

  async deleteBookmark(userId, jobId) {
    const { rowCount } = await pool.query(
      'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2',
      [userId, jobId],
    );
    if (rowCount === 0) {
      throw new NotFoundError('Gagal menghapus bookmark. Bookmark tidak ditemukan');
    }
  },
};

export default bookmarkService;
