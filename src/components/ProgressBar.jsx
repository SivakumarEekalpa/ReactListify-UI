const ProgressBar = ({ completed, total }) => {
  const percentage =
    total === 0 ? 0 : (completed / total) * 100;

  return (
    <>
      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="progress-text">
        {completed} / {total} Tasks Completed
      </p>
    </>
  );
};

export default ProgressBar;