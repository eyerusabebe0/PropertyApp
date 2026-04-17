import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);


const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    
    if (!res.ok) throw new Error(data.message);

    // Store token and user data
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    
    // Redirect based on role
    if (data.user.role === "owner") {
  navigate("/owner-dashboard");
} else if (data.user.role === "admin") {
  navigate("/admin-dashboard");
} else {
  navigate("/");
}
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="bg-slate-800 p-6 rounded-xl w-full max-w-md shadow-lg border border-slate-600">

        <h2 className="text-2xl font-bold !text-slate-200 text-center">Login</h2>
        <p className="text-slate-400 text-center mb-4">Welcome back</p>

        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        {success && <p className="text-emerald-400 text-sm mb-3">{success}</p>}

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-slate-900 text-slate-200 border border-slate-600 outline-none focus:ring-2 focus:ring-emerald-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-slate-900 text-slate-200 border border-slate-600 outline-none focus:ring-2 focus:ring-emerald-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex justify-between text-sm text-slate-400">
            <label className="flex gap-2">
              <input type="checkbox" checked={rememberMe} onChange={(e)=>setRememberMe(e.target.checked)} />
              Remember
            </label>

            <Link to="/forgot-password" className="text-emerald-400">
              Forgot?
            </Link>
          </div>

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 py-2 rounded-lg text-white">
            {loading ? "Logging..." : "Login"}
          </button>
        </form>

        <p className="text-center text-slate-400 mt-4">
          No account? <Link to="/register" className="text-emerald-400">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;