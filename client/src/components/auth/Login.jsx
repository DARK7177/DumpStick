import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const Login = () => {
    const [teacher_email, setEmail] = useState("");
    const [teacher_password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/teachers/login", {
                teacher_email,
                teacher_password,
            });

            localStorage.setItem("token", res.data.token);
            navigate("/dashboard");

        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">

            <div className="bg-black/80 backdrop-blur-md p-8 rounded-2xl w-full max-w-md border border-gray-800
                            transition-all duration-300
                            hover:-translate-y-2
                            hover:scale-[1.02]
                            hover:shadow-2xl
                            hover:shadow-blue-500/20
            ">


                <h2 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
                    Teacher Login
                </h2>

                <form onSubmit={handleLogin} className="space-y-4">

                    <input
                        type="email"
                        placeholder="Email"
                        value={teacher_email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={teacher_password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-xl transition duration-300 shadow-lg hover:shadow-blue-500/30"
                    >
                        Login
                    </button>

                </form>

                <p className="text-gray-400 text-sm text-center mt-6">
                    Don’t have an account?{" "}
                    <span
                        className="text-blue-400 hover:text-blue-300 cursor-pointer transition"
                        onClick={() => navigate("/")}
                    >
                        Register yourself
                    </span>
                </p>

            </div>
        </div>
    );
};

export default Login;
