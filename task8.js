import React, { useState } from 'react';

function PasswordLengthTracker() {
  const [password, setPassword] = useState('');

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>🔐 Password Input</h2>

      <label>
        Enter Password:
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginLeft: '10px', padding: '5px', fontSize: '16px' }}
        />
      </label>

      <div style={{ marginTop: '15px', fontWeight: 'bold' }}>
        Length: {password.length} {password.length === 1 ? 'character' : 'characters'}
      </div>
    </div>
  );
}

export default PasswordLengthTracker;
