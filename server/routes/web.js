const express = require('express');
const router = express.Router();
const webController = require('../controllers/webController');
const { requireSession, requireRole } = require('../middleware/sessionAuth');

router.get('/', (req, res) => res.redirect('/login'));
router.get('/login', webController.loginForm);
router.post('/login', webController.loginPost);
router.post('/logout', webController.logout);

router.get('/student', requireSession, requireRole('student'), webController.studentDashboard);
router.post('/student/requests', requireSession, requireRole('student'), webController.createRequest);

router.get('/teacher', requireSession, requireRole('teacher'), webController.teacherDashboard);
router.post('/teacher/assignments', requireSession, requireRole('teacher'), webController.createAssignment);
router.post('/teacher/grades', requireSession, requireRole('teacher'), webController.saveGrades);
router.post('/teacher/attendance', requireSession, requireRole('teacher'), webController.saveAttendance);
router.post('/teacher/materials', requireSession, requireRole('teacher'), webController.createMaterial);
router.post('/teacher/journal', requireSession, requireRole('teacher'), webController.createJournalEntry);

router.get('/admin', requireSession, requireRole('admin'), webController.adminDashboard);
router.post('/admin/users', requireSession, requireRole('admin'), webController.createUser);
router.post('/admin/courses', requireSession, requireRole('admin'), webController.createCourse);
router.post('/admin/requests/:id', requireSession, requireRole('admin'), webController.updateRequest);
router.post('/admin/absences/:id', requireSession, requireRole('admin'), webController.updateAbsence);
router.post('/admin/announcements', requireSession, requireRole('admin'), webController.createAnnouncement);

module.exports = router;
