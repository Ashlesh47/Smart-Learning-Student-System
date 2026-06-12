import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContextValue";
import API, { getApiErrorMessage } from "../services/api";
import { getHomeRoute } from "../utils/authHelpers";
import GoogleLoginButton from "../components/GoogleLoginButton";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGraduationCap } from "react-icons/fa";

function Login() {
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
      login(res.data);
      navigate(getHomeRoute(res.data.user?.role));
    } catch (err) {
      setError(getApiErrorMessage(err, "Login Failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-login">
      <div className="auth-bg-shapes">
        <span />
        <span />
        <span />
      </div>

      <div className="auth-shell">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <FaGraduationCap />
          </div>
          <h1>Smart Learning</h1>
          <p>Student Management System</p>
          <ul className="auth-features">
            <li>Track courses & assignments</li>
            <li>Apply for placements</li>
            <li>Monitor your progress</li>
          </ul>
        </div>

        <div className="auth-card-glass">
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Sign in to continue your learning journey</p>

          {error && <div className="auth-alert error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="login-email">Email Address</label>
              <div className="auth-input-wrap">
                <FaEnvelope />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  required
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrap">
                <FaLock />
                <input
                  id="login-password"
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

            <button type="submit" disabled={loading} className="auth-submit">
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <GoogleLoginButton onError={setError} />

          <p className="auth-footer">
            Don&apos;t have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>
          <p className="auth-footer admin-auth-switch">
            <Link to="/admin/login">Admin Login</Link>
          </p>
        </div>
      </div>

      <p className="auth-copyright">&copy; 2026 Smart Learning System</p>
    </div>
  );
}

export default Login;
