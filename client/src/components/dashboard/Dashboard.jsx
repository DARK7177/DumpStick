import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Teacher Dashboard</h1>

            <div style={{ marginTop: "20px" }}>
                <button onClick={() => navigate("/scan")}>
                    Scan Attendance
                </button>

                <button
                    onClick={() => navigate("/attendance")}
                    style={{ marginLeft: "10px" }}
                >
                    View Attendance
                </button>

                <button
                    onClick={() => navigate("/sessions")}
                    style={{ marginLeft: "10px" }}
                >
                    Manage Sessions
                </button>

                <button
                    onClick={handleLogout}
                    style={{ marginLeft: "10px", background: "red", color: "white" }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
