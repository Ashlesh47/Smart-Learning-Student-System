import { useEffect, useState } from "react";
import TrainerNavbar from "../../components/TrainerNavbar";
import TrainerBottomNav from "../../components/TrainerBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import { FaClipboardList, FaFlask, FaPlus } from "react-icons/fa";

function TrainerAssignments() {
  const [tab, setTab] = useState("assignments");
  const [assignments, setAssignments] = useState([]);
  const [tests, setTests] = useState([]);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [assignForm, setAssignForm] = useState({ title: "", description: "", course: "", link: "" });
  const [testForm, setTestForm] = useState({
    title: "",
    description: "",
    course: "",
    link: "",
    duration: 60,
    totalMarks: 100,
    dueDate: "",
  });

  const loadData = async () => {
    try {
      const [a, t, c] = await Promise.all([
        API.get("/assignments"),
        API.get("/tests"),
        API.get("/courses"),
      ]);
      setAssignments(a.data);
      setTests(t.data);
      setCourses(c.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load from database"));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createAssignment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await API.post("/assignments", assignForm);
      setMessage("Assignment saved to database");
      setAssignForm({ title: "", description: "", course: "", link: "" });
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const createTest = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await API.post("/tests", testForm);
      setMessage("Test saved to database");
      setTestForm({
        title: "",
        description: "",
        course: "",
        link: "",
        duration: 60,
        totalMarks: 100,
        dueDate: "",
      });
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const deleteTest = async (id) => {
    if (!window.confirm("Delete this test?")) return;
    try {
      await API.delete(`/tests/${id}`);
      loadData();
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
            <FaClipboardList />
          </div>
          <div>
            <h1>Tasks & Tests</h1>
            <p>Create assignments and tests for your students</p>
          </div>
        </header>

        {message && <div className="trainer-alert success">{message}</div>}
        {error && <div className="trainer-alert error">{error}</div>}

        <div className="trainer-tabs">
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

        {tab === "assignments" && (
          <>
            <form className="trainer-form-card" onSubmit={createAssignment}>
              <h3><FaPlus /> New Assignment</h3>
              <input
                placeholder="Assignment title"
                value={assignForm.title}
                required
                onChange={(e) => setAssignForm({ ...assignForm, title: e.target.value })}
              />
              <textarea
                placeholder="Description"
                value={assignForm.description}
                rows={2}
                onChange={(e) => setAssignForm({ ...assignForm, description: e.target.value })}
              />
              <select
                value={assignForm.course}
                required
                onChange={(e) => setAssignForm({ ...assignForm, course: e.target.value })}
              >
                <option value="">Select course</option>
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>{c.title}</option>
                ))}
              </select>
              <input
                placeholder="Paste your link"
                value={assignForm.link}
                onChange={(e) => setAssignForm({ ...assignForm, link: e.target.value })}
              />
              <button type="submit" disabled={loading} className="trainer-btn primary">
                Create Assignment
              </button>
            </form>

            <div className="trainer-task-list">
              {assignments.map((item) => (
                <article className="trainer-task-card" key={item._id}>
                  <h3>{item.title}</h3>
                  <p>{item.description || "No description"}</p>
                  <span className="trainer-tag">Course: {item.course?.title || "N/A"}</span>
                  <span className="trainer-tag">Submissions: {item.submissions?.length || 0}</span>
                </article>
              ))}
              {!assignments.length && <p className="trainer-empty">No assignments yet</p>}
            </div>
          </>
        )}

        {tab === "tests" && (
          <>
            <form className="trainer-form-card" onSubmit={createTest}>
              <h3><FaFlask /> New Test</h3>
              <input
                placeholder="Test title"
                value={testForm.title}
                required
                onChange={(e) => setTestForm({ ...testForm, title: e.target.value })}
              />
              <textarea
                placeholder="Test instructions"
                value={testForm.description}
                rows={2}
                onChange={(e) => setTestForm({ ...testForm, description: e.target.value })}
              />
              <select
                value={testForm.course}
                onChange={(e) => setTestForm({ ...testForm, course: e.target.value })}
              >
                <option value="">Select course (optional)</option>
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>{c.title}</option>
                ))}
              </select>
              <input
                placeholder="Paste your link"
                value={testForm.link}
                onChange={(e) => setTestForm({ ...testForm, link: e.target.value })}
              />
              <div className="trainer-form-grid">
                <input
                  type="number"
                  placeholder="Duration (mins)"
                  value={testForm.duration}
                  min={1}
                  onChange={(e) => setTestForm({ ...testForm, duration: Number(e.target.value) })}
                />
                <input
                  type="number"
                  placeholder="Total marks"
                  value={testForm.totalMarks}
                  min={1}
                  onChange={(e) => setTestForm({ ...testForm, totalMarks: Number(e.target.value) })}
                />
                <input
                  type="date"
                  value={testForm.dueDate}
                  onChange={(e) => setTestForm({ ...testForm, dueDate: e.target.value })}
                />
              </div>
              <button type="submit" disabled={loading} className="trainer-btn primary">
                Create Test
              </button>
            </form>

            <div className="trainer-task-list">
              {tests.map((test) => (
                <article className="trainer-task-card test" key={test._id}>
                  <div className="trainer-task-top">
                    <h3>{test.title}</h3>
                    <button type="button" className="trainer-btn small danger" onClick={() => deleteTest(test._id)}>
                      Delete
                    </button>
                  </div>
                  <p>{test.description || "No instructions"}</p>
                  <div className="trainer-task-tags">
                    <span className="trainer-tag">{test.duration} mins</span>
                    <span className="trainer-tag">{test.totalMarks} marks</span>
                    {test.dueDate && (
                      <span className="trainer-tag">Due: {new Date(test.dueDate).toLocaleDateString()}</span>
                    )}
                  </div>
                </article>
              ))}
              {!tests.length && <p className="trainer-empty">No tests yet</p>}
            </div>
          </>
        )}
      </div>

      <TrainerBottomNav />
    </>
  );
}

export default TrainerAssignments;
