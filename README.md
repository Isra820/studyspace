# 📚 StudySpace — Personal Study Tracker

**StudySpace** is a responsive React application designed to help students organize their learning, track completed study sessions, set daily goals, and monitor their progress.

![StudySpace Application Preview](screenshots/studyspace-preview.png)

The project focuses on creating a simple and motivating study experience while applying React concepts and front-end development best practices.

## ✨ Features

- 📚 **Study Subject Selection** — Choose from different learning areas, including Programming, Web Development, Java & Backend, Data Structures & Algorithms, AI & Machine Learning, and more.
- ➕ **Session Tracking** — Increase the number of completed study sessions.
- ➖ **Session Management** — Decrease or reset the session counter.
- 🎯 **Daily Study Goals** — Set a personal target for your study sessions.
- 📊 **Progress Tracking** — Visualize progress toward your daily goal with a dynamic progress bar.
- 💬 **Motivational Feedback** — Receive encouraging messages based on your progress and selected subject.
- 💾 **Local Storage** — Preserve your study data when you refresh or reopen the application.
- 📱 **Responsive Interface** — Use the application on desktop and mobile screens.

## 🖥️ Live Demo

Explore the application:

[**Open StudySpace**](https://study-session-tracker-app.vercel.app/)

## 🛠️ Tech Stack

- **React** — Component-based user interface and state management.
- **JavaScript (ES6+)** — Application logic and interactions.
- **CSS3** — Styling and responsive design.
- **Local Storage** — Client-side data persistence.
- **Create React App / React Scripts** — Development and build tooling.

## 📂 Project Structure

```text
studyspace/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   └── time-to-study.png
│
├── src/
│   ├── components/
│   │   ├── CounterCard.js
│   │   ├── FocusSelector.js
│   │   ├── Footer.js
│   │   ├── GoalInput.js
│   │   ├── Header.js
│   │   └── ProgressMessage.js
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── App.js
│   ├── App.css
│   └── index.css
│
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run StudySpace locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Isra820/studyspace.git
```

### 2. Navigate to the project directory

```bash
cd studyspace
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

## 🧠 React Concepts & Development Practices

This project helped me practice and apply:

- **Component-based architecture** — Dividing the interface into reusable React components.
- **State management with `useState`** — Managing sessions, goals, and selected subjects.
- **Custom React Hooks** — Extracting reusable logic into a `useLocalStorage` hook.
- **Event handling** — Managing user interactions with event handlers.
- **Controlled components** — Handling form inputs through React state.
- **Conditional rendering** — Displaying dynamic messages based on application state.
- **Data persistence** — Using browser Local Storage to preserve application data.
- **Responsive design** — Adapting the interface to different screen sizes.

## 🔮 Possible Future Improvements

- ⏱️ Pomodoro study timer.
- 🔥 Daily study streaks and activity history.
- 📈 Weekly and monthly progress statistics.
- 🌙 Dark mode.
- 📅 Study schedule and session history.

## 🎯 Project Purpose

I developed StudySpace to practice React through a practical application rather than isolated exercises.

The project evolved from a simple study-session counter into a more complete productivity application, introducing reusable components, custom hooks, persistent state, and progress tracking.

It is part of my journey toward building more structured and user-focused software applications.

## 👩‍💻 Author

**Isra Khlifi**

Software Engineering Student | Aspiring Software & AI Engineer

- GitHub: [@Isra820](https://github.com/Isra820)

---

⭐ If you find StudySpace useful, feel free