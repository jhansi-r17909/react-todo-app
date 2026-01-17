import React from "react";

const TaskItem = ({ task, toggleTask, removeTask }) => {
  return (
    <li className="flex justify-between items-center border-b py-2">
      <span
        className={`cursor-pointer flex-1 ${
          task.completed ? "line-through text-gray-400" : ""
        }`}
        onClick={() => toggleTask(task.id)}
      >
        {task.text}
      </span>
      <button
        onClick={() => removeTask(task.id)}
        className="text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </li>
  );
};

export default TaskItem;
