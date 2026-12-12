const ProgressMessage = ({ count, goal, subject }) => {
  const safeGoal = Math.max(1, goal);
  const percentage = Math.min(
    Math.round((count / safeGoal) * 100),
    100
  );

  const remaining = Math.max(0, safeGoal - count);

  let message;

  if (count === 0) {
    message = `Let's start studying ${subject}!`;
  } else if (count < safeGoal / 2) {
    message = `Good start! Keep going with ${subject}.`;
  } else if (count < safeGoal) {
    message = `You're doing great with ${subject}!`;
  } else {
    message = `Congratulations! Your ${subject} goal is achieved!`;
  }

  return (
    <div className="card progress-card">
      <div className="card-heading">
        <span className="card-icon">📈</span>
        <div>
          <h2>Your Progress</h2>
          <p>Daily goal completion</p>
        </div>
      </div>

      <div className="progress-info">
        <span>{count} / {safeGoal} sessions</span>
        <strong>{percentage}%</strong>
      </div>

      <div
        className="progress-bar"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Daily study goal progress"
      >
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="progress-message">{message}</p>

      <p className="remaining-text">
        {remaining > 0
          ? `${remaining} more sessions to reach your goal.`
          : 'You have completed your daily goal!'}
      </p>
    </div>
  );
};

export default ProgressMessage;
