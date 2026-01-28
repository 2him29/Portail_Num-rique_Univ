const bcrypt = require('bcryptjs');
const db = require('../config/database');

// 1. Gestion utilisateurs
async function getUsers(req, res) {
  try {
    const { role, department_id, q } = req.query;
    let sql = `SELECT u.id, u.external_id, u.email, u.full_name, u.role, u.is_active, u.created_at, d.name AS department_name
               FROM users u LEFT JOIN departments d ON d.id = u.department_id WHERE 1=1`;
    const params = [];
    if (role) { sql += ' AND u.role = ?'; params.push(role); }
    if (department_id) { sql += ' AND u.department_id = ?'; params.push(department_id); }
    if (q) { sql += ' AND (u.full_name LIKE ? OR u.email LIKE ? OR u.external_id LIKE ?)'; const like = `%${q}%`; params.push(like, like, like); }
    sql += ' ORDER BY u.created_at DESC LIMIT 100';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (e) {
    console.error('getUsers', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function createUser(req, res) {
  try {
    const { external_id, email, password, full_name, role, department_id } = req.body;
    if (!external_id || !email || !password || !full_name || !role) {
      return res.status(400).json({ error: 'external_id, email, password, full_name, role requis.' });
    }
    const hash = await bcrypt.hash(password, 10);
    const [r] = await db.query(
      `INSERT INTO users (external_id, email, password_hash, full_name, role, department_id) VALUES (?, ?, ?, ?, ?, ?)`,
      [external_id, email, hash, full_name, role, department_id || null]
    );
    res.status(201).json({ id: r.insertId, success: true });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email ou external_id déjà utilisé.' });
    console.error('createUser', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const { full_name, email, is_active, department_id } = req.body;
    const updates = [];
    const params = [];
    if (full_name != null) { updates.push('full_name = ?'); params.push(full_name); }
    if (email != null) { updates.push('email = ?'); params.push(email); }
    if (is_active != null) { updates.push('is_active = ?'); params.push(is_active); }
    if (department_id != null) { updates.push('department_id = ?'); params.push(department_id); }
    if (!updates.length) return res.status(400).json({ error: 'Rien à modifier.' });
    params.push(id);
    await db.query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, params);
    res.json({ success: true });
  } catch (e) {
    console.error('updateUser', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 2. Gestion cours
async function getCourses(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT c.id, c.code, c.name, c.coefficient, c.semester, c.class_name, c.is_active,
              (SELECT COUNT(*) FROM course_enrollments ce WHERE ce.course_id = c.id) AS students_count,
              (SELECT GROUP_CONCAT(u.full_name) FROM course_teachers ct JOIN users u ON u.id = ct.teacher_id WHERE ct.course_id = c.id) AS teachers
       FROM courses c ORDER BY c.name`
    );
    res.json(rows);
  } catch (e) {
    console.error('getCourses', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function createCourse(req, res) {
  try {
    const { code, name, coefficient, semester, class_name, teacher_id } = req.body;
    if (!code || !name || !semester) return res.status(400).json({ error: 'code, name, semester requis.' });
    const [r] = await db.query(
      `INSERT INTO courses (code, name, coefficient, semester, class_name) VALUES (?, ?, ?, ?, ?)`,
      [code, name, coefficient || 1, semester, class_name || null]
    );
    const cid = r.insertId;
    if (teacher_id) {
      await db.query('INSERT INTO course_teachers (course_id, teacher_id) VALUES (?, ?)', [cid, teacher_id]);
    }
    res.status(201).json({ id: cid, success: true });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Code cours déjà utilisé.' });
    console.error('createCourse', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function updateCourse(req, res) {
  try {
    const { id } = req.params;
    const { code, name, coefficient, semester, class_name, is_active } = req.body;
    const updates = [];
    const params = [];
    if (code != null) { updates.push('code = ?'); params.push(code); }
    if (name != null) { updates.push('name = ?'); params.push(name); }
    if (coefficient != null) { updates.push('coefficient = ?'); params.push(coefficient); }
    if (semester != null) { updates.push('semester = ?'); params.push(semester); }
    if (class_name != null) { updates.push('class_name = ?'); params.push(class_name); }
    if (is_active != null) { updates.push('is_active = ?'); params.push(is_active); }
    if (!updates.length) return res.status(400).json({ error: 'Rien à modifier.' });
    params.push(id);
    await db.query(`UPDATE courses SET ${updates.join(', ')} WHERE id = ?`, params);
    res.json({ success: true });
  } catch (e) {
    console.error('updateCourse', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 3. Demandes administratives
async function getRequests(req, res) {
  try {
    const { status, priority } = req.query;
    let sql = `SELECT r.id, r.student_id, r.request_type, r.message, r.status, r.priority, r.created_at, r.processed_at, u.full_name AS student_name, u.external_id
               FROM administrative_requests r JOIN users u ON u.id = r.student_id WHERE 1=1`;
    const params = [];
    if (status) { sql += ' AND r.status = ?'; params.push(status); }
    if (priority) { sql += ' AND r.priority = ?'; params.push(priority); }
    sql += ' ORDER BY r.created_at DESC LIMIT 100';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (e) {
    console.error('getRequests', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function updateRequest(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'status requis.' });
    await db.query(
      'UPDATE administrative_requests SET status = ?, processed_by = ?, processed_at = NOW() WHERE id = ?',
      [status, req.user.id, id]
    );
    res.json({ success: true });
  } catch (e) {
    console.error('updateRequest', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 4. Absences
async function getAbsences(req, res) {
  try {
    const { department_id, from_date, to_date } = req.query;
    let sql = `SELECT a.id, a.student_id, a.course_id, a.session_date, a.is_present, a.is_justified, u.full_name AS student_name, u.external_id, c.name AS course_name
               FROM attendances a
               JOIN users u ON u.id = a.student_id
               JOIN courses c ON c.id = a.course_id
               WHERE a.is_present = 0`;
    const params = [];
    if (department_id) { sql += ' AND u.department_id = ?'; params.push(department_id); }
    if (from_date) { sql += ' AND a.session_date >= ?'; params.push(from_date); }
    if (to_date) { sql += ' AND a.session_date <= ?'; params.push(to_date); }
    sql += ' ORDER BY a.session_date DESC LIMIT 200';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (e) {
    console.error('getAbsences', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function updateAbsence(req, res) {
  try {
    const { id } = req.params;
    const { is_justified } = req.body;
    await db.query('UPDATE attendances SET is_justified = ? WHERE id = ?', [is_justified ? 1 : 0, id]);
    res.json({ success: true });
  } catch (e) {
    console.error('updateAbsence', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 5. Annonces
async function getAnnouncements(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT a.id, a.title, a.content, a.priority, a.target, a.created_at, u.full_name AS created_by_name
       FROM announcements a JOIN users u ON u.id = a.created_by ORDER BY a.created_at DESC LIMIT 100`
    );
    res.json(rows);
  } catch (e) {
    console.error('getAnnouncements', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function createAnnouncement(req, res) {
  try {
    const { title, content, priority, target, department_id } = req.body;
    if (!title || !content) return res.status(400).json({ error: 'title et content requis.' });
    const [r] = await db.query(
      `INSERT INTO announcements (title, content, priority, target, department_id, created_by) VALUES (?, ?, ?, ?, ?, ?)`,
      [title, content, priority || 'medium', target || 'all', department_id || null, req.user.id]
    );
    res.status(201).json({ id: r.insertId, success: true });
  } catch (e) {
    console.error('createAnnouncement', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function updateAnnouncement(req, res) {
  try {
    const { id } = req.params;
    const { title, content, priority, target } = req.body;
    const updates = [];
    const params = [];
    if (title != null) { updates.push('title = ?'); params.push(title); }
    if (content != null) { updates.push('content = ?'); params.push(content); }
    if (priority != null) { updates.push('priority = ?'); params.push(priority); }
    if (target != null) { updates.push('target = ?'); params.push(target); }
    if (!updates.length) return res.status(400).json({ error: 'Rien à modifier.' });
    params.push(id);
    await db.query(`UPDATE announcements SET ${updates.join(', ')} WHERE id = ?`, params);
    res.json({ success: true });
  } catch (e) {
    console.error('updateAnnouncement', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function deleteAnnouncement(req, res) {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM announcements WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (e) {
    console.error('deleteAnnouncement', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 6. Stats tableau de bord
async function getStats(req, res) {
  try {
    const [students] = await db.query('SELECT COUNT(*) AS n FROM users WHERE role = ?', ['student']);
    const [teachers] = await db.query('SELECT COUNT(*) AS n FROM users WHERE role = ?', ['teacher']);
    const [pending] = await db.query("SELECT COUNT(*) AS n FROM administrative_requests WHERE status IN ('pending','in_progress')");
    const [urgent] = await db.query("SELECT COUNT(*) AS n FROM administrative_requests WHERE priority = 'urgent' AND status IN ('pending','in_progress')");
    res.json({
      total_students: students[0].n,
      total_teachers: teachers[0].n,
      pending_requests: pending[0].n,
      urgent_requests: urgent[0].n,
    });
  } catch (e) {
    console.error('getStats', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function getDepartments(req, res) {
  try {
    const [rows] = await db.query('SELECT id, name FROM departments ORDER BY name');
    res.json(rows);
  } catch (e) {
    console.error('getDepartments', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

module.exports = {
  getUsers,
  createUser,
  updateUser,
  getCourses,
  createCourse,
  updateCourse,
  getRequests,
  updateRequest,
  getAbsences,
  updateAbsence,
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getStats,
  getDepartments,
};
