import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div
            style={{
                background: "#222",
                color: "white",
                padding: "15px",
                display: "flex",
                justifyContent: "space-between"
            }}
        >
            <div>
                <strong>Attendance System</strong>
            </div>

            <div>
                <button onClick={() => navigate("/dashboard")} style={{ marginRight: "10px" }}>
                    Dashboard
                </button>

                <button onClick={() => navigate("/sessions")} style={{ marginRight: "10px" }}>
                    Sessions
                </button>

                <button onClick={() => navigate("/scan")} style={{ marginRight: "10px" }}>
                    Scan
                </button>

                <button onClick={() => navigate("/attendance")} style={{ marginRight: "10px" }}>
                    Attendance
                </button>

                <button onClick={() => navigate("/analytics")} style={{ marginRight: "10px" }}>
                    Analytics
                </button>

                <button onClick={logout} style={{ background: "red", color: "white" }}>
                    Logout
                </button>


            </div>
        </div>
    );
};

export default Navbar;
