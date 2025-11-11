// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ onLogout }) {
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 20px',
    backgroundColor: '#333',
    color: 'white',
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    marginRight: '15px',
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={linkStyle}>📋 To-Do List</Link>
        <Link to="/history" style={linkStyle}>📜 History</Link>
      </div>
      <button onClick={onLogout} style={{ background: 'none', border: '1px solid white', color: 'white', cursor: 'pointer' }}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;