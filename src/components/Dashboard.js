import React from 'react';

function Dashboard() {
  const students = JSON.parse(localStorage.getItem('students')) || [];
  const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
  const classes = JSON.parse(localStorage.getItem('classes')) || [];

  return (
    <div className="container">
      <h2>📊 Dashboard</h2>
      <div className="card">Total Students: {students.length}</div>
      <div className="card">Total Teachers: {teachers.length}</div>
      <div className="card">Total Classes: {classes.length}</div>
    </div>
  );
}

export default Dashboard;
