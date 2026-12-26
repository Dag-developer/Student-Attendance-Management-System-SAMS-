import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Lock, Mail } from "lucide-react";

function Login() {
  const [role, setRole] = useState("admin");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary frontend navigation.
    // Real authentication will be added during backend integration.
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <GraduationCap size={38} />
        </div>

        <h1>Welcome to SAMS</h1>
        <p className="login-subtitle">
          Student Attendance Management System
        </p>

        <form onSubmit={handleLogin}>
          <label>Email address</label>
          <div className="input-wrapper">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <label>Password</label>
          <div className="input-wrapper">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <label>Select role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Administrator</option>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          Student Attendance Management System © 2026
        </p>
      </div>
    </div>
  );
}

export default Login;