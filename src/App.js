import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Teachers from './components/Teachers';
import Classes from './components/Classes';

function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="app-container">
      <Sidebar setPage={setPage} />
      <div className="content">
        {page === 'dashboard' && <Dashboard />}
        {page === 'students' && <Students />}
        {page === 'teachers' && <Teachers />}
        {page === 'classes' && <Classes />}
      </div>
    </div>
  );
}

export default App;
