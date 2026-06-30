import { motion } from "framer-motion";

const TaskItem = ({
  task,
  deleteTask,
  toggleComplete,
  toggleFavorite,
  setEditTask,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, x: -50 }}
      transition={{ duration: 0.25 }}
      className={`task-card ${task.completed ? "completed" : ""}`}
    >
      <div>
        <h3>
          {task.favorite && "⭐"} {task.title}
        </h3>

        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        <p>📅 {task.dueDate || "No Due Date"}</p>
      </div>

      <div className="actions">

        <button onClick={() => toggleComplete(task.id)} className="ripple">
          ✔
        </button>

        <button onClick={() => setEditTask(task)} className="ripple">
          ✏
        </button>

        <button onClick={() => toggleFavorite(task.id)} className="ripple">
          ⭐
        </button>

        <button onClick={() => deleteTask(task.id)} className="ripple danger">
          🗑
        </button>

      </div>
    </motion.div>
  );
};

export default TaskItem;