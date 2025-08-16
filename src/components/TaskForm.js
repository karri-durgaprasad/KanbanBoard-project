import React, { useState, useEffect } from "react";

export default function TaskForm({ existingTask, onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("To Do");

  useEffect(() => {
    if (existingTask) {
      setTitle(existingTask.title);
      setDescription(existingTask.description);
      setPriority(existingTask.priority);
      setStatus(existingTask.status);
    }
  }, [existingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return alert("Title is required");
    onSave({
      id: existingTask?.id,
      title,
      description,
      priority,
      status,
      date: existingTask?.date || new Date().toLocaleDateString(),
    });
    if (!existingTask) { // Reset form after adding new task
      setTitle("");
      setDescription("");
      setPriority("Low");
      setStatus("To Do");
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" rows="3" />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option>To Do</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>
      <button type="submit">{existingTask ? "Update" : "Add"} Task</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
