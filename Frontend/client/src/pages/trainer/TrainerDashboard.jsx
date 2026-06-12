import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import TrainerNavbar from "../../components/TrainerNavbar";
import TrainerBottomNav from "../../components/TrainerBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import {
  FaUserGraduate,
  FaBook,
  FaClipboardList,
  FaBriefcase,
  FaFlask,
  FaPlus,
} from "react-icons/fa";

function TrainerDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/trainer/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => setError(getApiErrorMessage(err, "Cannot connect to backend. Run: cd Backend && npm run dev")));
  }, []);

  const stats = [
    { label: "Students", value: data?.stats?.students ?? 0, icon: <FaUserGraduate />, link: "/trainer/students", tone: "rose" },
    { label: "My Courses", value: data?.stats?.courses ?? 0, icon: <FaBook />, link: "/trainer/courses", tone: "pink" },
    { label: "Assignments", value: data?.stats?.assignments ?? 0, icon: <FaClipboardList />, link: "/trainer/assignments", tone: "fuchsia" },
    { label: "Tests", value: data?.stats?.tests ?? 0, icon: <FaFlask />, link: "/trainer/assignments", tone: "violet" },
    { label: "Placements", value: data?.stats?.jobs ?? 0, icon: <FaBriefcase />, link: "/trainer/workspace", tone: "purple" },
  ];

  const quickActions = [
    { label: "Add Student", to: "/trainer/students", icon: <FaUserGraduate /> },
    { label: "Add Course", to: "/trainer/courses", icon: <FaBook /> },
    { label: "Create Test", to: "/trainer/assignments", icon: <FaFlask /> },
    { label: "Workspace", to: "/trainer/workspace", icon: <FaBriefcase /> },
  ];

  return (
    <>
      <TrainerNavbar />

      <div className="page-container trainer-page">
        <section className="trainer-hero">
          <div>
            <span className="trainer-pill">Trainer Control Center</span>
            <h1>Manage Students, Courses & Placements</h1>
            <p>Monitor progress, assign tests, and guide students to success.</p>
          </div>
        </section>

        {error && <div className="trainer-alert error">{error}</div>}

        <section className="trainer-stat-grid">
          {stats.map((stat) => (
            <Link to={stat.link} key={stat.label} className={`trainer-stat-card tone-${stat.tone}`}>
              <div className="trainer-stat-icon">{stat.icon}</div>
              <div>
                <h2>{stat.value}</h2>
                <p>{stat.label}</p>
              </div>
            </Link>
          ))}
        </section>

        <section className="trainer-quick-actions">
          <h2>Quick Actions</h2>
          <div className="trainer-action-grid">
            {quickActions.map((action) => (
              <Link to={action.to} key={action.label} className="trainer-action-card">
                {action.icon}
                <span>{action.label}</span>
                <FaPlus className="trainer-action-plus" />
              </Link>
            ))}
          </div>
        </section>

        <section className="trainer-panel">
          <h2>Recent Students</h2>
          <div className="trainer-table-wrap">
            <table className="trainer-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {(data?.recentStudents || []).map((student) => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      <span className={`trainer-status-badge ${student.status}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>{new Date(student.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
                {!data?.recentStudents?.length && (
                  <tr>
                    <td colSpan={4} className="trainer-empty">No students yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <TrainerBottomNav />
    </>
  );
}

export default TrainerDashboard;
