import React, { useState } from 'react';

function Teachers() {
  const [teachers, setTeachers] = useState(JSON.parse(localStorage.getItem('teachers')) || []);
  const [name, setName] = useState('');
  const [search, setSearch] = useState('');

  const addTeacher = () => {
    if (name.trim() === '') return;
    const newTeachers = [...teachers, name];
    setTeachers(newTeachers);
    localStorage.setItem('teachers', JSON.stringify(newTeachers));
    setName('');
  };

  const deleteTeacher = (index) => {
    const newTeachers = teachers.filter((_, i) => i !== index);
    setTeachers(newTeachers);
    localStorage.setItem('teachers', JSON.stringify(newTeachers));
  };

  const filtered = teachers.filter(t => t.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h2>👨‍🏫 Teachers</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter teacher name"
      />
      <button className="add-btn" onClick={addTeacher}>Add</button>
      <br /><br />
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search teacher"
      />
      <ul>
        {filtered.map((t, i) => (
          <li key={i}>
            {t}
            <button className="delete-btn" onClick={() => deleteTeacher(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Teachers;
