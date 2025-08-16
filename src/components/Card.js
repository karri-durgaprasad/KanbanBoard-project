import React, { useState } from "react";

export default function Card({ task, onEdit, onDelete }) {
  const [showDetails, setShowDetails] = useState(false);

  const onDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id);
  };

  return (
    <div
      className={`card ${task.priority.toLowerCase()}`}
      draggable
      onDragStart={onDragStart}
      onClick={() => setShowDetails(!showDetails)}
    >
      <div><strong>{task.title}</strong> [{task.priority}]</div>
      {showDetails && <p>{task.description}</p>}
      <div>Created: {task.date}</div>

      <button onClick={e => { e.stopPropagation(); onEdit(); }}>✏️</button>
      <button onClick={e => { e.stopPropagation(); onDelete(); }}>🗑️</button>
    </div>
  );
}
