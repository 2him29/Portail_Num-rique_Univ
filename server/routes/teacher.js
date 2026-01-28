const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth, requireRole('teacher'));

router.get('/courses', teacherController.getMyCourses);
router.get('/assignments', teacherController.getAssignments);
router.post('/assignments', teacherController.createAssignment);
router.get('/courses/:id/students', teacherController.getCourseStudents);
router.post('/grades', teacherController.saveGrades);
router.get('/attendance', teacherController.getAttendance);
router.post('/attendance', teacherController.saveAttendance);
router.post('/materials', teacherController.createMaterial);
router.get('/journal', teacherController.getJournal);
router.post('/journal', teacherController.createJournalEntry);

module.exports = router;
