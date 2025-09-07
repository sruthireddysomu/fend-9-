import React, { useState } from 'react';

function ValidatedForm() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const isFormValid = name.trim() !== '' && age.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`👤 Name: ${name}\n🎂 Age: ${age}`);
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
          disabled={!isFormValid}
          style={{
            padding: '8px 12px',
            backgroundColor: isFormValid ? '#007bff' : '#ccc',
            color: 'white',
            border: 'none',
            cursor: isFormValid ? 'pointer' : 'not-allowed'
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default ValidatedForm;
