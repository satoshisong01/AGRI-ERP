import { Pool } from 'pg';

if (!process.env.DB_PASS) console.warn('⚠️ 경고: DB 비밀번호 없음');

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || '5432'),
  ssl: { rejectUnauthorized: false },
});

export default pool;
