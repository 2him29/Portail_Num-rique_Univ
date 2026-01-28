const bcrypt = require('bcryptjs');
const db = require('../config/database');

async function loginForm(req, res) {
  if (req.session && req.session.user) {
    const r = req.session.user.role;
    if (r === 'student') return res.redirect('/student');
    if (r === 'teacher') return res.redirect('/teacher');
    if (r === 'admin') return res.redirect('/admin');
  }
  const role = req.query.role;
  const valid = role === 'student' || role === 'teacher' || role === 'admin';
  res.render('login', { error: null, selectedRole: valid ? role : null });
}

async function loginPost(req, res) {
  const { email, password, role } = req.body;
  if (!email || !password || !role) {
    return res.render('login', { error: 'Email, mot de passe et rôle requis.', selectedRole: role });
  }
  try {
    const [rows] = await db.query(
      'SELECT id, external_id, email, password_hash, full_name, role FROM users WHERE email = ? AND role = ? AND is_active = 1',
      [email, role]
    );
    const user = rows[0];
    if (!user) {
      return res.render('login', { error: 'Email ou rôle incorrect.', selectedRole: role });
    }
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.render('login', { error: 'Mot de passe incorrect.', selectedRole: role });
    }
    req.session.user = {
      id: user.id,
      external_id: user.external_id,
      email: user.email,
      name: user.full_name,
      role: user.role,
    };
    if (role === 'student') return res.redirect('/student');
    if (role === 'teacher') return res.redirect('/teacher');
    return res.redirect('/admin');
  } catch (e) {
    console.error('loginPost', e);
    res.render('login', { error: 'Erreur serveur.', selectedRole: role });
  }
}

function logout(req, res) {
  req.session.destroy(() => res.redirect('/login'));
}

async function studentDashboard(req, res) {
  const uid = req.session.user.id;
  try {
    const [grades] = await db.query(
      `SELECT g.id, g.grade, g.coefficient, g.evaluation_type, c.name AS course_name FROM grades g
       JOIN courses c ON c.id = g.course_id WHERE g.student_id = ? ORDER BY c.name`,
      [uid]
    );
    let total = 0, coefSum = 0;
    grades.forEach((r) => { total += Number(r.grade) * Number(r.coefficient); coefSum += Number(r.coefficient); });
    const average = coefSum ? (total / coefSum).toFixed(2) : 0;

    const [schedule] = await db.query(
      `SELECT s.day_of_week, s.start_time, s.end_time, s.room, c.name AS course_name
       FROM schedules s JOIN courses c ON c.id = s.course_id
       WHERE s.course_id IN (SELECT course_id FROM course_enrollments WHERE student_id = ?)
       ORDER BY FIELD(s.day_of_week, 'Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'), s.start_time`,
      [uid]
    );

    const [assignments] = await db.query(
      `SELECT a.id, a.title, a.due_date, a.points, c.name AS course_name, sub.status AS submission_status, sub.grade AS submission_grade
       FROM assignments a JOIN courses c ON c.id = a.course_id
       JOIN course_enrollments ce ON ce.course_id = a.course_id AND ce.student_id = ?
       LEFT JOIN assignment_submissions sub ON sub.assignment_id = a.id AND sub.student_id = ?
       ORDER BY a.due_date`,
      [uid, uid]
    );

    const [materials] = await db.query(
      `SELECT m.id, m.title, m.file_type, m.file_path, m.created_at, c.name AS course_name
       FROM materials m JOIN courses c ON c.id = m.course_id
       WHERE m.course_id IN (SELECT course_id FROM course_enrollments WHERE student_id = ?)
       ORDER BY m.created_at DESC`,
      [uid]
    );

    const [requests] = await db.query(
      'SELECT id, request_type, message, status, priority, created_at FROM administrative_requests WHERE student_id = ? ORDER BY created_at DESC',
      [uid]
    );

    const [announcements] = await db.query(
      `SELECT id, title, content, priority, created_at FROM announcements
       WHERE target IN ('all', 'students') ORDER BY created_at DESC LIMIT 20`
    );

    const tab = req.query.tab || 'overview';
    res.render('student', {
      user: req.session.user,
      grades,
      average,
      schedule,
      assignments,
      materials,
      requests,
      announcements,
      activeTab: tab,
      flash: { done: req.query.done, err: req.query.err },
    });
  } catch (e) {
    console.error('studentDashboard', e);
    res.status(500).send('Erreur serveur');
  }
}

async function teacherDashboard(req, res) {
  const uid = req.session.user.id;
  try {
    const [courses] = await db.query(
      `SELECT c.id, c.code, c.name, (SELECT COUNT(*) FROM course_enrollments ce WHERE ce.course_id = c.id) AS students_count
       FROM courses c JOIN course_teachers ct ON ct.course_id = c.id AND ct.teacher_id = ? WHERE c.is_active = 1`,
      [uid]
    );

    const [assignments] = await db.query(
      `SELECT a.id, a.title, a.due_date, a.points, c.name AS course_name,
              (SELECT COUNT(*) FROM assignment_submissions sub WHERE sub.assignment_id = a.id AND sub.status = 'submitted') AS submitted_count,
              (SELECT COUNT(*) FROM course_enrollments ce WHERE ce.course_id = a.course_id) AS total_count
       FROM assignments a JOIN courses c ON c.id = a.course_id
       JOIN course_teachers ct ON ct.course_id = a.course_id AND ct.teacher_id = ?
       ORDER BY a.due_date DESC`,
      [uid]
    );

    const [materials] = await db.query(
      `SELECT m.id, m.title, m.file_type, m.created_at, c.name AS course_name
       FROM materials m JOIN courses c ON c.id = m.course_id
       JOIN course_teachers ct ON ct.course_id = m.course_id AND ct.teacher_id = ?
       ORDER BY m.created_at DESC`,
      [uid]
    );

    const [journal] = await db.query(
      `SELECT j.id, j.session_date, j.title, j.content, j.work_to_do, c.name AS course_name
       FROM journal_entries j JOIN courses c ON c.id = j.course_id
       JOIN course_teachers ct ON ct.course_id = j.course_id AND ct.teacher_id = ?
       ORDER BY j.session_date DESC LIMIT 20`,
      [uid]
    );

    const [students] = await db.query(
      `SELECT u.id, u.external_id, u.full_name FROM users u
       JOIN course_enrollments ce ON ce.student_id = u.id
       JOIN course_teachers ct ON ct.course_id = ce.course_id AND ct.teacher_id = ?
       WHERE u.role = 'student' GROUP BY u.id LIMIT 100`,
      [uid]
    );

    const tab = req.query.tab || 'overview';
    res.render('teacher', {
      user: req.session.user,
      courses,
      assignments,
      materials,
      journal,
      students,
      activeTab: tab,
      flash: { done: req.query.done, err: req.query.err },
    });
  } catch (e) {
    console.error('teacherDashboard', e);
    res.status(500).send('Erreur serveur');
  }
}

async function adminDashboard(req, res) {
  try {
    const [stats] = await db.query(
      `SELECT (SELECT COUNT(*) FROM users WHERE role = 'student') AS total_students,
              (SELECT COUNT(*) FROM users WHERE role = 'teacher') AS total_teachers,
              (SELECT COUNT(*) FROM administrative_requests WHERE status IN ('pending','in_progress')) AS pending_requests,
              (SELECT COUNT(*) FROM administrative_requests WHERE priority = 'urgent' AND status IN ('pending','in_progress')) AS urgent_requests`
    );

    const [users] = await db.query(
      `SELECT u.id, u.external_id, u.email, u.full_name, u.role, u.is_active, d.name AS department_name
       FROM users u LEFT JOIN departments d ON d.id = u.department_id ORDER BY u.created_at DESC LIMIT 50`
    );

    const [courses] = await db.query(
      `SELECT c.id, c.code, c.name, c.coefficient, c.semester,
              (SELECT COUNT(*) FROM course_enrollments ce WHERE ce.course_id = c.id) AS students_count,
              (SELECT GROUP_CONCAT(u.full_name) FROM course_teachers ct JOIN users u ON u.id = ct.teacher_id WHERE ct.course_id = c.id) AS teachers
       FROM courses c ORDER BY c.name`
    );

    const [departments] = await db.query('SELECT id, name FROM departments ORDER BY name');

    const [requests] = await db.query(
      `SELECT r.id, r.request_type, r.status, r.priority, r.created_at, u.full_name AS student_name, u.external_id
       FROM administrative_requests r JOIN users u ON u.id = r.student_id ORDER BY r.created_at DESC LIMIT 50`
    );

    const [absences] = await db.query(
      `SELECT a.id, a.session_date, a.is_justified, u.full_name AS student_name, u.external_id, c.name AS course_name
       FROM attendances a JOIN users u ON u.id = a.student_id JOIN courses c ON c.id = a.course_id
       WHERE a.is_present = 0 ORDER BY a.session_date DESC LIMIT 50`
    );

    const [announcements] = await db.query(
      `SELECT a.id, a.title, a.priority, a.created_at, u.full_name AS created_by_name
       FROM announcements a JOIN users u ON u.id = a.created_by ORDER BY a.created_at DESC LIMIT 20`
    );

    const tab = req.query.tab || 'overview';
    res.render('admin', {
      user: req.session.user,
      stats: stats[0] || {},
      users,
      courses,
      departments,
      requests,
      absences,
      announcements,
      activeTab: tab,
      flash: { done: req.query.done, err: req.query.err },
    });
  } catch (e) {
    console.error('adminDashboard', e);
    res.status(500).send('Erreur serveur');
  }
}

async function createRequest(req, res) {
  const uid = req.session.user.id;
  const { request_type, message, priority } = req.body;
  if (!request_type) return res.redirect('/student?tab=requests&err=type');
  try {
    await db.query(
      'INSERT INTO administrative_requests (student_id, request_type, message, priority) VALUES (?, ?, ?, ?)',
      [uid, request_type, message || null, priority || 'normal']
    );
    res.redirect('/student?tab=requests&done=1');
  } catch (e) {
    console.error('createRequest', e);
    res.redirect('/student?tab=requests&err=1');
  }
}

async function createAssignment(req, res) {
  const uid = req.session.user.id;
  const { course_id, title, description, assignment_type, due_date, points } = req.body;
  if (!course_id || !title || !due_date) return res.redirect('/teacher?tab=assignments&err=1');
  try {
    await db.query(
      'INSERT INTO assignments (course_id, title, description, assignment_type, due_date, points, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [course_id, title, description || null, assignment_type || 'tp', due_date, points || 20, uid]
    );
    res.redirect('/teacher?tab=assignments&done=1');
  } catch (e) {
    console.error('createAssignment', e);
    res.redirect('/teacher?tab=assignments&err=1');
  }
}

async function saveGrades(req, res) {
  const uid = req.session.user.id;
  const { course_id, evaluation_type, student_ids, grades } = req.body;
  if (!course_id) return res.redirect('/teacher?tab=grades&err=1');
  const ev = evaluation_type || 'other';
  const ids = Array.isArray(student_ids) ? student_ids : (student_ids ? [student_ids] : []);
  const vals = Array.isArray(grades) ? grades : (grades != null ? [grades] : []);
  try {
    for (let i = 0; i < ids.length; i++) {
      const sid = ids[i];
      const val = vals[i];
      if (!sid || val === '' || val == null) continue;
      await db.query(
        'INSERT INTO grades (student_id, course_id, evaluation_type, grade, coefficient) VALUES (?, ?, ?, ?, ?)',
        [sid, course_id, ev, val, 1]
      );
    }
    res.redirect('/teacher?tab=grades&done=1');
  } catch (e) {
    console.error('saveGrades', e);
    res.redirect('/teacher?tab=grades&err=1');
  }
}

async function saveAttendance(req, res) {
  const uid = req.session.user.id;
  const { course_id, session_date, attendances } = req.body;
  if (!course_id || !session_date) return res.redirect('/teacher?tab=attendance&err=1');
  try {
    const list = typeof attendances === 'string' ? JSON.parse(attendances || '[]') : (attendances || []);
    for (const a of list) {
      const sid = a.student_id || a.studentId;
      const present = a.is_present !== false && a.is_present !== '0';
      if (!sid) continue;
      await db.query(
        'INSERT INTO attendances (student_id, course_id, session_date, is_present) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE is_present = VALUES(is_present)',
        [sid, course_id, session_date, present ? 1 : 0]
      );
    }
    res.redirect('/teacher?tab=attendance&done=1');
  } catch (e) {
    console.error('saveAttendance', e);
    res.redirect('/teacher?tab=attendance&err=1');
  }
}

async function createMaterial(req, res) {
  const uid = req.session.user.id;
  const { course_id, title, description, file_type, file_path } = req.body;
  if (!course_id || !title) return res.redirect('/teacher?tab=courses&err=1');
  try {
    await db.query(
      'INSERT INTO materials (course_id, title, description, file_type, file_path, created_by) VALUES (?, ?, ?, ?, ?, ?)',
      [course_id, title, description || null, file_type || null, file_path || '/uploads/placeholder', uid]
    );
    res.redirect('/teacher?tab=courses&done=1');
  } catch (e) {
    console.error('createMaterial', e);
    res.redirect('/teacher?tab=courses&err=1');
  }
}

async function createJournalEntry(req, res) {
  const uid = req.session.user.id;
  const { course_id, session_date, title, content, work_to_do } = req.body;
  if (!course_id || !session_date || !title) return res.redirect('/teacher?tab=journal&err=1');
  try {
    await db.query(
      'INSERT INTO journal_entries (course_id, session_date, title, content, work_to_do, created_by) VALUES (?, ?, ?, ?, ?, ?)',
      [course_id, session_date, title, content || null, work_to_do || null, uid]
    );
    res.redirect('/teacher?tab=journal&done=1');
  } catch (e) {
    console.error('createJournalEntry', e);
    res.redirect('/teacher?tab=journal&err=1');
  }
}

async function createUser(req, res) {
  const { external_id, email, password, full_name, role, department_id } = req.body;
  if (!external_id || !email || !password || !full_name || !role) return res.redirect('/admin?tab=users&err=1');
  try {
    const hash = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (external_id, email, password_hash, full_name, role, department_id) VALUES (?, ?, ?, ?, ?, ?)',
      [external_id, email, hash, full_name, role, department_id || null]
    );
    res.redirect('/admin?tab=users&done=1');
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.redirect('/admin?tab=users&err=dup');
    console.error('createUser', e);
    res.redirect('/admin?tab=users&err=1');
  }
}

async function createCourse(req, res) {
  const { code, name, coefficient, semester, class_name, teacher_id } = req.body;
  if (!code || !name || !semester) return res.redirect('/admin?tab=courses&err=1');
  try {
    const [r] = await db.query(
      'INSERT INTO courses (code, name, coefficient, semester, class_name) VALUES (?, ?, ?, ?, ?)',
      [code, name, coefficient || 1, semester, class_name || null]
    );
    if (teacher_id) await db.query('INSERT INTO course_teachers (course_id, teacher_id) VALUES (?, ?)', [r.insertId, teacher_id]);
    res.redirect('/admin?tab=courses&done=1');
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.redirect('/admin?tab=courses&err=dup');
    console.error('createCourse', e);
    res.redirect('/admin?tab=courses&err=1');
  }
}

async function updateRequest(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) return res.redirect('/admin?tab=requests&err=1');
  try {
    await db.query(
      'UPDATE administrative_requests SET status = ?, processed_by = ?, processed_at = NOW() WHERE id = ?',
      [status, req.session.user.id, id]
    );
    res.redirect('/admin?tab=requests&done=1');
  } catch (e) {
    console.error('updateRequest', e);
    res.redirect('/admin?tab=requests&err=1');
  }
}

async function updateAbsence(req, res) {
  const { id } = req.params;
  const { is_justified } = req.body;
  try {
    await db.query('UPDATE attendances SET is_justified = ? WHERE id = ?', [is_justified ? 1 : 0, id]);
    res.redirect('/admin?tab=absences&done=1');
  } catch (e) {
    console.error('updateAbsence', e);
    res.redirect('/admin?tab=absences&err=1');
  }
}

async function createAnnouncement(req, res) {
  const uid = req.session.user.id;
  const { title, content, priority, target, department_id } = req.body;
  if (!title || !content) return res.redirect('/admin?tab=announcements&err=1');
  try {
    await db.query(
      'INSERT INTO announcements (title, content, priority, target, department_id, created_by) VALUES (?, ?, ?, ?, ?, ?)',
      [title, content, priority || 'medium', target || 'all', department_id || null, uid]
    );
    res.redirect('/admin?tab=announcements&done=1');
  } catch (e) {
    console.error('createAnnouncement', e);
    res.redirect('/admin?tab=announcements&err=1');
  }
}

module.exports = {
  loginForm,
  loginPost,
  logout,
  studentDashboard,
  teacherDashboard,
  adminDashboard,
  createRequest,
  createAssignment,
  saveGrades,
  saveAttendance,
  createMaterial,
  createJournalEntry,
  createUser,
  createCourse,
  updateRequest,
  updateAbsence,
  createAnnouncement,
};
