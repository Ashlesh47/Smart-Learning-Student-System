import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import API, { getApiErrorMessage } from "../services/api";
import { AuthContext } from "../context/AuthContextValue";
import { openResourceLink } from "../utils/openResourceLink";
import {
  FaClipboardList,
  FaCalendarAlt,
  FaUpload,
  FaHourglassHalf,
  FaFlask,
} from "react-icons/fa";

function getAssignmentStatus(assignment, userId) {
  const submitted = assignment.submissions?.some(
    (s) => (s.student?._id || s.student)?.toString() === userId?.toString()
  );
  return submitted ? "submitted" : "pending";
}

function Assignments() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [tab, setTab] = useState("assignments");
  const [assignments, setAssignments] = useState([]);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [assignmentsRes, testsRes] = await Promise.all([
        API.get("/assignments"),
        API.get("/tests"),
      ]);
      setAssignments(assignmentsRes.data);
      setTests(testsRes.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load assignments and tests"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const assignmentItems = assignments.map((item) => ({
    ...item,
    status: getAssignmentStatus(item, user?._id),
    trainerName: item.course?.trainer?.name || "your trainer",
  }));

  const pending = assignmentItems.filter((a) => a.status === "pending").length;
  const submitted = assignmentItems.filter((a) => a.status === "submitted").length;

  const openLink = (link, trainerName) => {
    openResourceLink(link, trainerName, navigate);
  };

  return (
    <>
      <Navbar />

      <div className="page-container screen-assignments">
        <header className="screen-header tone-amber">
          <div className="screen-header-icon">
            <FaClipboardList />
          </div>
          <div>
            <h1>Assignments & Tests</h1>
            <p>Submit work and take tests via your trainer&apos;s links</p>
          </div>
        </header>

        <div className="trainer-tabs student-tabs">
          <button
            type="button"
            className={`trainer-tab ${tab === "assignments" ? "active" : ""}`}
            onClick={() => setTab("assignments")}
          >
            <FaClipboardList /> Assignments
          </button>
          <button
            type="button"
            className={`trainer-tab ${tab === "tests" ? "active" : ""}`}
            onClick={() => setTab("tests")}
          >
            <FaFlask /> Tests
          </button>
        </div>

        {error && <div className="trainer-alert error">{error}</div>}

        {tab === "assignments" && (
          <>
            <div className="assign-summary">
              <div className="assign-summary-card">
                <FaHourglassHalf />
                <div>
                  <strong>{pending}</strong>
                  <span>Pending</span>
                </div>
              </div>
              <div className="assign-summary-card submitted">
                <FaUpload />
                <div>
                  <strong>{submitted}</strong>
                  <span>Submitted</span>
                </div>
              </div>
            </div>

            {loading ? (
              <p className="trainer-empty">Loading assignments...</p>
            ) : (
              <div className="assign-list">
                {assignmentItems.map((item) => (
                  <article className={`assign-card status-${item.status}`} key={item._id}>
                    <div className="assign-card-main">
                      <div className="assign-icon">
                        <FaClipboardList />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p className="assign-course">{item.course?.title || "General"}</p>
                        {item.description && (
                          <p className="assign-course">{item.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="assign-card-actions">
                      <span className={`assign-status ${item.status}`}>
                        {item.status === "submitted" ? "Submitted" : "Pending"}
                      </span>
                      <button
                        type="button"
                        className="assign-btn"
                        onClick={() => openLink(item.link, item.trainerName)}
                      >
                        {item.status === "submitted" ? "View" : "Submit"}
                      </button>
                    </div>
                  </article>
                ))}

                {!assignmentItems.length && (
                  <p className="trainer-empty">No assignments yet. Check back later.</p>
                )}
              </div>
            )}
          </>
        )}

        {tab === "tests" && (
          <>
            {loading ? (
              <p className="trainer-empty">Loading tests...</p>
            ) : (
              <div className="assign-list">
                {tests.map((test) => (
                  <article className="assign-card status-pending" key={test._id}>
                    <div className="assign-card-main">
                      <div className="assign-icon">
                        <FaFlask />
                      </div>
                      <div>
                        <h3>{test.title}</h3>
                        <p className="assign-course">{test.course?.title || "General test"}</p>
                        {test.description && (
                          <p className="assign-course">{test.description}</p>
                        )}
                        <p className="assign-due">
                          <FaCalendarAlt />
                          {test.duration} mins · {test.totalMarks} marks
                          {test.dueDate &&
                            ` · Due ${new Date(test.dueDate).toLocaleDateString()}`}
                        </p>
                      </div>
                    </div>

                    <div className="assign-card-actions">
                      <span className="assign-status pending">Test</span>
                      <button
                        type="button"
                        className="assign-btn"
                        onClick={() =>
                          openLink(test.link, test.trainer?.name || "your trainer")
                        }
                      >
                        Start Test
                      </button>
                    </div>
                  </article>
                ))}

                {!tests.length && (
                  <p className="trainer-empty">No tests yet. Check back later.</p>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <BottomNav />
    </>
  );
}

export default Assignments;
