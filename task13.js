import React, { useState } from 'react';

function EmailValidator() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Basic validation: check for "@"
    if (value && !value.includes('@')) {
      setError('❌ Email must contain "@"');
    } else {
      setError('');
    }
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>📧 Email Validation</h2>

      <label>
        Enter Email:
        <input
          type="email"
          value={email}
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

export default EmailValidator;
