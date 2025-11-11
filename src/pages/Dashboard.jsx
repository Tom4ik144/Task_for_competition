import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { fetchFiles(); }, []);

  const fetchFiles = async () => {
    const res = await api.get('/files');
    setFiles(res.data);
  };

  const handleDelete = async (id) => {
    if (confirm('Удалить файл?')) {
      await api.delete(`/files/${id}`);
      fetchFiles();
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Мои файлы</h2>
      <button onClick={() => navigate('/upload')}>+ Загрузить</button>
      <button onClick={() => navigate('/shared')}>Файлы с доступом</button>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px', marginTop: '20px' }}>
        {files.map(file => (
          <div key={file.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <h3>{file.name}</h3>
            <p>ID: {file.id}</p>
            <button onClick={() => navigate(`/file/${file.id}/edit`)}>Редактировать</button>
            <button onClick={() => navigate(`/file/${file.id}/permissions`)}>Права</button>
            <button onClick={() => handleDelete(file.id)}>Удалить</button>
            <a href={`${api.defaults.baseURL}/files/${file.id}/download`} target="_blank" rel="noreferrer">Скачать</a>
          </div>
        ))}
      </div>
    </div>
  );
}