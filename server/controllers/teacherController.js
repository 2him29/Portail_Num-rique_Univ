const db = require('../config/database');

// 1. Créer un devoir
async function createAssignment(req, res) {
  try {
    const { course_id, title, description, assignment_type, due_date, points } = req.body;
    if (!course_id || !title || !due_date) {
      return res.status(400).json({ error: 'Cours, titre et date limite requis.' });
    }
    const [r] = await db.query(
      `INSERT INTO assignments (course_id, title, description, assignment_type, due_date, points, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [course_id, title, description || null, assignment_type || 'tp', due_date, points || 20, req.user.id]
    );
    res.status(201).json({ id: r.insertId, success: true });
  } catch (e) {
    console.error('createAssignment', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 2. Saisir notes
async function getCourseStudents(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      `SELECT u.id, u.external_id, u.full_name
       FROM users u
       JOIN course_enrollments ce ON ce.student_id = u.id
       JOIN course_teachers ct ON ct.course_id = ce.course_id AND ct.teacher_id = ?
       WHERE ce.course_id = ?`,
      [req.user.id, id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getCourseStudents', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function saveGrades(req, res) {
  try {
    const { course_id, evaluation_type, grades } = req.body;
    if (!course_id || !Array.isArray(grades)) return res.status(400).json({ error: 'course_id et grades requis.' });
    const ev = evaluation_type || 'other';
    for (const { student_id, grade, coefficient } of grades) {
      if (student_id == null || grade == null) continue;
      await db.query(
        `INSERT INTO grades (student_id, course_id, evaluation_type, grade, coefficient) VALUES (?, ?, ?, ?, ?)`,
        [student_id, course_id, ev, grade, coefficient || 1]
      );
    }
    res.json({ success: true });
  } catch (e) {
    console.error('saveGrades', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 3. Émargement
async function saveAttendance(req, res) {
  try {
    const { course_id, session_date, attendances } = req.body;
    if (!course_id || !session_date || !Array.isArray(attendances)) {
      return res.status(400).json({ error: 'course_id, session_date et attendances requis.' });
    }
    for (const { student_id, is_present } of attendances) {
      await db.query(
        `INSERT INTO attendances (student_id, course_id, session_date, is_present) VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE is_present = VALUES(is_present)`,
        [student_id, course_id, session_date, is_present ? 1 : 0]
      );
    }
    res.json({ success: true });
  } catch (e) {
    console.error('saveAttendance', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function getAttendance(req, res) {
  try {
    const { course_id, date } = req.query;
    if (!course_id || !date) return res.status(400).json({ error: 'course_id et date requis.' });
    const [rows] = await db.query(
      `SELECT a.student_id, u.full_name, a.is_present, a.is_justified
       FROM attendances a
       JOIN users u ON u.id = a.student_id
       WHERE a.course_id = ? AND a.session_date = ?`,
      [course_id, date]
    );
    res.json(rows);
  } catch (e) {
    console.error('getAttendance', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 4. Déposer support
async function createMaterial(req, res) {
  try {
    const { course_id, title, description, file_type, file_path, file_size_mb } = req.body;
    if (!course_id || !title || !file_path) {
      return res.status(400).json({ error: 'Cours, titre et fichier requis.' });
    }
    const [r] = await db.query(
      `INSERT INTO materials (course_id, title, description, file_type, file_path, file_size_mb, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [course_id, title, description || null, file_type || null, file_path, file_size_mb || null, req.user.id]
    );
    res.status(201).json({ id: r.insertId, success: true });
  } catch (e) {
    console.error('createMaterial', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// 5. Cahier des textes
async function createJournalEntry(req, res) {
  try {
    const { course_id, session_date, title, content, work_to_do } = req.body;
    if (!course_id || !session_date || !title) {
      return res.status(400).json({ error: 'Cours, date et titre requis.' });
    }
    const [r] = await db.query(
      `INSERT INTO journal_entries (course_id, session_date, title, content, work_to_do, created_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [course_id, session_date, title, content || null, work_to_do || null, req.user.id]
    );
    res.status(201).json({ id: r.insertId, success: true });
  } catch (e) {
    console.error('createJournalEntry', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

async function getJournal(req, res) {
  try {
    const { course_id } = req.query;
    let sql = `SELECT j.id, j.course_id, j.session_date, j.title, j.content, j.work_to_do, c.name AS course_name
               FROM journal_entries j JOIN courses c ON c.id = j.course_id
               JOIN course_teachers ct ON ct.course_id = j.course_id AND ct.teacher_id = ?`;
    const params = [req.user.id];
    if (course_id) {
      sql += ' AND j.course_id = ?';
      params.push(course_id);
    }
    sql += ' ORDER BY j.session_date DESC LIMIT 50';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (e) {
    console.error('getJournal', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// Mes cours (pour selects)
async function getMyCourses(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT c.id, c.code, c.name FROM courses c
       JOIN course_teachers ct ON ct.course_id = c.id AND ct.teacher_id = ?
       WHERE c.is_active = 1 ORDER BY c.name`,
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getMyCourses', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

// Devoirs actifs + rendus
async function getAssignments(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT a.id, a.title, a.due_date, a.points, c.name AS course_name,
              (SELECT COUNT(*) FROM assignment_submissions sub WHERE sub.assignment_id = a.id AND sub.status = 'submitted') AS submitted_count,
              (SELECT COUNT(*) FROM course_enrollments ce WHERE ce.course_id = a.course_id) AS total_count
       FROM assignments a
       JOIN courses c ON c.id = a.course_id
       JOIN course_teachers ct ON ct.course_id = a.course_id AND ct.teacher_id = ?
       ORDER BY a.due_date DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error('getAssignments', e);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
}

module.exports = {
  createAssignment,
  getCourseStudents,
  saveGrades,
  saveAttendance,
  getAttendance,
  createMaterial,
  createJournalEntry,
  getJournal,
  getMyCourses,
  getAssignments,
};
