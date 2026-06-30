import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import ProgressBar from "./components/ProgressBar";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    if (editTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editTask.id
            ? { ...task, ...taskData }
            : task
        )
      );
      setEditTask(null);
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          ...taskData,
          completed: false,
          favorite: false,
        },
      ]);
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const toggleFavorite = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, favorite: !task.favorite }
          : task
      )
    );
  };

  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) => {
      if (filter === "Completed") return task.completed;
      if (filter === "Pending") return !task.completed;
      return true;
    });

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">

        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <TaskForm
          addTask={addTask}
          editTask={editTask}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterButtons setFilter={setFilter} />

        <ProgressBar
          completed={completedTasks}
          total={tasks.length}
        />

        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          toggleFavorite={toggleFavorite}
          setEditTask={setEditTask}
        />

      </div>
    </div>
  );
}

export default App;