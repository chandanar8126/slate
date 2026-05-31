import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert(res.data.message);

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center px-6">
      <div className="bg-zinc-900 w-full max-w-md p-10 rounded-3xl border border-zinc-800">

        <h1 className="text-4xl font-bold text-center mb-3 text-white">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Join Slate and start sharing your ideas.
        </p>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full p-4 mb-5 rounded-xl bg-zinc-800 text-white outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-4 mb-5 rounded-xl bg-zinc-800 text-white outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-4 mb-6 rounded-xl bg-zinc-800 text-white outline-none"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-xl font-semibold transition"
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;