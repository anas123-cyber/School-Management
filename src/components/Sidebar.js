import React from 'react';

function Sidebar({ setPage }) {
  return (
    <div className="sidebar">
      <h2>🏫 School</h2>
      <button onClick={() => setPage('dashboard')}>📊 Dashboard</button>
      <button onClick={() => setPage('students')}>👩‍🎓 Students</button>
      <button onClick={() => setPage('teachers')}>👨‍🏫 Teachers</button>
      <button onClick={() => setPage('classes')}>🏠 Classes</button>
    </div>
  );
}

export default Sidebar;
