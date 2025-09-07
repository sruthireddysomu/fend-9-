import React, { useState } from 'react';

function PrefilledForm() {
  const [name, setName] = useState('Sruthi');
  const [age, setAge] = useState('28');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`👤 Name: ${name}\n🎂 Age: ${age}`);
  };

  const handleReset = () => {
    setName('Sruthi');
    setAge('28');
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>📝 Prefilled Form</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
        <br /><br />
        <button type="submit" style={{ padding: '8px 12px', marginRight: '10px' }}>
          Submit
        </button>
        <button type="button" onClick={handleReset} style={{ padding: '8px 12px' }}>
          Reset to Default
        </button>
      </form>
    </div>
  );
}

export default PrefilledForm;
