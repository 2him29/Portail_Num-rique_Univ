const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });

let pool = null;

async function initPool() {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'portail_universitaire',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
  });
  const conn = await pool.getConnection();
  await conn.ping();
  conn.release();
  return pool;
}

function getPool() {
  return pool;
}

function query(sql, params = []) {
  if (!pool) throw new Error('Database pool not initialized. Call initPool() first.');
  return pool.execute(sql, params);
}

module.exports = { initPool, getPool, query };
