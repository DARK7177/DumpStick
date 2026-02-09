import { useState } from "react";
import api from "../../api/axios";

const SessionManager = () => {
    const [course_id, setCourseId] = useState("");
    const [message, setMessage] = useState("");

    const startSession = async () => {
        try {
            await api.post("/sessions", {
                course_id,
                status: "active"
            });

            setMessage("Session Started Successfully");
        } catch (err) {
            setMessage("Error starting session");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Session Manager</h2>

            <input
                type="text"
                placeholder="Enter Course ID"
                value={course_id}
                onChange={(e) => setCourseId(e.target.value)}
            />

            <button onClick={startSession} style={{ marginLeft: "10px" }}>
                Start Session
            </button>

            {message && <p>{message}</p>}
        </div>
    );
};

export default SessionManager;
