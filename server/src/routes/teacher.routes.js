const express = require('express');
const {
    createTeacher,
    loginTeacher
} = require('../controllers/teacher.controller');

const router = express.Router();

router.post('/register', createTeacher);
router.post('/login', loginTeacher);

module.exports = router;
