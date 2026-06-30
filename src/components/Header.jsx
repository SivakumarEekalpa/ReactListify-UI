const Header = ({ darkMode, setDarkMode }) => {
  return (
    <div className="header">
      <h1>📝 Smart Todo App</h1>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>
    </div>
  );
};

export default Header;