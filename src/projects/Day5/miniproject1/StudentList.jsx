import React from "react";
import "./StudentList.css";

function StudentList({ students }) {
  return (
    <div className="student-container">
      <h2>Student List</h2>
      <ul className="student-list">
        {students.map((student, index) => (
          <li
            key={index}
            className={student.marks > 50 ? "highlight" : ""}
          >
            {student.name} - {student.marks} marks
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
