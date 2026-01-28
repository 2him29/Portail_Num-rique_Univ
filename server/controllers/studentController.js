const db = require('../config/database');

// 1. Consulter mes notes
async function getGrades(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT g.id, g.grade, g.coefficient, g.evaluation_type, g.status, c.name AS course_name, c.code AS course_code
       FROM grades g
       JOIN courses c ON c.id = g.course_id
       WHERE g.student_id = ?
       ORDER BY c.name`,
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getGrades', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// Résumé notes (moyenne, etc.)
async function getGradesSummary(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT c.name AS course_name, g.grade, g.coefficient
       FROM grades g
       JOIN courses c ON c.id = g.course_id
       WHERE g.student_id = ?`,
      [req.user.id]
    );
    let total = 0, coefSum = 0;
    rows.forEach((r) => {
      total += Number(r.grade) * Number(r.coefficient);
      coefSum += Number(r.coefficient);
    });
    const average = coefSum ? (total / coefSum).toFixed(2) : 0;
    res.json({ average: parseFloat(average), count: rows.length, grades: rows });
  } catch (e) {
    console.error('getGradesSummary', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 2. Emploi du temps
async function getSchedule(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT s.id, s.day_of_week, s.start_time, s.end_time, s.room, c.name AS course_name, c.code
       FROM schedules s
       JOIN courses c ON c.id = s.course_id
       WHERE s.course_id IN (SELECT course_id FROM course_enrollments WHERE student_id = ?)
       ORDER BY FIELD(s.day_of_week, 'Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'), s.start_time`,
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getSchedule', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 3. Devoirs (liste + rendre)
async function getAssignments(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT a.id, a.title, a.description, a.assignment_type, a.due_date, a.points, c.name AS course_name,
              sub.status AS submission_status, sub.grade AS submission_grade, sub.submitted_at
       FROM assignments a
       JOIN courses c ON c.id = a.course_id
       JOIN course_enrollments ce ON ce.course_id = a.course_id AND ce.student_id = ?
       LEFT JOIN assignment_submissions sub ON sub.assignment_id = a.id AND sub.student_id = ?
       ORDER BY a.due_date`,
      [req.user.id, req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getAssignments', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function submitAssignment(req, res) {
  try {
    const { id } = req.params;
    const { file_path } = req.body;
    const [a] = await db.query('SELECT id FROM assignments WHERE id = ?', [id]);
    if (!a.length) return res.status(404).json({ error: 'Devoir introuvable.' });
    await db.query(
      `INSERT INTO assignment_submissions (assignment_id, student_id, status, submitted_at, file_path)
       VALUES (?, ?, 'submitted', NOW(), ?)
       ON DUPLICATE KEY UPDATE status = 'submitted', submitted_at = NOW(), file_path = COALESCE(VALUES(file_path), file_path)`,
      [id, req.user.id, file_path || null]
    );
    res.json({ success: true });
  } catch (e) {
    console.error('submitAssignment', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 4. Supports de cours
async function getMaterials(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT m.id, m.title, m.description, m.file_type, m.file_path, m.file_size_mb, m.created_at, c.name AS course_name
       FROM materials m
       JOIN courses c ON c.id = m.course_id
       WHERE m.course_id IN (SELECT course_id FROM course_enrollments WHERE student_id = ?)
       ORDER BY m.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getMaterials', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 5. Demandes administratives
async function getRequests(req, res) {
  try {
    const [rows] = await db.query(
      'SELECT id, request_type, message, status, priority, created_at, processed_at FROM administrative_requests WHERE student_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getRequests', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function createRequest(req, res) {
  try {
    const { request_type, message, priority } = req.body;
    if (!request_type) return res.status(400).json({ error: 'Type de demande requis.' });
    const [r] = await db.query(
      `INSERT INTO administrative_requests (student_id, request_type, message, priority) VALUES (?, ?, ?, ?)`,
      [req.user.id, request_type, message || null, priority || 'normal']
    );
    res.status(201).json({ id: r.insertId, success: true });
  } catch (e) {
    console.error('createRequest', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 6. Annonces
async function getAnnouncements(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT id, title, content, priority, created_at FROM announcements
       WHERE target IN ('all', 'students') OR (target = 'department' AND department_id = (SELECT department_id FROM users WHERE id = ?))
       ORDER BY created_at DESC LIMIT 50`,
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getAnnouncements', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

module.exports = {
  getGrades,
  getGradesSummary,
  getSchedule,
  getAssignments,
  submitAssignment,
  getMaterials,
  getRequests,
  createRequest,
  getAnnouncements,
};
