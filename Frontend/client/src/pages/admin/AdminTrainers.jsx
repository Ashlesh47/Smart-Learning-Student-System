import { useEffect, useState } from "react";
import AdminNavbar from "../../components/AdminNavbar";
import AdminBottomNav from "../../components/AdminBottomNav";
import API, { getApiErrorMessage } from "../../services/api";
import { FaChalkboardTeacher, FaUserPlus, FaTrash } from "react-icons/fa";

function AdminTrainers() {
  const [trainers, setTrainers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadTrainers = async () => {
    try {
      const res = await API.get("/admin/trainers");
      setTrainers(res.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load trainers"));
    }
  };

  useEffect(() => {
    loadTrainers();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await API.post("/admin/trainers", form);
      setMessage("Trainer added successfully");
      setForm({ name: "", email: "", password: "" });
      setShowForm(false);
      await loadTrainers();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to add trainer"));
    } finally {
      setLoading(false);
    }
  };

  const removeTrainer = async (id) => {
    if (!window.confirm("Remove this trainer from the system?")) return;

    try {
      await API.delete(`/admin/trainers/${id}`);
      setMessage("Trainer removed");
      await loadTrainers();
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
            <FaChalkboardTeacher />
          </div>
          <div>
            <h1>Trainers</h1>
            <p>Add and remove trainer accounts</p>
          </div>
          <button type="button" className="admin-btn primary" onClick={() => setShowForm(!showForm)}>
            <FaUserPlus /> Add Trainer
          </button>
        </header>

        {message && <div className="admin-alert success">{message}</div>}
        {error && <div className="admin-alert error">{error}</div>}

        {showForm && (
          <form className="admin-form-card" onSubmit={handleAdd}>
            <h3>Add New Trainer</h3>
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
              {loading ? "Saving..." : "Save Trainer"}
            </button>
          </form>
        )}

        <div className="admin-user-list">
          {trainers.map((trainer) => (
            <article className="admin-user-card" key={trainer._id}>
              <div className="admin-user-avatar">
                {trainer.name?.charAt(0).toUpperCase()}
              </div>
              <div className="admin-user-info">
                <h3>{trainer.name}</h3>
                <p>{trainer.email}</p>
                <span className={`admin-status-badge ${trainer.status || "active"}`}>
                  {trainer.status || "active"} · trainer
                </span>
                <p className="admin-joined">
                  Joined {new Date(trainer.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="admin-user-actions">
                <button
                  type="button"
                  className="admin-btn small danger"
                  onClick={() => removeTrainer(trainer._id)}
                >
                  <FaTrash /> Remove
                </button>
              </div>
            </article>
          ))}

          {!trainers.length && (
            <p className="admin-empty">No trainers yet. Add your first trainer.</p>
          )}
        </div>
      </div>

      <AdminBottomNav />
    </>
  );
}

export default AdminTrainers;
