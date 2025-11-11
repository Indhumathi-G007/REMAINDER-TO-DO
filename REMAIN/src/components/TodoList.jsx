// src/components/TodoList.js
import React, { useState } from 'react';
import TodoItem from './TodoItem';

function TodoList({ tasks, addTask, toggleCompleted }) {
  const [newTaskText, setNewTaskText] = useState('');

  const activeTasks = tasks.filter(task => !task.completed);

  const handleAdd = () => {
    addTask(newTaskText);
    setNewTaskText('');
  };

  return (
    <div className="todo-container">
  <h2>To-Do List</h2>
  <div className="todo-input">
    <input
      type="text"
      value={newTaskText}
      onChange={(e) => setNewTaskText(e.target.value)}
      placeholder="Enter new task..."
    />
    <button onClick={handleAdd}>+ Add</button>
  </div>

  <h3>Tasks ({activeTasks.length})</h3>
  <ul style={{ listStyle: 'none', padding: 0 }}>
    {activeTasks.map((task) => (
      <li key={task.id} className="todo-item">
        <span className={task.completed ? 'completed' : ''}>{task.text}</span>
        <button onClick={() => toggleCompleted(task.id)}>
          {task.completed ? 'Undo' : 'Done'}
        </button>
      </li>
    ))}
  </ul>
</div>

  );
}

export default TodoList;