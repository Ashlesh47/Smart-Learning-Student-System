import { Link, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaBook,
  FaClipboardList,
  FaBriefcase,
} from "react-icons/fa";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: FaThLarge },
  { to: "/courses", label: "Courses", icon: FaBook },
  { to: "/assignments", label: "Assignments", icon: FaClipboardList },
  { to: "/jobs", label: "Jobs", icon: FaBriefcase },
];

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      {navItems.map(({ to, label, icon: Icon }) => {
        const isActive = location.pathname === to;

        return (
          <Link
            key={to}
            to={to}
            className={`bottom-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="bottom-nav-icon">
              <Icon />
            </span>
            <span className="bottom-nav-label">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default BottomNav;
