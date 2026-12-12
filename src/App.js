import './App.css';

import Header from './components/Header';
import FocusSelector from './components/FocusSelector';
import CounterCard from './components/CounterCard';
import GoalInput from './components/GoalInput';
import ProgressMessage from './components/ProgressMessage';
import Footer from './components/Footer';

import useLocalStorage from './hooks/useLocalStorage';

function App() {
  const [count, setCount] = useLocalStorage('study-count', 0);
  const [goal, setGoal] = useLocalStorage('study-goal', 5);
  const [subject, setSubject] = useLocalStorage('study-subject', 'React');

  const increase = () => {
    setCount(prev => prev + 1);
  };

  const decrease = () => {
    setCount(prev => Math.max(0, prev - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="app">
      <Header />

      <main className="dashboard">
        <section className="dashboard-intro">
          <p className="eyebrow">YOUR PERSONAL STUDY SPACE</p>
          <h2>Make every session count.</h2>
          <p>Stay consistent, track your progress and reach your goals.</p>
        </section>

        <section className="dashboard-grid">
          <FocusSelector
            subject={subject}
            setSubject={setSubject}
          />

          <CounterCard
            current={count}
            increase={increase}
            decrease={decrease}
            reset={reset}
          />

          <GoalInput
            goal={goal}
            setGoal={setGoal}
          />

          <ProgressMessage
            count={count}
            goal={goal}
            subject={subject}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
