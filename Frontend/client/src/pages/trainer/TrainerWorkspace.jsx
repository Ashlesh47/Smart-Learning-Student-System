import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import TrainerNavbar from "../../components/TrainerNavbar";
import TrainerBottomNav from "../../components/TrainerBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import {
  FaLaptop,
  FaBriefcase,
  FaChartLine,
  FaUsers,
  FaBook,
  FaClipboardCheck,
} from "react-icons/fa";

function TrainerWorkspace() {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      API.get("/jobs").catch(() => ({ data: [] })),
      API.get("/trainer/dashboard"),
    ])
      .then(([jobsRes, dashRes]) => {
        setJobs(jobsRes.data || []);
        setStats(dashRes.data?.stats);
      })
      .catch((err) => setError(getApiErrorMessage(err)));
  }, []);

  const workspaceCards = [
    {
      title: "Student Training",
      desc: "Track enrolled students across all courses",
      icon: <FaUsers />,
      stat: `${stats?.students ?? 0} students`,
      link: "/trainer/students",
    },
    {
      title: "Course Management",
      desc: "Manage curriculum and learning paths",
      icon: <FaBook />,
      stat: `${stats?.courses ?? 0} courses`,
      link: "/trainer/courses",
    },
    {
      title: "Assignments Hub",
      desc: "Review submissions and grade work",
      icon: <FaClipboardCheck />,
      stat: `${stats?.assignments ?? 0} assignments`,
      link: "/trainer/assignments",
    },
    {
      title: "Performance",
      desc: "Monitor tests and student progress",
      icon: <FaChartLine />,
      stat: `${stats?.tests ?? 0} tests`,
      link: "/trainer/assignments",
    },
  ];

  return (
    <>
      <TrainerNavbar />

      <div className="page-container trainer-page">
        <header className="trainer-screen-header">
          <div className="trainer-screen-icon">
            <FaLaptop />
          </div>
          <div>
            <h1>Workspace</h1>
            <p>Your central hub for training and placements</p>
          </div>
        </header>

        {error && <div className="trainer-alert error">{error}</div>}

        <section className="trainer-workspace-grid">
          {workspaceCards.map((card) => (
            <Link to={card.link} key={card.title} className="trainer-workspace-card">
              <div className="trainer-workspace-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <span className="trainer-workspace-stat">{card.stat}</span>
            </Link>
          ))}
        </section>

        <section className="trainer-panel">
          <h2><FaBriefcase /> Placement Opportunities</h2>
          <div className="trainer-placement-list">
            {jobs.length ? jobs.map((job) => (
              <article className="trainer-placement-card" key={job._id || job.company}>
                <div>
                  <h3>{job.company || job.title}</h3>
                  <p>{job.role || job.description}</p>
                  <span>{job.location || "Remote"}</span>
                </div>
                <span className="trainer-tag open">Open</span>
              </article>
            )) : (
              <>
                <article className="trainer-placement-card">
                  <div>
                    <h3>TCS</h3>
                    <p>React Developer</p>
                    <span>Hyderabad</span>
                  </div>
                  <span className="trainer-tag open">Open</span>
                </article>
                <article className="trainer-placement-card">
                  <div>
                    <h3>Infosys</h3>
                    <p>MERN Developer</p>
                    <span>Bangalore</span>
                  </div>
                  <span className="trainer-tag open">Open</span>
                </article>
              </>
            )}
          </div>
        </section>
      </div>

      <TrainerBottomNav />
    </>
  );
}

export default TrainerWorkspace;
