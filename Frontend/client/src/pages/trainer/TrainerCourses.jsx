import { useEffect, useState } from "react";
import TrainerNavbar from "../../components/TrainerNavbar";
import TrainerBottomNav from "../../components/TrainerBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import {
  FaBook,
  FaChevronDown,
  FaChevronUp,
  FaEnvelope,
  FaLink,
  FaPlus,
  FaTrash,
  FaUpload,
  FaUserGraduate,
  FaUsers,
  FaVideo,
} from "react-icons/fa";

const emptyForm = {
  title: "",
  description: "",
  mediaType: "link",
  link: "",
  video: null,
};

function TrainerCourses() {
  const [tab, setTab] = useState("courses");
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [expandedCourseId, setExpandedCourseId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const totalEnrollments = courses.reduce(
    (sum, course) => sum + (course.students?.length || 0),
    0
  );

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load courses from database"));
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (form.mediaType === "link" && !form.link.trim()) {
      setError("Paste a YouTube or course link, or switch to Upload Video");
      setLoading(false);
      return;
    }

    if (form.mediaType === "upload" && !form.video) {
      setError("Please select a video file to upload");
      setLoading(false);
      return;
    }

    try {
      const payload = new FormData();
      payload.append("title", form.title);
      payload.append("description", form.description);
      payload.append("mediaType", form.mediaType);

      if (form.mediaType === "link") {
        payload.append("link", form.link.trim());
      } else {
        payload.append("video", form.video);
      }

      await API.post("/courses", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Course saved to database");
      setForm(emptyForm);
      setShowForm(false);
      await loadCourses();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to create course"));
    } finally {
      setLoading(false);
    }
  };

  const toggleEnrollments = (courseId) => {
    setExpandedCourseId((current) => (current === courseId ? null : courseId));
  };

  const renderEnrollmentList = (students, emptyText) => {
    if (!students?.length) {
      return <p className="course-enrollment-empty">{emptyText}</p>;
    }

    return (
      <ul className="course-enrollment-list">
        {students.map((student) => (
          <li className="course-enrollment-item" key={student._id}>
            <div className="trainer-student-avatar small">
              {student.name?.charAt(0).toUpperCase() || "?"}
            </div>
            <div className="course-enrollment-info">
              <strong>{student.name || "Unknown"}</strong>
              <span><FaEnvelope /> {student.email || "No email"}</span>
            </div>
            <span className={`trainer-status-badge ${student.status || "active"}`}>
              {student.status || "active"}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await API.delete(`/courses/${id}`);
      loadCourses();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  return (
    <>
      <TrainerNavbar />

      <div className="page-container trainer-page">
        <header className="trainer-screen-header">
          <div className="trainer-screen-icon">
            <FaBook />
          </div>
          <div>
            <h1>Courses</h1>
            <p>Create training courses and manage enrollments</p>
          </div>
          {tab === "courses" && (
            <button type="button" className="trainer-btn primary" onClick={() => setShowForm(!showForm)}>
              <FaPlus /> Add Course
            </button>
          )}
        </header>

        <div className="trainer-enrollment-summary">
          <div>
            <strong>{courses.length}</strong>
            <span>Courses</span>
          </div>
          <div>
            <strong>{totalEnrollments}</strong>
            <span>Total registrations</span>
          </div>
        </div>

        <div className="trainer-tabs">
          <button
            type="button"
            className={`trainer-tab ${tab === "courses" ? "active" : ""}`}
            onClick={() => setTab("courses")}
          >
            <FaBook /> My Courses
          </button>
          <button
            type="button"
            className={`trainer-tab ${tab === "registrations" ? "active" : ""}`}
            onClick={() => setTab("registrations")}
          >
            <FaUserGraduate /> Student Registrations
          </button>
        </div>

        {message && <div className="trainer-alert success">{message}</div>}
        {error && <div className="trainer-alert error">{error}</div>}

        {tab === "courses" && showForm && (
          <form className="trainer-form-card" onSubmit={handleCreate}>
            <h3>Create New Course</h3>
            <input
              placeholder="Course title"
              value={form.title}
              required
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <textarea
              placeholder="Course description"
              value={form.description}
              rows={3}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <div className="course-media-section">
              <label className="course-media-label">Course media</label>
              <div className="trainer-tabs course-media-tabs">
                <button
                  type="button"
                  className={`trainer-tab ${form.mediaType === "link" ? "active" : ""}`}
                  onClick={() => setForm({ ...form, mediaType: "link", video: null })}
                >
                  <FaLink /> YouTube / Link
                </button>
                <button
                  type="button"
                  className={`trainer-tab ${form.mediaType === "upload" ? "active" : ""}`}
                  onClick={() => setForm({ ...form, mediaType: "upload", link: "" })}
                >
                  <FaUpload /> Upload Video
                </button>
              </div>

              {form.mediaType === "link" ? (
                <input
                  placeholder="Paste YouTube or course link"
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                />
              ) : (
                <label className="course-media-upload">
                  <FaVideo />
                  <span>{form.video ? form.video.name : "Choose video file (MP4, WebM — max 100MB)"}</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setForm({ ...form, video: e.target.files?.[0] || null })}
                  />
                </label>
              )}
            </div>

            <button type="submit" disabled={loading} className="trainer-btn primary">
              {loading ? "Creating..." : "Create Course"}
            </button>
          </form>
        )}

        {tab === "courses" && (
          <div className="trainer-course-grid">
            {courses.map((course) => {
              const enrolledCount = course.students?.length || 0;
              const isExpanded = expandedCourseId === course._id;

              return (
                <article className="trainer-course-card" key={course._id}>
                  <div className="trainer-course-top">
                    <FaBook />
                    <button type="button" className="trainer-icon-btn danger" onClick={() => handleDelete(course._id)}>
                      <FaTrash />
                    </button>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description || "No description"}</p>
                  <div className="trainer-course-meta">
                    <span><FaUsers /> {enrolledCount} registered</span>
                    <span>
                      {course.mediaType === "upload" ? (
                        <><FaVideo /> Uploaded video</>
                      ) : course.link ? (
                        <><FaLink /> Link added</>
                      ) : (
                        "No media"
                      )}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="trainer-btn small course-enrollment-toggle"
                    onClick={() => toggleEnrollments(course._id)}
                  >
                    <FaUserGraduate />
                    {isExpanded ? "Hide" : "View"} registered students
                    {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                  </button>

                  {isExpanded && (
                    <div className="course-enrollment-panel">
                      {renderEnrollmentList(
                        course.students,
                        "No students have registered for this course yet."
                      )}
                    </div>
                  )}
                </article>
              );
            })}

            {!courses.length && (
              <p className="trainer-empty">No courses yet. Create your first course.</p>
            )}
          </div>
        )}

        {tab === "registrations" && (
          <div className="course-registrations-page">
            {courses.map((course) => (
              <section className="course-registration-block" key={course._id}>
                <header className="course-registration-header">
                  <div>
                    <h3>{course.title}</h3>
                    <p>{course.description || "No description"}</p>
                  </div>
                  <span className="course-registration-count">
                    <FaUsers /> {course.students?.length || 0} registered
                  </span>
                </header>
                {renderEnrollmentList(
                  course.students,
                  "No students registered for this course yet."
                )}
              </section>
            ))}

            {!courses.length && (
              <p className="trainer-empty">No courses yet. Create a course to see registrations.</p>
            )}
          </div>
        )}
      </div>

      <TrainerBottomNav />
    </>
  );
}

export default TrainerCourses;
