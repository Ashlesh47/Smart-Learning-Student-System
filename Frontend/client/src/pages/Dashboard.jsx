import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import {
  FaUserGraduate,
  FaBook,
  FaClipboardList,
  FaBriefcase,
  FaChartLine,
  FaRocket,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

function Dashboard() {
  const stats = [
    { icon: <FaUserGraduate />, value: "120", label: "Students", tone: "blue", link: null },
    { icon: <FaBook />, value: "25", label: "Courses", tone: "cyan", link: "/courses" },
    { icon: <FaClipboardList />, value: "15", label: "Assignments", tone: "amber", link: "/assignments" },
    { icon: <FaBriefcase />, value: "80", label: "Placements", tone: "emerald", link: "/jobs" },
  ];

  const activities = [
    { text: "Completed React Assignment", time: "2 hours ago", icon: <FaCheckCircle /> },
    { text: "Applied for TCS Internship", time: "Yesterday", icon: <FaBriefcase /> },
    { text: "Enrolled in MERN Course", time: "2 days ago", icon: <FaBook /> },
    { text: "Scored 90% in Assessment", time: "3 days ago", icon: <FaChartLine /> },
  ];

  const tasks = [
    { text: "Node.js Assignment", date: "June 15", urgent: true },
    { text: "Mock Interview", date: "June 18", urgent: false },
    { text: "Placement Drive", date: "June 20", urgent: true },
  ];

  return (
    <>
      <Navbar />

      <div className="page-container screen-dashboard">
        <section className="dash-welcome">
          <div className="dash-welcome-content">
            <span className="dash-badge">
              <FaRocket /> Learning Hub
            </span>
            <h1>Smart Student Learning & Placement</h1>
            <p>Learn, practice, track progress, and get placed — all in one place.</p>
            <Link to="/courses" className="dash-cta">
              Explore Courses
            </Link>
          </div>
          <div className="dash-welcome-orbs">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="dash-stats">
          {stats.map((stat) => {
            const Card = stat.link ? Link : "div";
            const props = stat.link ? { to: stat.link } : {};

            return (
              <Card
                key={stat.label}
                {...props}
                className={`dash-stat-card tone-${stat.tone} ${stat.link ? "is-link" : ""}`}
              >
                <div className="dash-stat-icon">{stat.icon}</div>
                <div className="dash-stat-info">
                  <h2>{stat.value}</h2>
                  <p>{stat.label}</p>
                </div>
              </Card>
            );
          })}
        </section>

        <section className="dash-panels">
          <div className="dash-panel">
            <h2>
              <FaChartLine /> Recent Activities
            </h2>
            <ul className="dash-timeline">
              {activities.map((item) => (
                <li key={item.text}>
                  <span className="dash-timeline-icon">{item.icon}</span>
                  <div>
                    <p>{item.text}</p>
                    <span>{item.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="dash-panel">
            <h2>
              <FaClock /> Upcoming Tasks
            </h2>
            <ul className="dash-task-list">
              {tasks.map((task) => (
                <li key={task.text} className={task.urgent ? "urgent" : ""}>
                  <div>
                    <p>{task.text}</p>
                    <span>{task.date}</span>
                  </div>
                  {task.urgent && <span className="dash-urgent-tag">Soon</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <BottomNav />
    </>
  );
}

export default Dashboard;
