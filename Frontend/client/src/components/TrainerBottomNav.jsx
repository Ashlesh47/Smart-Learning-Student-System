import { Link, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaUserGraduate,
  FaBook,
  FaTasks,
  FaLaptop,
} from "react-icons/fa";

const navItems = [
  { to: "/trainer/dashboard", label: "Dashboard", icon: FaThLarge },
  { to: "/trainer/students", label: "Students", icon: FaUserGraduate },
  { to: "/trainer/courses", label: "Courses", icon: FaBook },
  { to: "/trainer/assignments", label: "Tasks", icon: FaTasks },
  { to: "/trainer/workspace", label: "Workspace", icon: FaLaptop },
];

function TrainerBottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav trainer-bottom-nav">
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

export default TrainerBottomNav;
