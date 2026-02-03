const express = require('express');
const cors = require('cors');
require("dotenv").config();

const teacherRoutes = require("./routes/teacher.routes");
const studentRoutes = require("./routes/student.routes");
const courseRoutes = require("./routes/course.route");
const sessionRoutes = require("./routes/session.route");
const attendanceRoutes = require("./routes/attendance.routes")

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Attendance System Backend Running ")
})

app.use("/api/teachers", teacherRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/attendance", attendanceRoutes);

module.exports = app; 