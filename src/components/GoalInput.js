import { useState } from 'react';

const GoalInput = ({ goal, setGoal }) => {
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;

    if (value === '') {
      setError('Please enter a daily goal.');
      return;
    }

    const newGoal = Number(value);

    if (!Number.isInteger(newGoal) || newGoal < 1) {
      setError('Enter a positive whole number.');
      return;
    }

    setGoal(newGoal);
    setError('');
  };

  return (
    <div className="card goal-card">
      <div className="card-heading">
        <span className="card-icon">🎯</span>
        <div>
          <h2>Daily Study Goal</h2>
          <p>Set your target for today.</p>
        </div>
      </div>

      <label htmlFor="daily-goal">Sessions per day</label>

      <input
        id="daily-goal"
        className="goal-input"
        type="number"
        min="1"
        step="1"
        value={goal}
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'goal-error' : undefined}
      />

      {error && (
        <p id="goal-error" className="error-message" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default GoalInput;
