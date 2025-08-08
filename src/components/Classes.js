import React, { useState } from 'react';

function Classes() {
  const [classes, setClasses] = useState(JSON.parse(localStorage.getItem('classes')) || []);
  const [name, setName] = useState('');
  const [search, setSearch] = useState('');

  const addClass = () => {
    if (name.trim() === '') return;
    const newClasses = [...classes, name];
    setClasses(newClasses);
    localStorage.setItem('classes', JSON.stringify(newClasses));
    setName('');
  };

  const deleteClass = (index) => {
    const newClasses = classes.filter((_, i) => i !== index);
    setClasses(newClasses);
    localStorage.setItem('classes', JSON.stringify(newClasses));
  };

  const filtered = classes.filter(c => c.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h2>🏠 Classes</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter class name"
      />
      <button className="add-btn" onClick={addClass}>Add</button>
      <br /><br />
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search class"
      />
      <ul>
        {filtered.map((c, i) => (
          <li key={i}>
            {c}
            <button className="delete-btn" onClick={() => deleteClass(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Classes;
