import React, { useState } from 'react';

export default function TextInputExample() {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div style={{ padding: '1rem' }}>
      <label>
        Type something:
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          style={{ marginLeft: '0.5rem' }}
        />
      </label>
      <p>You typed: {inputValue}</p>
    </div>
  );
}
