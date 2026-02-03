const express = require('express');
const {
    createTeacher,
    getAllTeachers
} = require('../controllers/teacher.controller');
const { route } = require('../app');

const router = express.Router();

router.post("/", createTeacher);
router.get("/", getAllTeachers);

module.exports = router;