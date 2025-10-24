import React, { useState, useEffect, useRef } from "react";
import { fetchTasks } from "./api/taskService";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const called = useRef(false);
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [editTask, setEditTask] = useState(null);

  // Fetch tasks on mount
  useEffect(() => {
    if (called.current) return;
    called.current = true;

    const loadTasks = async () => {
      const data = await fetchTasks();
      setTasks(data);
    };
    loadTasks();
  }, []);

  // Add or Update Task
  const handleAddOrUpdate = () => {
    const trimmed = taskText.trim();
    if (!trimmed) return;

    if (editTask) {
      setTasks(tasks.map((t) => (t.id === editTask.id ? { ...t, title: trimmed } : t)));
      setEditTask(null);
    } else {
      const newTask = { id: Date.now(), title: trimmed };
      setTasks([...tasks, newTask]);
    }
    setTaskText("");
  };

  // Delete task
  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Edit task
  const handleEdit = (task) => {
    setEditTask(task);
    setTaskText(task.title);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#f8f9fa",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "25px" }}>Task Manager</h1>

      <TaskInput
        taskText={taskText}
        setTaskText={setTaskText}
        onAddOrUpdate={handleAddOrUpdate}
        editTask={editTask}
      />

      <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;
