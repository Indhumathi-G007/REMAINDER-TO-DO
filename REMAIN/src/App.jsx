// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import TodoList from './components/TodoList.jsx';
import History from './components/History.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  // Application-wide state for tasks and login status
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Main Task: Prepare C Program  ', completed: false },
    { id: 2, text: 'Initial Task: Complete React Code Task', completed: true },
  ]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // --- Functions to pass down as props ---
  const addTask = (text) => {
    if (text.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };
  

  const toggleCompleted = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // --- Login/Logout Handlers ---
  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <div className="App">
      {/* Navbar only shows if logged in */}
      {isLoggedIn && <Navbar onLogout={handleLogout} />}

      <div style={{ padding: '20px' }}>
        <Routes>
          {/* Route for the Login Page */}
          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
          />

          {/* Private Route for the Todo List */}
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <TodoList
                  tasks={tasks}
                  addTask={addTask}
                  toggleCompleted={toggleCompleted}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Private Route for the History Page */}
          <Route
            path="/history"
            element={
              isLoggedIn ? (
                <History tasks={tasks} toggleCompleted={toggleCompleted} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
