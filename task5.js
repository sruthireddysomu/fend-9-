import React, { useState } from 'react';

function GenderSelector() {
  const [gender, setGender] = useState('');

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>🚻 Select Gender</h2>

      <label>
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={gender === 'Male'}
          onChange={(e) => setGender(e.target.value)}
        />
        {' '}Male
      </label>

      <br />

      <label>
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={gender === 'Female'}
          onChange={(e) => setGender(e.target.value)}
        />
        {' '}Female
      </label>

      <div style={{ marginTop: '15px', fontWeight: 'bold' }}>
        Selected: {gender ? `✅ ${gender}` : '❌ None selected'}
      </div>
    </div>
  );
}

export default GenderSelector;
