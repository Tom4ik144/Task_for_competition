import { useState, useEffect } from 'react';
import api from '../api/client';

export default function SharedFiles() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchFiles = async () => {
      const res = await api.get('/files/shared');
      setFiles(res.data);
    };
    fetchFiles();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Файлы с доступом</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
        {files.map(file => (
          <div key={file.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <h3>{file.name}</h3>
            <p>ID: {file.id}</p>
            <a href={`${api.defaults.baseURL}/files/${file.id}/download`} target="_blank" rel="noreferrer">Скачать</a>
          </div>
        ))}
      </div>
    </div>
  );
}