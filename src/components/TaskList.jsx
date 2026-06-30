import TaskItem from "./TaskItem";
import { AnimatePresence } from "framer-motion";

const TaskList = ({
  tasks,
  search,
  deleteTask,
  toggleComplete,
  toggleFavorite,
  setEditTask,
}) => {

  const completedCount = tasks.filter(t => t.completed).length;

  // SMART EMPTY STATES
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h2>Start Your Productivity Journey</h2>
        <p>Add your first task and build momentum 🚀</p>
      </div>
    );
  }

  // SEARCH EMPTY STATE
  if (tasks.length > 0 && search && tasks.length === 0) {
    return (
      <div className="empty-state search-empty">
        <div className="empty-icon">🔍</div>
        <h2>No Results Found</h2>
        <p>Try different keywords</p>
      </div>
    );
  }

  // ALL COMPLETED STATE
  if (tasks.length > 0 && completedCount === tasks.length) {
    return (
      <div className="empty-state success">
        <div className="empty-icon">🎉</div>
        <h2>All Tasks Completed!</h2>
        <p>Great job! You crushed it today 💪</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="popLayout">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          toggleFavorite={toggleFavorite}
          setEditTask={setEditTask}
        />
      ))}
    </AnimatePresence>
  );
};

export default TaskList;