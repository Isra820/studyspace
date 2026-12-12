const Header = () => {
  return (
    <header className="header">
      <div className="header-brand">
        <img
          src="/time-to-study.png"
          alt="Study Session Tracker logo"
        />

        <span>StudySpace</span>
      </div>

      <div className="header-content">
        <h1>Study Session Tracker</h1>
        <p>Your progress starts with one session.</p>
      </div>
    </header>
  );
};

export default Header;
