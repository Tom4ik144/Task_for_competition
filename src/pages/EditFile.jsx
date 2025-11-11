import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function EditFile() {
  const { id } = useParams();
  const [name, setName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFile = async () => {
      const res = await api.get(`/files/${id}`);
      setName(res.data.name);
    };
    fetchFile();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.patch(`/files/${id}`, { name });
    navigate('/');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Редактирование файла</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Новое имя"
          required
        />
        <button type="submit">Сохранить</button>
        <button type="button" onClick={() => navigate(-1)}>Назад</button>
      </form>
    </div>
  );
}