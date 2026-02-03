const prisma = require('../config/db');

exports.createStudent = async (req, res) => {
    try {
        const student = await prisma.student.create({
            data: req.body,
        });
        res.json(student);
    } catch (err) {
        res.stutus(400).json({ error: err.message });
    }
};

exports.getAllStudents = async (req, res) => {
    const students = await prisma.student.findMany({
        include: { course: true }
    });
    res.json(students);
}; 