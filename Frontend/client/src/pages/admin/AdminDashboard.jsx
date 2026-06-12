import { useEffect, useState } from "react";
import AdminNavbar from "../../components/AdminNavbar";
import AdminBottomNav from "../../components/AdminBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaUserShield,
} from "react-icons/fa";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/admin/dashboard");
        setData(res.data);
        setError("");
      } catch (err) {
        setError(getApiErrorMessage(err, "Failed to load dashboard"));
      }
    };

    load();
  }, []);

  const stats = [
    { label: "Students", value: data?.stats?.students ?? 0, icon: <FaUserGraduate />, tone: "amber" },
    { label: "Trainers", value: data?.stats?.trainers ?? 0, icon: <FaChalkboardTeacher />, tone: "orange" },
    { label: "Courses", value: data?.stats?.courses ?? 0, icon: <FaBook />, tone: "yellow" },
    { label: "Admins", value: data?.stats?.admins ?? 0, icon: <FaUserShield />, tone: "white" },
  ];

  return (
    <>
      <AdminNavbar />

      <div className="page-container admin-page">
        <header className="admin-screen-header">
          <div className="admin-screen-icon">
            <FaUserShield />
          </div>
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage trainers, students, and system overview</p>
          </div>
        </header>

        {error && <div className="admin-alert error">{error}</div>}

        <div className="admin-stat-grid">
          {stats.map((item) => (
            <article className={`admin-stat-card tone-${item.tone}`} key={item.label}>
              <span className="admin-stat-icon">{item.icon}</span>
              <div>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="admin-recent-grid">
          <section className="admin-recent-card">
            <h3>Recent Students</h3>
            {data?.recentStudents?.length ? (
              <ul>
                {data.recentStudents.map((student) => (
                  <li key={student._id}>
                    <strong>{student.name}</strong>
                    <span>{student.email}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="admin-empty">No students yet</p>
            )}
          </section>

          <section className="admin-recent-card">
            <h3>Recent Trainers</h3>
            {data?.recentTrainers?.length ? (
              <ul>
                {data.recentTrainers.map((trainer) => (
                  <li key={trainer._id}>
                    <strong>{trainer.name}</strong>
                    <span>{trainer.email}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="admin-empty">No trainers yet</p>
            )}
          </section>
        </div>
      </div>

      <AdminBottomNav />
    </>
  );
}

export default AdminDashboard;
