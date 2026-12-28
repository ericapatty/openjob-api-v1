import '../config/index.js';
import pg from 'pg';

// Kredensial dibaca otomatis dari environment variable:
// PGUSER, PGPASSWORD, PGDATABASE, PGHOST, dan PGPORT.
const pool = new pg.Pool();

export default pool;
