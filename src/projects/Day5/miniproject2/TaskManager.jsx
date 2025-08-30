import React, { useState } from "react";
import "./TaskManager.css";

function TaskManager({ initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);

  // Toggle task completion
  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div className="task-manager">
      <h2>Task Manager</h2>
      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className={task.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(index)}
            />
            {task.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
