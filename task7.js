import React, { useState } from 'react';

function NameAgeForm() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    alert(`👤 Name: ${name}\n🎂 Age: ${age}`);
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>📝 Enter Your Details</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
        <br /><br />
        <label>
          Age:
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
        <br /><br />
        <button type="submit" style={{ padding: '8px 12px' }}>Submit</button>
      </form>
    </div>
  );
}

export default NameAgeForm;
