import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 added

  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister({ username, email, password });
    navigate("/");
  };

  if (loading) {
    return (
      <main>
        <h1 id="loading"></h1>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen w-full flex flex-col items-center justify-between py-10"
      style={{
        background:
          "radial-gradient(ellipse at 20% 20%, #2a1f3d 0%, #1a1a2e 40%, #0f0f1a 100%)",
      }}
    >
      {/* Header */}
      <div className="flex flex-col items-center mt-10 mb-6">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{
            background: "linear-gradient(135deg, #f9a8d4 0%, #fb923c 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          InterviewAI
        </h1>
        <p className="text-sm mt-2" style={{ color: "#a0a0b8" }}>
          Precision insights for your next big role.
        </p>
      </div>

      {/* Card */}
      <div
        className="w-full max-w-md rounded-2xl px-8 py-10"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Username */}
        <div className="mb-5">
          <label
            className="block text-xs font-semibold tracking-widest mb-2"
            style={{ color: "#a0a0b8" }}
          >
            USERNAME
          </label>
          <div
            className="flex items-center rounded-xl px-4 py-3 gap-3"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <svg width="18" height="18" fill="none" stroke="#a0a0b8" strokeWidth="1.8" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            <input
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "#e2e2f0", caretColor: "#fb7185" }}
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label
            className="block text-xs font-semibold tracking-widest mb-2"
            style={{ color: "#a0a0b8" }}
          >
            EMAIL ADDRESS
          </label>
          <div
            className="flex items-center rounded-xl px-4 py-3 gap-3"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <svg width="18" height="18" fill="none" stroke="#a0a0b8" strokeWidth="1.8" viewBox="0 0 24 24">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 7l10 7 10-7" />
            </svg>
            <input
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "#e2e2f0", caretColor: "#fb7185" }}
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-7">
          <label
            className="block text-xs font-semibold tracking-widest mb-2"
            style={{ color: "#a0a0b8" }}
          >
            PASSWORD
          </label>
          <div
            className="flex items-center rounded-xl px-4 py-3 gap-3"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <svg width="18" height="18" fill="none" stroke="#a0a0b8" strokeWidth="1.8" viewBox="0 0 24 24">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <input
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "#e2e2f0", caretColor: "#fb7185" }}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="flex-shrink-0 transition-opacity duration-150 hover:opacity-100 opacity-60"
            >
              {showPassword ? (
                <svg width="18" height="18" fill="none" stroke="#a0a0b8" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C6 20 1 12 1 12a19.08 19.08 0 0 1 5.06-6.06M9.9 4.24A9.77 9.77 0 0 1 12 4c6 0 11 8 11 8a18.93 18.93 0 0 1-2.16 3.19M1 1l22 22" />
                  <path d="M10.73 10.73A3 3 0 0 0 13.27 13.27" />
                </svg>
              ) : (
                <svg width="18" height="18" fill="none" stroke="#a0a0b8" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Register Button */}
        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl font-bold text-sm tracking-widest flex items-center justify-center gap-2 transition-all duration-150 active:scale-95"
          style={{
            background: "linear-gradient(135deg, #fb7185 0%, #f97316 100%)",
            color: "#fff",
            boxShadow: "0 4px 24px rgba(251,113,133,0.35)",
          }}
        >
          REGISTER
          <svg width="18" height="16" fill="none" stroke="white" strokeWidth="2.2" viewBox="0 0 24 24">
            <path d="M6 18L18 6M18 6H8M18 6V16" />
          </svg>
        </button>
      </div>

      {/* Login link */}
      <p className="text-sm mt-6" style={{ color: "#a0a0b8" }}>
        Already have an account?{" "}
        <Link to="/login" className="font-semibold" style={{ color: "#fb7185" }}>
          Login
        </Link>
      </p>

      {/* Footer */}
      <div className="flex gap-6 text-xs mt-8 pb-2" style={{ color: "#6b6b85" }}>
        <span>© 2024 InterviewAI. All rights reserved.</span>
        <span className="cursor-pointer hover:text-pink-400 transition-colors">Privacy Policy</span>
        <span className="cursor-pointer hover:text-pink-400 transition-colors">Terms of Service</span>
        <span className="cursor-pointer hover:text-pink-400 transition-colors">Help Center</span>
      </div>
    </main>
  );
};

export default Register;
