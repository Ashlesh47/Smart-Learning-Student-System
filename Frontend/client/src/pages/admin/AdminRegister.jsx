import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API, { getApiErrorMessage } from "../../services/api";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserShield,
  FaKey,
} from "react-icons/fa";

function AdminRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: "",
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
      await API.post("/auth/register", {
        ...form,
        role: "admin",
      });
      setSuccess(true);
      setTimeout(() => navigate("/admin/login"), 2000);
    } catch (err) {
      setError(getApiErrorMessage(err, "Registration Failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page admin-auth-page">
      <div className="admin-auth-shapes">
        <span />
        <span />
        <span />
      </div>

      <div className="auth-shell auth-shell-single">
        <div className="auth-card-glass admin-auth-card">
          <div className="admin-auth-brand">
            <div className="admin-auth-icon">
              <FaUserShield />
            </div>
            <h2>Admin Registration</h2>
            <p className="auth-subtitle">Create an admin account with verification code</p>
          </div>

          {success && (
            <div className="auth-alert success">
              Admin account created! Redirecting to login...
            </div>
          )}

          {error && <div className="auth-alert error">{error}</div>}

          {!success && (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="admin-name">Full Name</label>
                <div className="auth-input-wrap admin-input-wrap">
                  <FaUser />
                  <input
                    id="admin-name"
                    type="text"
                    placeholder="Admin name"
                    value={form.name}
                    required
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="admin-email">Email Address</label>
                <div className="auth-input-wrap admin-input-wrap">
                  <FaEnvelope />
                  <input
                    id="admin-email"
                    type="email"
                    placeholder="admin@example.com"
                    value={form.email}
                    required
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="admin-password">Password</label>
                <div className="auth-input-wrap admin-input-wrap">
                  <FaLock />
                  <input
                    id="admin-password"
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
                <label htmlFor="admin-code">Admin Code</label>
                <div className="auth-input-wrap admin-input-wrap admin-code-wrap">
                  <FaKey />
                  <input
                    id="admin-code"
                    type="password"
                    placeholder="Enter admin verification code"
                    value={form.adminCode}
                    required
                    onChange={(e) => setForm({ ...form, adminCode: e.target.value })}
                  />
                </div>
                <p className="admin-code-hint">Required only when creating an admin account</p>
              </div>

              <button type="submit" disabled={loading} className="auth-submit admin-submit">
                {loading ? "Creating..." : "Create Admin Account"}
              </button>
            </form>
          )}

          {!success && (
            <p className="auth-footer">
              Already registered? <Link to="/admin/login">Admin Sign In</Link>
            </p>
          )}
        </div>
      </div>

      <p className="auth-copyright">&copy; 2026 Smart Learning System</p>
    </div>
  );
}

export default AdminRegister;
