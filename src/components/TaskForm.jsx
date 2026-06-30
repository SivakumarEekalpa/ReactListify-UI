import { useEffect, useState } from "react";

const TaskForm = ({ addTask, editTask }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setPriority(editTask.priority);
      setDueDate(editTask.dueDate);
    }
  }, [editTask]);

  const handleSubmit = () => {
    if (!title.trim()) return;

    addTask({
      title,
      priority,
      dueDate,
    });

    setTitle("");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <div className="task-form">

      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {editTask ? "Update" : "Add"}
      </button>

    </div>
  );
};

export default TaskForm;