import React, { useState } from "react";
import axios from "axios";

function StudentList({ students, loading, fetchStudents, setEditingStudent }) {
  const [actionMessage, setActionMessage] = useState("");

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`);
      setActionMessage("Student deleted successfully.");
      await fetchStudents();
    } catch (err) {
      setActionMessage("Delete failed. Please try again.");
    }
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Student List</h2>
        <p>All saved students are listed below.</p>
      </div>

      {actionMessage ? <p className="form-message">{actionMessage}</p> : null}

      {loading ? (
        <div className="empty-state">Loading students...</div>
      ) : students.length === 0 ? (
        <div className="empty-state">No student records found yet.</div>
      ) : (
        <div className="table-wrap">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td className="action-cell">
                    <button
                      className="secondary-btn"
                      type="button"
                      onClick={() => setEditingStudent(student)}
                    >
                      Update
                    </button>
                    <button
                      className="danger-btn"
                      type="button"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
