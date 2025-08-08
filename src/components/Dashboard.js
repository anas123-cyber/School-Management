import React from 'react';
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip,
  BarChart, Bar
} from 'recharts';
import './Dashboard.css'; // if you haven't already

function Dashboard() {
  const students = JSON.parse(localStorage.getItem('students')) || [];
  const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
  const classes = JSON.parse(localStorage.getItem('classes')) || [];

  // Chart Data
  const progressData = [
    { name: "Week 1", progress: 70 },
    { name: "Week 2", progress: 75 },
    { name: "Week 3", progress: 85 },
    { name: "Week 4", progress: 92 },
  ];

  const assignmentData = [
    { name: "Math", rate: 92 },
    { name: "Science", rate: 88 },
    { name: "English", rate: 95 },
  ];

  return (
    <div className="container">
      <h2>📊 Dashboard</h2>

      {/* Summary Cards */}
      <div className="card">Total Students: {students.length}</div>
      <div className="card">Total Teachers: {teachers.length}</div>
      <div className="card">Total Classes: {classes.length}</div>

      {/* Notice Board */}
      <div className="notice-board">
        <h3>📢 Notices</h3>
        <ul>
          <li>📝 Mid-term exams start from 20th August.</li>
          <li>📅 Science fair scheduled for 25th August.</li>
          <li>📚 Library books to be returned by 15th August.</li>
        </ul>
      </div>

      {/* Charts Section */}
      <div className="charts">
        <div>
          <h4>📈 Student Progress</h4>
          <LineChart width={350} height={200} data={progressData}>
            <Line type="monotone" dataKey="progress" stroke="#8884d8" />
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
          </LineChart>
        </div>

        <div>
          <h4>📊 Assignment Completion</h4>
          <BarChart width={350} height={200} data={assignmentData}>
            <Bar dataKey="rate" fill="#82ca9d" />
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
          </BarChart>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
