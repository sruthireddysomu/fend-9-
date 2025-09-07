import React, { useState } from 'react';

function AgeInputValidator() {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;

    // Allow only digits or empty string
    if (/^\d*$/.test(value)) {
      setAge(value);
      setError('');
    } else {
      setError('❌ Please enter numbers only');
    }
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>🎂 Age Input</h2>

      <label>
        Enter Age:
        <input
          type="text"
          value={age}
          onChange={handleChange}
          style={{ marginLeft: '10px', padding: '5px', fontSize: '16px' }}
        />
      </label>

      {error && (
        <div style={{ color: 'red', marginTop: '10px', fontWeight: 'bold' }}>
          {error}
        </div>
      )}
    </div>
  );
}

export default AgeInputValidator;
