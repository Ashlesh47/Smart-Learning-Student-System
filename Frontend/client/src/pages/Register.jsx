import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API, { getApiErrorMessage } from "../services/api";
import GoogleLoginButton from "../components/GoogleLoginButton";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGraduationCap,
  FaChalkboardTeacher,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/auth/register", form);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(getApiErrorMessage(err, "Registration Failed"));
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: "student", label: "Student", icon: <FaUser /> },
    { value: "trainer", label: "Trainer", icon: <FaChalkboardTeacher /> },
  ];

  return (
    <div className="auth-page auth-register">
      <div className="auth-bg-shapes">
        <span />
        <span />
        <span />
      </div>

      <div className="auth-shell auth-shell-single">
        <div className="auth-card-glass auth-card-wide">
          <div className="auth-register-header">
            <div className="auth-brand-icon small">
              <FaGraduationCap />
            </div>
            <div>
              <h2>Create Account</h2>
              <p className="auth-subtitle">Join Smart Learning and start today</p>
            </div>
          </div>

          {success && (
            <div className="auth-alert success">
              Account created! Redirecting to login...
            </div>
          )}

          {error && <div className="auth-alert error">{error}</div>}

          {!success && (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="register-name">Full Name</label>
                <div className="auth-input-wrap">
                  <FaUser />
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    required
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-email">Email Address</label>
                <div className="auth-input-wrap">
                  <FaEnvelope />
                  <input
                    id="register-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    required
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-password">Password</label>
                <div className="auth-input-wrap">
                  <FaLock />
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    value={form.password}
                    required
                    minLength={6}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="auth-field">
                <label>Select Role</label>
                <div className="auth-role-grid">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      className={`auth-role-btn ${form.role === role.value ? "active" : ""}`}
                      onClick={() => setForm({ ...form, role: role.value })}
                    >
                      {role.icon}
                      <span>{role.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={loading} className="auth-submit">
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          )}

          {!success && (
            <>
              <div className="auth-divider">
                <span>or</span>
              </div>
              <GoogleLoginButton role={form.role} onError={setError} />
            </>
          )}

          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>

      <p className="auth-copyright">&copy; 2026 Smart Learning System</p>
    </div>
  );
}

export default Register;
