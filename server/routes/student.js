const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth, requireRole('student'));

router.get('/grades', studentController.getGrades);
router.get('/grades/summary', studentController.getGradesSummary);
router.get('/schedule', studentController.getSchedule);
router.get('/assignments', studentController.getAssignments);
router.post('/assignments/:id/submit', studentController.submitAssignment);
router.get('/materials', studentController.getMaterials);
router.get('/requests', studentController.getRequests);
router.post('/requests', studentController.createRequest);
router.get('/announcements', studentController.getAnnouncements);

module.exports = router;
