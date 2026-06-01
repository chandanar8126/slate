import { useState } from "react";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);

localStorage.setItem(
  "user",
  JSON.stringify(res.data.user)
);

      alert("Login Successful");

      window.location.href = "/";
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center px-6">
      <div className="bg-zinc-900 w-full max-w-md p-10 rounded-3xl border border-zinc-800">

        <h1 className="text-4xl font-bold text-center mb-3 text-white">
          Welcome Back
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Login to continue writing on Slate.
        </p>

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
          onClick={handleLogin}
          className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-xl font-semibold transition"
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;