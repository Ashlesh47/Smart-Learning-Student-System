import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import API, { getApiErrorMessage } from "../services/api";
import { AuthContext } from "../context/AuthContextValue";
import { hasCourseMedia } from "../utils/courseMedia";
import { openResourceLink } from "../utils/openResourceLink";
import {
  FaReact,
  FaJava,
  FaPython,
  FaPlay,
  FaLayerGroup,
  FaBook,
  FaUserTie,
} from "react-icons/fa";

const tones = ["cyan", "orange", "violet"];
const levels = ["Beginner", "Intermediate", "Advanced"];

function getCourseIcon(title = "") {
  const t = title.toLowerCase();
  if (t.includes("react") || t.includes("mern") || t.includes("node")) return <FaReact />;
  if (t.includes("java")) return <FaJava />;
  if (t.includes("python")) return <FaPython />;
  return <FaBook />;
}

function Courses() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load courses"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const isEnrolled = (course) =>
    course.students?.some((s) => (s._id || s).toString() === user?._id?.toString());

  const handleEnroll = async (courseId) => {
    setEnrollingId(courseId);
    setMessage("");
    setError("");

    try {
      await API.post(`/courses/enroll/${courseId}`);
      setMessage("Enrolled successfully! Course added to your list.");
      await loadCourses();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to enroll"));
    } finally {
      setEnrollingId(null);
    }
  };

  return (
    <>
      <Navbar />

      <div className="page-container screen-courses">
        <header className="screen-header tone-cyan">
          <div className="screen-header-icon">
            <FaLayerGroup />
          </div>
          <div>
            <h1>Courses</h1>
            <p>Courses added by trainers — enroll to start learning</p>
          </div>
          <div className="screen-header-stat">
            <strong>{courses.length}</strong>
            <span>Available</span>
          </div>
        </header>

        {message && <div className="trainer-alert success">{message}</div>}
        {error && <div className="trainer-alert error">{error}</div>}

        {loading ? (
          <p className="trainer-empty">Loading courses...</p>
        ) : (
          <div className="course-grid">
            {courses.map((course, index) => {
              const enrolled = isEnrolled(course);
              const progress = enrolled ? 15 : 0;
              const tone = tones[index % tones.length];
              const level = levels[index % levels.length];

              return (
                <article className={`course-card tone-${tone}`} key={course._id}>
                  <div className="course-card-top">
                    <div className="course-icon-wrap">{getCourseIcon(course.title)}</div>
                    <span className="course-level">{level}</span>
                  </div>

                  <h3>{course.title}</h3>
                  <p className="course-desc">{course.description || "No description"}</p>

                  <p className="course-trainer">
                    <FaUserTie /> Trainer: {course.trainer?.name || "Unknown"}
                  </p>

                  <div className="course-meta">
                    <span>{course.students?.length || 0} enrolled</span>
                    <span>{enrolled ? `${progress}% started` : "Not enrolled"}</span>
                  </div>

                  <div className="course-progress">
                    <div className="course-progress-bar" style={{ width: `${progress}%` }} />
                  </div>

                  {enrolled ? (
                    <button
                      type="button"
                      className="course-btn"
                      onClick={() => {
                        if (!hasCourseMedia(course)) {
                          openResourceLink(
                            null,
                            course.trainer?.name || "your trainer",
                            navigate
                          );
                          return;
                        }
                        navigate(`/courses/${course._id}/learn`);
                      }}
                    >
                      <FaPlay /> Enrolled — Start Learning
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="course-btn"
                      disabled={enrollingId === course._id}
                      onClick={() => handleEnroll(course._id)}
                    >
                      <FaPlay /> {enrollingId === course._id ? "Enrolling..." : "Enroll Now"}
                    </button>
                  )}
                </article>
              );
            })}

            {!courses.length && (
              <p className="trainer-empty">
                No courses yet. Your trainer will add courses here.
              </p>
            )}
          </div>
        )}
      </div>

      <BottomNav />
    </>
  );
}

export default Courses;
