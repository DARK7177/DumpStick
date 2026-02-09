const express = require('express');
const auth = require('../middlewares/middleware');

const {
    markByQr,
    getSessionAttendance,
    getStudentAttendance
} = require('../controllers/attendance.controller');

const router = express.Router();

router.post('/scan', auth, markByQr);
router.get('/analytics/:student_id', auth, getStudentAnalytics);
router.get('/session/:session_id', auth, getSessionAttendance);
router.get('/student/:student_id', auth, getStudentAttendance);

module.exports = router;
