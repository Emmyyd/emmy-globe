import React from 'react';
import './Navbar.css';

function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className={`navbar ${darkMode ? 'dark' : 'light'}`}>
      <h1 className="navbar__logo">EMMY'S  GLOBE
      </h1>
      <button className="navbar__toggle" onClick={toggleDarkMode}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </nav>
  );
}

export default Navbar;