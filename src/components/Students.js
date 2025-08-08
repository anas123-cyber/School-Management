import React, { useState } from 'react';

function Students() {
  const [students, setStudents] = useState(JSON.parse(localStorage.getItem('students')) || []);
  const [name, setName] = useState('');
  const [search, setSearch] = useState('');

  const addStudent = () => {
    if (name.trim() === '') return;
    const newStudents = [...students, name];
    setStudents(newStudents);
    localStorage.setItem('students', JSON.stringify(newStudents));
    setName('');
  };

  const deleteStudent = (index) => {
    const newStudents = students.filter((_, i) => i !== index);
    setStudents(newStudents);
    localStorage.setItem('students', JSON.stringify(newStudents));
  };

  const filtered = students.filter(s => s.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h2>👩‍🎓 Students</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter student name"
      />
      <button className="add-btn" onClick={addStudent}>Add</button>
      <br /><br />
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search student"
      />
      <ul>
        {filtered.map((s, i) => (
          <li key={i}>
            {s}
            <button className="delete-btn" onClick={() => deleteStudent(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;
