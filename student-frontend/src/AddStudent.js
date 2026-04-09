import React, { useEffect, useState } from "react";
import axios from "axios";

const initialStudent = {
  name: "",
  email: "",
  course: ""
};

function AddStudent({ editingStudent, setEditingStudent, fetchStudents }) {
  const [student, setStudent] = useState(initialStudent);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setStudent({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course
      });
      setMessage("");
      return;
    }

    setStudent(initialStudent);
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setStudent(initialStudent);
    setEditingStudent(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingStudent) {
        await axios.put(`http://localhost:8080/students/${editingStudent.id}`, student);
        setMessage("Student updated successfully.");
      } else {
        await axios.post("http://localhost:8080/students", student);
        setMessage("Student added successfully.");
      }

      resetForm();
      await fetchStudents();
    } catch (err) {
      setMessage("Request failed. Check that the backend is running and the form is valid.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>{editingStudent ? "Update Student" : "Add Student"}</h2>
        <p>Manage name, email, and course details here.</p>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <label>
          <span>Name</span>
          <input
            name="name"
            placeholder="Enter full name"
            value={student.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={student.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>Course</span>
          <input
            name="course"
            placeholder="Enter course name"
            value={student.course}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-actions">
          <button className="primary-btn" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : editingStudent ? "Update Student" : "Add Student"}
          </button>

          {editingStudent ? (
            <button className="secondary-btn" type="button" onClick={resetForm}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      {message ? <p className="form-message">{message}</p> : null}
    </section>
  );
}

export default AddStudent;
