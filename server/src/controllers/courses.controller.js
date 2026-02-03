const prisma = require('../config/db');

exports.createCourse = async (req, res) => {
    try {
        const course = await prisma.course.create({
            data: req.body,
        })
        res.json(course);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

exports.getAllCourses = async (req, res) => {
    const courses = await prisma.course.findMany({
        include: { teacher: true }
    })
    res.json(courses);
}
