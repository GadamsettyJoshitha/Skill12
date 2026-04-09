import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8080/students");
      setStudents(response.data);
      setError("");
    } catch (err) {
      setError("Unable to connect to the backend. Start Spring Boot on port 8080.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="app-shell">
      <main className="app-card">
        <section className="hero">
          <p className="eyebrow">Student CRUD Dashboard</p>
          <h1>Student Management System</h1>
          <p className="hero-copy">
            Add, update, view, and remove student records from a single screen.
          </p>
        </section>

        {error ? <div className="status-banner error-banner">{error}</div> : null}

        <div className="content-grid">
          <AddStudent
            editingStudent={editingStudent}
            setEditingStudent={setEditingStudent}
            fetchStudents={fetchStudents}
          />
          <StudentList
            students={students}
            loading={loading}
            fetchStudents={fetchStudents}
            setEditingStudent={setEditingStudent}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
