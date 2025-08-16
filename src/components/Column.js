import React from "react";
import Card from "./Card";

export default function Column({ title, tasks, onEditTask, onDeleteTask, onDragEnd }) {
  const allowDrop = e => e.preventDefault();

  const onDrop = (e) => {
    e.preventDefault();
    const taskId = Number(e.dataTransfer.getData("taskId"));
    onDragEnd(taskId, title);
  };

  return (
    <div className="column" onDragOver={allowDrop} onDrop={onDrop}>
      <h2>{title}</h2>
      {tasks.map(task => (
        <Card
          key={task.id}
          task={task}
          onEdit={() => onEditTask(task)}
          onDelete={() => onDeleteTask(task.id)}
        />
      ))}
    </div>
  );
}
