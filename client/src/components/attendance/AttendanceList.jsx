import { useState } from "react";
import api from "../../api/axios";

const AttendanceList = () => {
    const [sessionId, setSessionId] = useState("");
    const [records, setRecords] = useState([]);

    const fetchAttendance = async () => {
        try {
            const res = await api.get(`/attendance/session/${sessionId}`);
            setRecords(res.data);
        } catch (err) {
            alert("Error fetching attendance");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>View Session Attendance</h2>

            <input
                type="text"
                placeholder="Enter Session ID"
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
            />

            <button onClick={fetchAttendance} style={{ marginLeft: "10px" }}>
                Fetch
            </button>

            <div style={{ marginTop: "20px" }}>
                {records.map((record) => (
                    <div key={record.id}>
                        {record.student.student_name} — {record.status}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AttendanceList;
