const prisma = require('../config/db');

exports.createSession = async (req, res) => {
    try {
        const { course_id } = req.body;
        const teacher_id = req.teacher.teacher_id; // from JWT middleware

        const session = await prisma.attendanceSession.create({
            data: {
                course_id,
                teacher_id,
                status: "active"
            }
        });

        res.json(session);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
