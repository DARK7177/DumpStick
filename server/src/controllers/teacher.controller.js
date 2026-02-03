const prisma = require('../config/db');

exports.createTeacher = async (req, res) => {
    try {
        const teacher = await prisma.teacher.create({
            data: req.body
        });
        res.json(teacher);
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.getAllTeachers = async (req, res) => {
    const teacher = await prisma.teacher.findMany();
    res.json(teacher);
};