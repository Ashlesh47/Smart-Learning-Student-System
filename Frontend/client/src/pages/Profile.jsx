import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContextValue";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import API, { getApiErrorMessage } from "../services/api";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserShield,
  FaCalendarAlt,
  FaCheck,
  FaIdBadge,
} from "react-icons/fa";

function Profile() {
  const { user } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState("profile");
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const roleIcons = {
    student: <FaUserGraduate />,
    trainer: <FaChalkboardTeacher />,
    admin: <FaUserShield />,
  };

  const roleAccess = {
    admin: "Full system access — manage users, courses, assignments, and settings.",
    trainer: "Create courses, grade assignments, and mentor students.",
    student: "Access courses, submit assignments, track progress, and apply for jobs.",
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage("New passwords do not match");
      setMessageType("error");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setMessage("Password must be at least 6 characters");
      setMessageType("error");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await API.put(
        "/auth/change-password",
        {
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Password changed successfully!");
      setMessageType("success");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setMessage(getApiErrorMessage(err, "Failed to change password"));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  const isGoogleAccount = user.authProvider === "google" || !user.password;

  const infoItems = [
    { icon: <FaUser />, label: "Full Name", value: user.name, tone: "blue" },
    { icon: <FaEnvelope />, label: "Email Address", value: user.email, tone: "green" },
    { icon: roleIcons[user.role], label: "Role", value: user.role, tone: "purple", capitalize: true },
    { icon: <FaCalendarAlt />, label: "Member Since", value: formatDate(user.createdAt), tone: "orange" },
  ];

  return (
    <>
      <Navbar />

      <div className="page-container profile-page">
        <div className="profile-hero">
          <div className="profile-hero-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div className="profile-hero-content">
            <h1>{user.name}</h1>
            <p className="profile-hero-email">{user.email}</p>

            <div className="profile-hero-meta">
              <span className="profile-role-badge">
                {roleIcons[user.role]}
                <span className="capitalize">{user.role}</span>
              </span>
              <span className="profile-member-since">
                <FaCalendarAlt />
                Member since {formatDate(user.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="profile-tabs">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`profile-tab ${activeTab === "profile" ? "active" : ""}`}
          >
            <FaUser />
            Profile Info
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("settings")}
            className={`profile-tab ${activeTab === "settings" ? "active" : ""}`}
          >
            <FaLock />
            Change Password
          </button>
        </div>

        {activeTab === "profile" && (
          <div className="profile-grid">
            <section className="profile-panel">
              <h2>
                <FaUser />
                Personal Information
              </h2>

              <div className="profile-info-list">
                {infoItems.map((item) => (
                  <div className="profile-info-row" key={item.label}>
                    <div className={`profile-info-icon tone-${item.tone}`}>
                      {item.icon}
                    </div>
                    <div className="profile-info-text">
                      <span>{item.label}</span>
                      <p className={item.capitalize ? "capitalize" : ""}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="profile-panel">
              <h2>
                <FaCheck />
                Account Status
              </h2>

              <div className="profile-status-list">
                <div className="profile-status-card status-active">
                  <div className="profile-status-title">
                    <span className="profile-status-dot" />
                    Account Active
                  </div>
                  <p>Your account is verified and active.</p>
                </div>

                <div className="profile-status-card status-role">
                  <div className="profile-status-title">Role Access</div>
                  <p>{roleAccess[user.role] || roleAccess.student}</p>
                </div>

                <div className="profile-status-card status-updated">
                  <div className="profile-status-title">Last Updated</div>
                  <p>{formatDate(user.updatedAt)}</p>
                </div>

                <div className="profile-status-card status-id">
                  <div className="profile-status-title">
                    <FaIdBadge />
                    Account ID
                  </div>
                  <p className="profile-id-value">{user._id}</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="profile-settings">
            <section className="profile-panel">
              <h2>
                <FaLock />
                Change Password
              </h2>

              {isGoogleAccount ? (
                <div className="profile-alert info">
                  This account uses Google sign-in. Password changes are managed through your Google account.
                </div>
              ) : (
                <>
                  {message && (
                    <div className={`profile-alert ${messageType === "success" ? "success" : "error"}`}>
                      {message}
                    </div>
                  )}

                  <form onSubmit={handlePasswordChange} className="profile-form">
                    <div className="profile-field">
                      <label htmlFor="currentPassword">Current Password</label>
                      <div className="profile-input-wrap">
                        <FaLock />
                        <input
                          id="currentPassword"
                          type={showPasswords.current ? "text" : "password"}
                          placeholder="Enter current password"
                          value={passwordForm.currentPassword}
                          required
                          onChange={(e) =>
                            setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPasswords({ ...showPasswords, current: !showPasswords.current })
                          }
                        >
                          {showPasswords.current ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <div className="profile-field">
                      <label htmlFor="newPassword">New Password</label>
                      <div className="profile-input-wrap">
                        <FaLock />
                        <input
                          id="newPassword"
                          type={showPasswords.new ? "text" : "password"}
                          placeholder="Enter new password"
                          value={passwordForm.newPassword}
                          required
                          minLength={6}
                          onChange={(e) =>
                            setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPasswords({ ...showPasswords, new: !showPasswords.new })
                          }
                        >
                          {showPasswords.new ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <div className="profile-field">
                      <label htmlFor="confirmPassword">Confirm New Password</label>
                      <div className="profile-input-wrap">
                        <FaLock />
                        <input
                          id="confirmPassword"
                          type={showPasswords.confirm ? "text" : "password"}
                          placeholder="Confirm new password"
                          value={passwordForm.confirmPassword}
                          required
                          minLength={6}
                          onChange={(e) =>
                            setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })
                          }
                        >
                          {showPasswords.confirm ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <button type="submit" disabled={loading} className="primary-btn profile-submit-btn">
                      {loading ? "Updating..." : "Update Password"}
                    </button>
                  </form>
                </>
              )}
            </section>
          </div>
        )}
      </div>

      <BottomNav />
    </>
  );
}

export default Profile;
