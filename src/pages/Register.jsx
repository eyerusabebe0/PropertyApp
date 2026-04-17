import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";
import { Eye, EyeOff, User, Mail, Lock, Phone, CheckCircle } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "user"
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validate = () => {
    if (!form.name || !form.email || !form.password || !form.phone || !form.confirmPassword) {
      return "All fields are required";
    }
    if (form.password !== form.confirmPassword) {
      return "Passwords do not match";
    }
    return null;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const err = validate();
    if (err) return setError(err);

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setSuccess("Account created successfully");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-600">

        <h2 className="text-2xl font-bold text-center !text-slate-200 mb-6">
          Create Account
        </h2>

        {error && <p className="text-red-400 mb-4 text-sm">{error}</p>}
        {success && <p className="text-emerald-400 mb-4 text-sm">{success}</p>}


        <form onSubmit={handleRegister} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-3 text-slate-400 w-5" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full pl-10 p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
              onChange={handleChange}
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-400 w-5" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full pl-10 p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
              onChange={handleChange}
            />
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-3 text-slate-400 w-5" />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              className="w-full pl-10 p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
              onChange={handleChange}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400 w-5" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full pl-10 pr-10 p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
              onChange={handleChange}
            />
            <span onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 cursor-pointer text-slate-400">
              {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
            </span>
          </div>
          <div className="relative">
            <CheckCircle className="absolute left-3 top-3 text-slate-400 w-5" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              className="w-full pl-10 pr-10 p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
              onChange={handleChange}
            />
            <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-3 cursor-pointer text-slate-400">
              {showConfirmPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
            </span>
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Register as</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
            >
              <option value="user">User</option>
              <option value="owner">Owner</option>
              {form.email === "eyerusabebe0@gmail.com" && (
                <option value="admin">Admin</option>
              )}
            </select>
            {form.role === "admin" && form.email !== "eyerusabebe0@gmail.com" && (
              <p className="text-red-400 text-xs mt-1">Only eyerusabebe0@gmail.com can register as admin.</p>
            )}
          </div>
          <button
            className="w-full bg-emerald-500 hover:bg-emerald-600 p-3 rounded-lg font-semibold text-white"
            disabled={loading}
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="text-slate-400 text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-400 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;