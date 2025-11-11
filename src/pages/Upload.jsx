import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function Upload() {
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...dropped]);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    await api.post('/files', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    navigate('/');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Загрузка файлов</h2>
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => document.getElementById('fileInput').click()}
        style={{
          border: '2px dashed #ccc',
          padding: '40px',
          textAlign: 'center',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        Перетащите файлы сюда или кликните для выбора
        <input
          id="fileInput"
          type="file"
          multiple
          onChange={e => setFiles(Array.from(e.target.files))}
          style={{ display: 'none' }}
        />
      </div>
      <div>
        {files.map((file, i) => (
          <div key={i}>{file.name} ({(file.size / 1024).toFixed(1)} KB)</div>
        ))}
      </div>
      <button onClick={handleUpload} disabled={files.length === 0}>
        Загрузить ({files.length})
      </button>
      <button onClick={() => navigate(-1)}>Назад</button>
    </div>
  );
}