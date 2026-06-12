import { useEffect, useState } from "react";
import AdminNavbar from "../../components/AdminNavbar";
import AdminBottomNav from "../../components/AdminBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import { FaUserGraduate, FaUserPlus, FaBan, FaCheck, FaTrash } from "react-icons/fa";

function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadStudents = async () => {
    try {
      const res = await API.get("/admin/students");
      setStudents(res.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load students"));
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await API.post("/admin/students", form);
      setMessage("Student added successfully");
      setForm({ name: "", email: "", password: "" });
      setShowForm(false);
      await loadStudents();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to add student"));
    } finally {
      setLoading(false);
    }
  };

  const toggleBlock = async (student) => {
    const status = student.status === "blocked" ? "active" : "blocked";
    try {
      await API.put(`/admin/students/${student._id}/status`, { status });
      setMessage(status === "blocked" ? "Student blocked" : "Student unblocked");
      await loadStudents();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const removeStudent = async (id) => {
    if (!window.confirm("Remove this student from the system?")) return;

    try {
      await API.delete(`/admin/students/${id}`);
      setMessage("Student removed");
      await loadStudents();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  return (
    <>
      <AdminNavbar />

      <div className="page-container admin-page">
        <header className="admin-screen-header">
          <div className="admin-screen-icon">
            <FaUserGraduate />
          </div>
          <div>
            <h1>Students</h1>
            <p>Add, block, and remove student accounts</p>
          </div>
          <button type="button" className="admin-btn primary" onClick={() => setShowForm(!showForm)}>
            <FaUserPlus /> Add Student
          </button>
        </header>

        {message && <div className="admin-alert success">{message}</div>}
        {error && <div className="admin-alert error">{error}</div>}

        {showForm && (
          <form className="admin-form-card" onSubmit={handleAdd}>
            <h3>Add New Student</h3>
            <div className="admin-form-grid">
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
            <button type="submit" disabled={loading} className="admin-btn primary">
              {loading ? "Saving..." : "Save Student"}
            </button>
          </form>
        )}

        <div className="admin-user-list">
          {students.map((student) => (
            <article className="admin-user-card" key={student._id}>
              <div className="admin-user-avatar">
                {student.name?.charAt(0).toUpperCase()}
              </div>
              <div className="admin-user-info">
                <h3>{student.name}</h3>
                <p>{student.email}</p>
                <span className={`admin-status-badge ${student.status || "active"}`}>
                  {student.status || "active"} · student
                </span>
                <p className="admin-joined">
                  Joined {new Date(student.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="admin-user-actions">
                <button
                  type="button"
                  className={`admin-btn small ${student.status === "blocked" ? "success" : "warn"}`}
                  onClick={() => toggleBlock(student)}
                >
                  {student.status === "blocked" ? <><FaCheck /> Unblock</> : <><FaBan /> Block</>}
                </button>
                <button
                  type="button"
                  className="admin-btn small danger"
                  onClick={() => removeStudent(student._id)}
                >
                  <FaTrash /> Remove
                </button>
              </div>
            </article>
          ))}

          {!students.length && (
            <p className="admin-empty">No students yet. Add your first student.</p>
          )}
        </div>
      </div>

      <AdminBottomNav />
    </>
  );
}

export default AdminStudents;
