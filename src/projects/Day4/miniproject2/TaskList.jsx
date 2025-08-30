import React from "react";
import "./TaskList.css";

function TaskList({ tasks }) {
  return (
    <div className="task-container">
      <h2>My Tasks</h2>
      <ul className="task-list">
        {tasks && tasks.length > 0 ? (
          tasks.map((task, index) => <li key={index}>{task}</li>)
        ) : (
          <p>No tasks available</p>
        )}
      </ul>
    </div>
  );
}

export default TaskList;
