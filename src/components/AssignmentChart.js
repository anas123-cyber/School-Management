import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Math', completion: 92 },
  { name: 'Science', completion: 87 },
  { name: 'English', completion: 95 },
];

const AssignmentChart = () => {
  return (
    <div className="chart-container">
      <h2>Assignment Completion Rate</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="completion" fill="#60a5fa" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssignmentChart;
