import React, { useState } from 'react';

function CountryDropdown() {
  const [country, setCountry] = useState('');

  const countries = ['India', 'United States', 'Germany', 'Japan', 'Brazil'];

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>🌍 Select Your Country</h2>

      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        style={{ padding: '8px', fontSize: '16px' }}
      >
        <option value="">-- Choose a country --</option>
        {countries.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <div style={{ marginTop: '15px', fontWeight: 'bold' }}>
        Selected: {country ? `✅ ${country}` : '❌ None selected'}
      </div>
    </div>
  );
}

export default CountryDropdown;
