import React, { useState, useEffect } from "react";

function TaskManager() {
  const [taskName, setTaskName] = useState("");
  const [status, setStatus] = useState("Pending");
  const [tasks, setTasks] = useState([]);

  // Load tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Fetch tasks from backend
  const loadTasks = async () => {
    try {
      const response = await fetch(
        "http://localhost/tugasan_pergerakkan/get_task.php"
      );
      const result = await response.json();
      setTasks(result);
    } catch (err) {
      console.error(err);
      alert("Unable to load tasks");
    }
  };

  // Add new task
  const handleAdd = async (e) => {
    e.preventDefault();

    if (!taskName.trim()) {
      alert("Task name required");
      return;
    }

    const data = { task_name: taskName, status };

    try {
      const response = await fetch(
        "http://localhost/tugasan_pergerakkan/add_task.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (result.success) {
        setTaskName("");
        setStatus("Pending");
        loadTasks(); // reload tasks after adding
      } else {
        alert("Failed to save: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      const response = await fetch(
        "http://localhost/tugasan_pergerakkan/delete_task.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        }
      );

      const result = await response.json();
      if (result.success) {
        loadTasks(); // reload tasks after deleting
      } else {
        alert("Failed to delete");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  return (
    <div style={{ marginTop: 30 }}>
      <h3>Add New Task</h3>

      <form
        onSubmit={handleAdd}
        style={{ display: "flex", gap: 10, marginBottom: 20 }}
      >
        <input
          type="text"
          placeholder="Task name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          style={input}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={input}
        >
          <option value="Pending">Pending</option>
          <option value="Selesai">Selesai</option>
          <option value="KIV">KIV</option>
        </select>

        <button type="submit" style={btn}>
          Add
        </button>
      </form>

      <table style={table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.task_name}</td>
              <td>{t.status}</td>
              <td>
                <button onClick={() => deleteTask(t.id)} style={delBtn}>
                  Padam
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- STYLING ---------- */
const input = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  flex: 1,
};

const btn = {
  padding: "10px 20px",
  background: "#007bff",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
};

const delBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 12px",
  borderRadius: 6,
  cursor: "pointer",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: 20,
};

export default TaskManager;
