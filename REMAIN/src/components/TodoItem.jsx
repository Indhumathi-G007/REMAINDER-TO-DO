// src/components/TodoItem.js
import React from 'react';

function TodoItem({ task, toggleCompleted }) {
  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    borderBottom: '1px dotted #ccc',
  };

  return (
    <li style={itemStyle}>
      <span style={{ 
          textDecoration: task.completed ? 'line-through' : 'none',
          color: task.completed ? '#888' : '#333',
          flexGrow: 1
      }}>
        {task.text}
      </span>
      
      {/* Completed Button / Toggle Button */}
      <button onClick={() => toggleCompleted(task.id)} style={{ marginLeft: '10px' }}>
        {task.completed ? 'Mark Incomplete' : 'Mark Completed'}
      </button>
    </li>
  );
}

export default TodoItem;