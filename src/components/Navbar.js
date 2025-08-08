import React from 'react';

function Navbar({ setPage }) {
  return (
    <nav>
      <button onClick={() => setPage('dashboard')}>Dashboard</button>
      <button onClick={() => setPage('students')}>Students</button>
      <button onClick={() => setPage('teachers')}>Teachers</button>
      <button onClick={() => setPage('classes')}>Classes</button>
    </nav>
  );
}

export default Navbar;
