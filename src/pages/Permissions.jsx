import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function Permissions() {
  const { id } = useParams();
  const [users, setUsers] = useState([]);
  const [newEmail, setNewEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPermissions = async () => {
      const res = await api.get(`/files/${id}/permissions`);
      setUsers(res.data);
    };
    fetchPermissions();
  }, []);

  const handleAdd = async () => {
    if (!newEmail.includes('@')) {
      alert('Некорректный email');
      return;
    }
    await api.post(`/files/${id}/permissions`, { email: newEmail });
    setNewEmail('');
  };

  const handleRemove = async (email) => {
    await api.delete(`/files/${id}/permissions/${email}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Права доступа</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          value={newEmail}
          onChange={e => setNewEmail(e.target.value)}
          placeholder="Email пользователя"
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button onClick={handleAdd}>Добавить</button>
      </div>
      <ul>
        {users.map(user => (
          <li key={user.email} style={{ marginBottom: '10px' }}>
            {user.name} ({user.email})
            <button
              onClick={() => handleRemove(user.email)}
              style={{ marginLeft: '10px', color: 'red' }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => navigate(-1)}>Назад</button>
    </div>
  );
}
