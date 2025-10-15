import React from 'react';

const Welcome = ({ name }) => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Welcome, {name}!</h2>
    </div>
  );
};

function App() {
  const students = ['Deepak', 'Priya', 'Amit', 'Sneha', 'Rahul'];
  
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Student Dashboard</h1>
      {students.map((student, index) => (
        <Welcome key={index} name={student} />
      ))}
    </div>
  );
}

export default App;