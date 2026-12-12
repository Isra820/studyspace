const FocusSelector = ({ subject, setSubject }) => {
  const subjects = [
    { value: 'AI & Machine Learning', label: '🤖 AI & Machine Learning' },
    { value: 'Programming', label: '💻 Programming' },
    { value: 'Web Development', label: '🌐 Web Development' },
    { value: 'Java & Backend', label: '☕ Java & Backend' },
    { value: 'DSA', label: '🧠 Data Structures & Algorithms' },
    { value: 'Networking & Security', label: '🔐 Networking & Security' },
    { value: 'University Studies', label: '📚 University Studies' },
    { value: 'Personal Learning', label: '✍️ Personal Learning' }
  ];

  return (
    <div className="card focus-card">
      <div className="card-heading">
        <span className="card-icon">🧠</span>
        <div>
          <h2>Study Focus</h2>
          <p>Choose what you want to learn.</p>
        </div>
      </div>

      <label htmlFor="subject-select">Current subject</label>

      <select
        id="subject-select"
        className="subject-select"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      >
        {subjects.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <p className="focus-text">
        Currently focusing on <strong>{subject}</strong>
      </p>
    </div>
  );
};

export default FocusSelector;
