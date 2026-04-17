import React, { useState } from "react";
import { Mail } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Reset link sent (demo)");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="bg-slate-800 p-8 rounded-xl w-full max-w-md border border-slate-600">

        <h2 className="text-xl font-bold text-slate-200 mb-6 text-center">
          Forgot Password
        </h2>

        {msg && <p className="text-emerald-400 mb-4 text-sm">{msg}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-400 w-5" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 p-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:border-emerald-400 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 p-3 rounded-lg font-semibold text-white">
            Send Reset Link
          </button>

        </form>

      </div>
    </div>
  );
}

export default ForgotPassword;