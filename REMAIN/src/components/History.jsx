// src/components/History.js
import React, { useState } from 'react';
import TodoItem from './TodoItem';

function History({ tasks, toggleCompleted }) {
  const [filter, setFilter] = useState('complete'); // Default to showing completed tasks

  // Filtering Logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'complete') {
      return task.completed;
    } else if (filter === 'incomplete') {
      return !task.completed;
    }
    return true; // Should not happen with the current buttons
  });

  return (
    <div className="history-container">
  <h2>📜 Task History</h2>
  <div className="history-buttons">
    <button onClick={() => setFilter('complete')} disabled={filter === 'complete'}>
      Completed
    </button>
    <button onClick={() => setFilter('incomplete')} disabled={filter === 'incomplete'}>
      Incomplete
    </button>
  </div>

  <h3>
    {filter === 'complete' ? 'Completed Tasks' : 'Incomplete Tasks'} ({filteredTasks.length})
  </h3>

  <ul style={{ listStyle: 'none', padding: 0 }}>
    {filteredTasks.length > 0 ? (
      filteredTasks.map((task) => (
        <li key={task.id} className="todo-item">
          <span className={task.completed ? 'completed' : ''}>{task.text}</span>
          <button onClick={() => toggleCompleted(task.id)}>
            {task.completed ? 'Undo' : 'Done'}
          </button>
        </li>
      ))
    ) : (
      <p>No tasks found.</p>
    )}
  </ul>
</div>

  );
}

export default History;