const prisma = require('../config/db');

exports.createSession = async (req, res) => {
    try {
        const session = await prisma.attendanceSession.create({
            data: req.body
        });
        res.json(session)
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

exports.getAllSession = async (req, res) => {
    const session = await prisma.attendanceSession.findMany({
        include: { course: true, teacher: true }
    });
    res.json(session)
}