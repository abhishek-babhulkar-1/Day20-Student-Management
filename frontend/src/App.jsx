
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/students/";

const emptyForm = {
  name: "",
  email: "",
  age: "",
  course: "",
  phone: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // GET: Fetch all students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setStudents(response.data);
      setError("");
    } catch (err) {
      setError("Unable to connect to server. Check Django.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // POST / PUT: Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    const data = {
      ...form,
      age: Number(form.age),
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}${editingId}/`, data);
        setMessage("Student updated successfully!");
      } else {
        await axios.post(API_URL, data);
        setMessage("Student added successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchStudents();
    } catch (err) {
      const details = err.response?.data;
      setError(
        details
          ? Object.entries(details)
              .map(([key, value]) => `${key}: ${value}`)
              .join(" | ")
          : "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setEditingId(student.id);

    setForm({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course,
      phone: student.phone,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE: Remove student
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}${id}/`);
      setMessage("Student deleted successfully!");
      await fetchStudents();

      if (editingId === id) {
        cancelEdit();
      }
    } catch (err) {
      setError("Unable to delete student.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const filteredStudents = students.filter((student) =>
    [student.name, student.email, student.course]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>StudentHub</h2>
            <span>Management System</span>
          </div>
        </div>

        <p className="menu-heading">MENU</p>

        <div className="menu-item active">
          <span>▦</span> Dashboard
        </div>

        <div className="menu-item">
          <span>♙</span> Students
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <small>Dashboard User</small>
          </div>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Student Dashboard</h1>
            <p>Manage your students in one place.</p>
          </div>

          <div className="top-profile">
            <span>●</span> Admin
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">♙</div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <small>Registered students</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">▣</div>
            <p>Total Courses</p>
            <h2>
              {new Set(students.map((s) => s.course)).size}
            </h2>
            <small>Different courses</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Active Records</p>
            <h2>{students.length}</h2>
            <small>Available records</small>
          </div>

        </section>

        {/* Messages */}
        {message && (
          <div className="success-message">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Student Form */}
        <section className="panel">

          <div className="panel-heading">
            <div>
              <h2>
                {editingId ? "Update Student" : "Add New Student"}
              </h2>
              <p>
                {editingId
                  ? "Update the student's information."
                  : "Enter details to register a new student."}
              </p>
            </div>

            {editingId && (
              <button className="cancel-btn" onClick={cancelEdit}>
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="student-form">

            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                placeholder="Enter age"
                value={form.age}
                onChange={handleChange}
                min="1"
                max="120"
                required
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                required
              >
                <option value="">Select course</option>
                <option value="BCA">BCA</option>
                <option value="BBA">BBA</option>
                <option value="BSc">BSc</option>
                <option value="MCA">MCA</option>
                <option value="MBA">MBA</option>
                <option value="BTech">BTech</option>
              </select>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                maxLength={15}
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="submit-btn"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Student"
                    : "+ Add Student"}
              </button>
            </div>

          </form>
        </section>

        {/* Student Table */}
        <section className="panel">

          <div className="panel-heading table-heading">
            <div>
              <h2>Student Records</h2>
              <p>View and manage all registered students.</p>
            </div>

            <input
              className="search-input"
              type="search"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>STUDENT</th>
                  <th>EMAIL</th>
                  <th>AGE</th>
                  <th>COURSE</th>
                  <th>PHONE</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      Loading students...
                    </td>
                  </tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      No student records found.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>

                      <td>#{student.id}</td>

                      <td>
                        <div className="student-name">
                          <div className="student-avatar">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <strong>{student.name}</strong>
                        </div>
                      </td>

                      <td>{student.email}</td>

                      <td>{student.age}</td>

                      <td>
                        <span className="course-badge">
                          {student.course}
                        </span>
                      </td>

                      <td>{student.phone}</td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                            title="Edit student"
                          >
                            ✎
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                            title="Delete student"
                          >
                            🗑
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))
                )}

              </tbody>
            </table>
          </div>

          <div className="table-footer">
            Showing {filteredStudents.length} of {students.length} students
          </div>

        </section>

        <footer className="footer">
          StudentHub © 2026 | Built with React, Django & PostgreSQL
        </footer>

      </main>
    </div>
  );
}

export default App;
