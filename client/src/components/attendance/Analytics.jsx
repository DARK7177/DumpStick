import { useState } from "react";
import api from "../../api/axios";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Analytics = () => {
    const [studentId, setStudentId] = useState("");
    const [data, setData] = useState(null);

    const fetchAnalytics = async () => {
        try {
            const res = await api.get(`/attendance/analytics/${studentId}`);
            setData(res.data);
        } catch (err) {
            alert("Error fetching analytics");
        }
    };

    const chartData = data
        ? {
            labels: ["Present", "Absent"],
            datasets: [
                {
                    data: [data.present, data.absent],
                    backgroundColor: ["#4CAF50", "#F44336"],
                },
            ],
        }
        : null;

    return (
        <div style={{ padding: "20px" }}>
            <h2>Student Attendance Analytics</h2>

            <input
                type="text"
                placeholder="Enter Student ID"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
            />

            <button onClick={fetchAnalytics} style={{ marginLeft: "10px" }}>
                Get Analytics
            </button>

            {data && (
                <div style={{ marginTop: "20px" }}>
                    <p>Total Sessions: {data.total_sessions}</p>
                    <p>Attendance %: {data.attendance_percentage}%</p>

                    <div style={{ width: "300px", marginTop: "20px" }}>
                        <Pie data={chartData} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Analytics;
