import React, { useState } from 'react';

function LivePreviewForm() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    bio: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>🧾 Live Preview Form</h2>

      <form>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
        <br /><br />

        <label>
          Age:
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
        <br /><br />

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
        <br /><br />

        <label>
          Bio:
          <br />
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={4}
            cols={50}
            style={{ marginTop: '5px', padding: '10px' }}
            placeholder="Tell us about yourself..."
          />
        </label>
      </form>

      <div style={{ marginTop: '30px', padding: '15px', border: '1px solid #ccc', backgroundColor: '#f9f9f9' }}>
        <h3>🔍 Live Preview</h3>
        <p><strong>Name:</strong> {formData.name || '—'}</p>
        <p><strong>Age:</strong> {formData.age || '—'}</p>
        <p><strong>Email:</strong> {formData.email || '—'}</p>
        <p><strong>Bio:</strong><br />{formData.bio || '—'}</p>
      </div>
    </div>
  );
}

export default LivePreviewForm;
