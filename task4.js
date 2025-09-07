import React, { useState } from 'react';

function CheckboxAgreement() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        {' '}I agree
      </label>

      <div style={{ marginTop: '15px', fontWeight: 'bold' }}>
        Status: {isChecked ? '✅ Checked' : '❌ Not Checked'}
      </div>
    </div>
  );
}

export default CheckboxAgreement;
