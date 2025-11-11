import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/register', { email, password });
      alert('Регистрация успешна!');
      navigate('/login');
    } catch (err) {
      setError('Ошибка регистрации');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Регистрация</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required /></div>
        <div><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Пароль" required /></div>
        <button type="submit">Зарегистрироваться</button>
      </form>
      <p><a href="/login">Уже есть аккаунт?</a></p>
    </div>
  );
}