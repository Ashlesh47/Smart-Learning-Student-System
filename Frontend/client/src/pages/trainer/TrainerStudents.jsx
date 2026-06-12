import { useEffect, useState } from "react";
import TrainerNavbar from "../../components/TrainerNavbar";
import TrainerBottomNav from "../../components/TrainerBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import { FaUserGraduate, FaChalkboardTeacher, FaUserPlus, FaBan, FaCheck, FaTrash } from "react-icons/fa";

function TrainerStudents() {
  const [tab, setTab] = useState("students");
  const [students, setStudents] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      const [studentsRes, trainersRes] = await Promise.all([
        API.get("/trainer/students"),
        API.get("/trainer/trainers"),
      ]);
      setStudents(studentsRes.data);
      setTrainers(trainersRes.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load accounts from database"));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await API.post("/trainer/students", form);
      setMessage("Student added and saved to database");
      setForm({ name: "", email: "", password: "" });
      setShowForm(false);
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to add student"));
    } finally {
      setLoading(false);
    }
  };

  const toggleBlock = async (student) => {
    const status = student.status === "blocked" ? "active" : "blocked";
    try {
      await API.put(`/trainer/students/${student._id}/status`, { status });
      setMessage(status === "blocked" ? "Student blocked" : "Student unblocked");
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const removeStudent = async (id) => {
    if (!window.confirm("Remove this student from the database?")) return;

    try {
      await API.delete(`/trainer/students/${id}`);
      setMessage("Student removed from database");
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const users = tab === "students" ? students : trainers;

  return (
    <>
      <TrainerNavbar />

      <div className="page-container trainer-page">
        <header className="trainer-screen-header">
          <div className="trainer-screen-icon">
            <FaUserGraduate />
          </div>
          <div>
            <h1>Accounts</h1>
            <p>Live data from MongoDB — students & trainers</p>
          </div>
          {tab === "students" && (
            <button type="button" className="trainer-btn primary" onClick={() => setShowForm(!showForm)}>
              <FaUserPlus /> Add Student
            </button>
          )}
        </header>

        <div className="trainer-tabs">
          <button
            type="button"
            className={`trainer-tab ${tab === "students" ? "active" : ""}`}
            onClick={() => setTab("students")}
          >
            <FaUserGraduate /> Students ({students.length})
          </button>
          <button
            type="button"
            className={`trainer-tab ${tab === "trainers" ? "active" : ""}`}
            onClick={() => setTab("trainers")}
          >
            <FaChalkboardTeacher /> Trainers ({trainers.length})
          </button>
        </div>

        {message && <div className="trainer-alert success">{message}</div>}
        {error && <div className="trainer-alert error">{error}</div>}

        {showForm && tab === "students" && (
          <form className="trainer-form-card" onSubmit={handleAdd}>
            <h3>Add New Student</h3>
            <div className="trainer-form-grid">
              <input
                placeholder="Full name"
                value={form.name}
                required
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email address"
                value={form.email}
                required
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="password"
                placeholder="Password (min 6 chars)"
                value={form.password}
                required
                minLength={6}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button type="submit" disabled={loading} className="trainer-btn primary">
              {loading ? "Saving..." : "Save to Database"}
            </button>
          </form>
        )}

        <div className="trainer-student-list">
          {users.map((user) => (
            <article className="trainer-student-card" key={user._id}>
              <div className="trainer-student-avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="trainer-student-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <span className={`trainer-status-badge ${user.status || "active"}`}>
                  {user.status || "active"} · {user.role}
                </span>
                <p className="trainer-joined">
                  Joined {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
              {tab === "students" && (
                <div className="trainer-student-actions">
                  <button
                    type="button"
                    className={`trainer-btn small ${user.status === "blocked" ? "success" : "warn"}`}
                    onClick={() => toggleBlock(user)}
                  >
                    {user.status === "blocked" ? <><FaCheck /> Unblock</> : <><FaBan /> Block</>}
                  </button>
                  <button
                    type="button"
                    className="trainer-btn small danger"
                    onClick={() => removeStudent(user._id)}
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              )}
            </article>
          ))}

          {!users.length && (
            <p className="trainer-empty">
              No {tab} in database yet.
              {tab === "students" && " Click Add Student to create one."}
            </p>
          )}
        </div>
      </div>

      <TrainerBottomNav />
    </>
  );
}

export default TrainerStudents;
