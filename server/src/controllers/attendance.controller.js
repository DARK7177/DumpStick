const prisma = require('../config/db');

exports.markByQr = (req, res) => {
    const { qrToken, teacher_id, status } = req.body;

    prisma.student.findUnique({
        where: { student_qrToken: qrToken }
    })
        .then(student => {
            if (!student) {
                return res.status(404).json({ msg: 'Student not found' });
            }

            return prisma.attendanceSession.findFirst({
                where: {
                    course_id: student.course_id,
                    status: 'active'
                }
            })
                .then(session => {
                    if (!session) {
                        return res.status(404).json({ msg: 'No active session for this course' });
                    }

                    return prisma.attendanceRecord.create({
                        data: {
                            session_id: session.session_id,
                            student_id: student.student_id,
                            marked_by: teacher_id,
                            status
                        }
                    })
                        .then(record => {
                            res.json({
                                msg: 'Attendance marked via QR',
                                student: student.student_name,
                                session: session.session_id,
                                record
                            });
                        });
                });
        })
        .catch(err => {
            res.status(400).json({ error: err.message });
        });
};



exports.getSessionAttendance = (req, res) => {
    const { session_id } = req.params;

    prisma.attendanceRecord.findMany({
        where: { session_id },
        include: { student: true, teacher: true }
    })
        .then(records => res.json(records))
        .catch(err => res.status(400).json({ error: err.message }));
};



exports.getStudentAttendance = (req, res) => {
    const { student_id } = req.params;

    prisma.attendanceRecord.findMany({
        where: { student_id },
        include: { session: true }
    })
        .then(records => res.json(records))
        .catch(err => res.status(400).json({ error: err.message }));
};

exports.getStudentAnalytics = async (req, res) => {
    try {
        const { student_id } = req.params;

        const records = await prisma.attendanceRecord.findMany({
            where: { student_id }
        });

        const total = records.length;
        const present = records.filter(r => r.status === "present").length;
        const absent = total - present;

        const percentage = total > 0
            ? ((present / total) * 100).toFixed(2)
            : 0;

        res.json({
            total_sessions: total,
            present,
            absent,
            attendance_percentage: percentage
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
