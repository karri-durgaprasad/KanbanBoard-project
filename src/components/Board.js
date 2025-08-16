import React from "react";
import Column from "./Column";

const COLUMN_NAMES = ["To Do", "In Progress", "Done"];

export default function Board({ tasks, onEditTask, onDeleteTask, onDragEnd }) {
  const getTasksByColumn = (column) =>
    tasks.filter(task => task.status === column);

  return (
    <div className="board">
      {COLUMN_NAMES.map(col => (
        <Column
          key={col}
          title={col}
          tasks={getTasksByColumn(col)}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onDragEnd={onDragEnd}
        />
      ))}
    </div>
  );
}
