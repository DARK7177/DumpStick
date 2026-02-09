import { useEffect, useState } from "react";
import api from "../../api/axios";

const SessionManager = () => {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await api.get("/courses");
            setCourses(res.data);
        } catch (err) {
            console.error("Error fetching courses");
        }
    };

    const startSession = async () => {
        try {
            await api.post("/sessions", {
                course_id: selectedCourse
            });

            setMessage("Session Started Successfully");
        } catch (err) {
            setMessage("Error starting session");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Session Manager</h2>

            <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
            >
                <option value="">Select Course</option>
                {courses.map((course) => (
                    <option key={course.course_id} value={course.course_id}>
                        {course.course_name}
                    </option>
                ))}
            </select>

            <button onClick={startSession} style={{ marginLeft: "10px" }}>
                Start Session
            </button>

            {message && <p style={{ marginTop: "10px" }}>{message}</p>}
        </div>
    );
};

export default SessionManager;
