import React from 'react';

const Notices = () => {
  const notices = [
    "🎓 Final exams begin next Monday.",
    "📢 Parent-teacher meeting on Friday.",
    "🕒 Timetable updated for grade 10.",
  ];

  return (
    <div className="notices">
      <h2>Latest Notices</h2>
      <ul>
        {notices.map((notice, index) => (
          <li key={index}>{notice}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notices;
