import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        teacher_name: "",
        teacher_email: "",
        teacher_password: "",
        teacher_phone: "",
        teacher_dept: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await api.post("/teachers/register", form);
            alert("Registered successfully!");
            navigate("/login");
        } catch (err) {
            alert("Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-gray-900 to-black">

            <div className="bg-black/80 backdrop-blur-md p-8 rounded-2xl w-full max-w-md border border-gray-800
                            transition-all duration-300
                            hover:-translate-y-2
                            hover:scale-[1.02]
                            hover:shadow-2xl
                            hover:shadow-blue-500/20
            ">

                <h2 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
                    Teacher Register
                </h2>

                <form onSubmit={handleRegister} className="space-y-4">

                    <input
                        name="teacher_name"
                        placeholder="Full Name"
                        value={form.teacher_name}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <input
                        name="teacher_email"
                        type="email"
                        placeholder="Email"
                        value={form.teacher_email}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <input
                        name="teacher_password"
                        type="password"
                        placeholder="Password"
                        value={form.teacher_password}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <input
                        name="teacher_phone"
                        placeholder="Phone"
                        value={form.teacher_phone}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <input
                        name="teacher_dept"
                        placeholder="Department"
                        value={form.teacher_dept}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white border border-gray-700 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-xl transition duration-300 shadow-lg hover:shadow-blue-500/30"
                    >
                        Register
                    </button>

                </form>

                <p className="text-gray-400 text-sm text-center mt-6">
                    Already registered?{" "}
                    <span
                        className="text-blue-400 hover:text-blue-300 cursor-pointer transition"
                        onClick={() => navigate("/login")}
                    >
                        Login here
                    </span>
                </p>

            </div>
        </div>
    );
};

export default Register;
