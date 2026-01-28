/**
 * Seed users with hashed password.
 * Run from project root: cd server && npm run seed
 * Or: node server/scripts/seed-users.js (from root, with server/node_modules available).
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

const hash = (p) => bcrypt.hashSync(p, 10);

async function run() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'portail_universitaire',
  });
  const p = hash('password123');
  await pool.query(
    `INSERT INTO users (external_id, email, password_hash, full_name, role, department_id) VALUES
     ('STU001', 'marie.dupont@univ.fr', ?, 'Marie Dupont', 'student', 1),
     ('TCH001', 'j.martin@univ.fr', ?, 'Prof. Jean Martin', 'teacher', 1),
     ('ADM001', 'sophie.laurent@univ.fr', ?, 'Sophie Laurent', 'admin', 1)
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
    [p, p, p]
  );
  console.log('Seed users OK. Login: marie.dupont@univ.fr / j.martin@univ.fr / sophie.laurent@univ.fr with password "password123"');
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
