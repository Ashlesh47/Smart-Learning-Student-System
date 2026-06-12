import { Link, useLocation } from "react-router-dom";
import { FaThLarge, FaChalkboardTeacher, FaUserGraduate } from "react-icons/fa";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: FaThLarge },
  { to: "/admin/trainers", label: "Trainers", icon: FaChalkboardTeacher },
  { to: "/admin/students", label: "Students", icon: FaUserGraduate },
];

function AdminBottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav admin-bottom-nav">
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

export default AdminBottomNav;
