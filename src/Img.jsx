import React, { useState } from 'react';

const Img = () => {
  const [previewUrl, setPreviewUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl('');
  };

  return (
    <div style={{ border: '1px solid #e2e8f0', padding: 20, borderRadius: 10, textAlign: 'center' }}>
      <label htmlFor="image-upload" style={{ display: 'block', marginBottom: 10 }}>
        Choose an image to preview:
      </label>
      <input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />

      {previewUrl ? (
        <div style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 18 }}>Preview</h2>
          <img
            src={previewUrl}
            alt={selectedFile?.name ?? 'Selected'}
            style={{ width: '100%', maxWidth: 420, borderRadius: 8, marginTop: 8 }}
          />
          <p>{selectedFile?.name}</p>
          <button onClick={handleClear} style={{ marginTop: 8, padding: '6px 12px', cursor: 'pointer' }}>
            Clear
          </button>
        </div>
      ) : (
        <p style={{ marginTop: 18, color: '#64748b' }}>No image selected yet</p>
      )}
    </div>
  );
};

export default Img;
