import React, { useState } from 'react';

function BioCharacterCounter() {
  const [bio, setBio] = useState('');

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>🧬 Bio Input</h2>

      <label htmlFor="bio">Write your bio:</label>
      <br />
      <textarea
        id="bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        rows={6}
        cols={50}
        placeholder="Tell us about yourself..."
        style={{ marginTop: '10px', padding: '10px', fontSize: '16px' }}
      />

      <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
        Character Count: {bio.length}
      </div>
    </div>
  );
}

export default BioCharacterCounter;
