import React, { useState } from 'react';

function LiveTextareaPreview() {
  const [text, setText] = useState('');

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h2>📝 Live Text Preview</h2>
      
      <label htmlFor="inputText">Enter text:</label>
      <textarea
        id="inputText"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        cols={50}
        style={{ marginTop: '10px', padding: '10px', fontSize: '16px' }}
      />

      <h3 style={{ marginTop: '20px' }}>🔍 Preview:</h3>
      <div style={{
        whiteSpace: 'pre-wrap',
        padding: '10px',
        border: '1px solid #ccc',
        backgroundColor: '#f9f9f9',
        minHeight: '100px'
      }}>
        {text || 'Start typing above to see live preview...'}
      </div>
    </div>
  );
}

export default LiveTextareaPreview;
