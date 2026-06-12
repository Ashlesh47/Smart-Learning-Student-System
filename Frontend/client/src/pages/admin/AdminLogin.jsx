import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContextValue";
import API, { getApiErrorMessage } from "../../services/api";
import { getHomeRoute } from "../../utils/authHelpers";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUserShield } from "react-icons/fa";

function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);

      if (res.data.user?.role !== "admin") {
        setError("This login is for admin accounts only. Use the main login for students and trainers.");
        setLoading(false);
        return;
      }

      login(res.data);
      navigate(getHomeRoute("admin"));
    } catch (err) {
      setError(getApiErrorMessage(err, "Login Failed"));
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
            <h2>Admin Login</h2>
            <p className="auth-subtitle">Secure access to system management</p>
          </div>

          {error && <div className="auth-alert error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="admin-login-email">Admin Email</label>
              <div className="auth-input-wrap admin-input-wrap">
                <FaEnvelope />
                <input
                  id="admin-login-email"
                  type="email"
                  placeholder="admin@example.com"
                  value={form.email}
                  required
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="admin-login-password">Password</label>
              <div className="auth-input-wrap admin-input-wrap">
                <FaLock />
                <input
                  id="admin-login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  required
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

            <button type="submit" disabled={loading} className="auth-submit admin-submit">
              {loading ? "Signing in..." : "Admin Sign In"}
            </button>
          </form>

          <p className="auth-footer">
            New admin? <Link to="/admin/register">Create Admin Account</Link>
          </p>
          <p className="auth-footer admin-auth-switch">
            <Link to="/login">Back to Student / Trainer Login</Link>
          </p>
        </div>
      </div>

      <p className="auth-copyright">&copy; 2026 Smart Learning System</p>
    </div>
  );
}

export default AdminLogin;
