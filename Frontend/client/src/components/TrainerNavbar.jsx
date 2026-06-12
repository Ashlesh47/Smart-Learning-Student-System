import { Link, useNavigate } from "react-router-dom";
import { FaCog, FaSignOutAlt, FaChalkboardTeacher } from "react-icons/fa";
import { useState, useContext, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContextValue";

function TrainerNavbar() {
  const [showProfile, setShowProfile] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    if (showProfile) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showProfile]);

  return (
    <header className="trainer-header">
      <Link to="/trainer/dashboard" className="trainer-header-brand">
        <FaChalkboardTeacher />
        <span>Trainer Portal</span>
      </Link>

      <div className="top-header-profile-wrap" ref={profileRef}>
        <button
          type="button"
          onClick={() => setShowProfile(!showProfile)}
          className="top-header-profile"
          aria-label="Open profile menu"
        >
          <div className="trainer-header-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </button>

        {showProfile && (
          <div className="profile-dropdown-glass">
            <div className="profile-dropdown-header">
              <div className="trainer-header-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="profile-dropdown-user">
                <h4>{user?.name}</h4>
                <p>{user?.email}</p>
              </div>
            </div>

            <Link
              to="/profile"
              onClick={() => setShowProfile(false)}
              className="profile-dropdown-link"
            >
              <FaCog /> Profile & Settings
            </Link>

            <button type="button" onClick={handleLogout} className="profile-dropdown-logout">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default TrainerNavbar;
