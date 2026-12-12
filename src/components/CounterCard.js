const CounterCard = ({ current, increase, decrease, reset }) => {
  return (
    <div className="card counter-card">
      <div className="card-heading">
        <span className="card-icon">📚</span>
        <div>
          <h2>Study Sessions</h2>
          <p>Track your completed sessions.</p>
        </div>
      </div>

      <div className="counter-display">
        <span className="count">{current}</span>
        <span className="counter-label">sessions completed</span>
      </div>

      <div className="buttons">
        <button
          className="button button-primary"
          onClick={increase}
        >
          + Add session
        </button>

        <button
          className="button button-secondary"
          onClick={decrease}
          disabled={current === 0}
        >
          − Remove
        </button>

        <button
          className="button button-reset"
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default CounterCard;
