const express = require('express');
const {
    markByQr,
    getSessionAttendance,
    getStudentAttendance
} = require('../controllers/attendance.controller');

const router = express.Router();

router.post('/scan', markByQr);
router.get('/session/:session_id', getSessionAttendance);
router.get('/student/:student_id', getStudentAttendance);

module.exports = router;
