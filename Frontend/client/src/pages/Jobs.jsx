import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import { FaBriefcase, FaMapMarkerAlt, FaBuilding, FaExternalLinkAlt } from "react-icons/fa";

function Jobs() {
  const jobs = [
    {
      company: "TCS",
      role: "React Developer",
      location: "Hyderabad",
      type: "Full-time",
      package: "6 LPA",
      tone: "emerald",
    },
    {
      company: "Infosys",
      role: "MERN Developer",
      location: "Bangalore",
      type: "Internship",
      package: "25k/mo",
      tone: "blue",
    },
    {
      company: "Wipro",
      role: "Frontend Developer",
      location: "Chennai",
      type: "Full-time",
      package: "5.5 LPA",
      tone: "violet",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="page-container screen-jobs">
        <header className="screen-header tone-emerald">
          <div className="screen-header-icon">
            <FaBriefcase />
          </div>
          <div>
            <h1>Placement Opportunities</h1>
            <p>Discover roles and apply for your dream career</p>
          </div>
          <div className="screen-header-stat">
            <strong>{jobs.length}</strong>
            <span>Openings</span>
          </div>
        </header>

        <div className="job-grid">
          {jobs.map((job) => (
            <article className={`job-card tone-${job.tone}`} key={job.company}>
              <div className="job-card-header">
                <div className="job-company-logo">
                  <FaBuilding />
                </div>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </div>
              </div>

              <div className="job-tags">
                <span>
                  <FaMapMarkerAlt /> {job.location}
                </span>
                <span>{job.type}</span>
                <span className="job-salary">{job.package}</span>
              </div>

              <button type="button" className="job-btn">
                Apply Now <FaExternalLinkAlt />
              </button>
            </article>
          ))}
        </div>
      </div>

      <BottomNav />
    </>
  );
}

export default Jobs;
