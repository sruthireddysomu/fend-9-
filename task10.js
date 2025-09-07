import React, { useState } from 'react';

function ResettableForm() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`👤 Name: ${name}\n🎂 Age: ${age}`);
  };

  const handleReset = () => {
    setName('');
    setAge('');
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>📝 Fill in Your Details</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
            required
          />
        </label>
        <br /><br />
        <label>
          Age:
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
            required
          />
        </label>
        <br /><br />
        <button
          type="submit"
          style={{ padding: '8px 12px', marginRight: '10px' }}
        >
          Submit
        </button>
        <button
          type="button"
          onClick={handleReset}
          style={{ padding: '8px 12px', backgroundColor: '#f44336', color: 'white', border: 'none' }}
        >
          Reset
        </button>
      </form>
    </div>
  );
}

export default ResettableForm;
