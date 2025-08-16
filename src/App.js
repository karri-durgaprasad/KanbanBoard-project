import React, { useMemo } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Board from "./components/Board";
import TaskForm from "./components/TaskForm";
import SearchFilter from "./components/SearchFilter";
import ThemeToggle from "./components/ThemeToggle";
import './styles.css';

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [search, setSearch] = useLocalStorage("search", "");
  const [priority, setPriority] = useLocalStorage("priority", "");
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [editingTask, setEditingTask] = React.useState(null);

  const filteredTasks = useMemo(() =>
    tasks.filter(task =>
      (!search || task.title.toLowerCase().includes(search.toLowerCase())) &&
      (!priority || task.priority === priority)
    ), [tasks, search, priority]);

  const handleSaveTask = (task) => {
    if (task.id) {
      setTasks(tasks.map(t => (t.id === task.id ? task : t)));
      setEditingTask(null);
    } else {
      setTasks([...tasks, { ...task, id: Date.now() }]);
    }
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (editingTask && editingTask.id === id) setEditingTask(null);
  };

  const handleDragEnd = (taskId, newStatus) => {
    setTasks(tasks.map(t => (t.id === taskId ? { ...t, status: newStatus } : t)));
  };

  return (
    <div className={theme}>
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <SearchFilter search={search} setSearch={setSearch} priority={priority} setPriority={setPriority} />
      {!editingTask && <TaskForm onSave={handleSaveTask} />}
      <Board
        tasks={filteredTasks}
        onEditTask={setEditingTask}
        onDeleteTask={handleDeleteTask}
        onDragEnd={handleDragEnd}
      />
      {editingTask && <TaskForm existingTask={editingTask} onSave={handleSaveTask} onCancel={() => setEditingTask(null)} />}
    </div>
  );
}

export default App;
