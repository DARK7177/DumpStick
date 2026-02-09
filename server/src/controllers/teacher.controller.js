const prisma = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.createTeacher = async (req, res) => {
    try {
        const {
            teacher_name,
            teacher_email,
            teacher_password,
            teacher_phone,
            teacher_dept
        } = req.body;

        const existing = await prisma.teacher.findUnique({
            where: { teacher_email }
        });

        if (existing) {
            return res.status(400).json({ msg: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(teacher_password, 10);

        await prisma.teacher.create({
            data: {
                teacher_name,
                teacher_email,
                teacher_password: hashedPassword,
                teacher_phone,
                teacher_dept
            }
        });

        res.status(201).json({
            msg: "Teacher registered successfully"
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.loginTeacher = async (req, res) => {
    try {
        const { teacher_email, teacher_password } = req.body;

        const teacher = await prisma.teacher.findUnique({
            where: { teacher_email }
        });

        if (!teacher) {
            return res.status(400).json({ msg: "Invalid login credentials" });
        }

        const isMatch = await bcrypt.compare(
            teacher_password,
            teacher.teacher_password
        );

        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid login credentials" });
        }

        const token = jwt.sign(
            { teacher_id: teacher.teacher_id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            msg: "Login successful",
            token
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
