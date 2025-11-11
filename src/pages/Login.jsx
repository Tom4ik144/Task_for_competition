import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/login', { email, password });
      localStorage.setItem('token', res.data.data.token);
      navigate('/');
    } catch (err) {
      setError('Неверный email или пароль');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Вход</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required /></div>
        <div><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Пароль" required /></div>
        <button type="submit">Войти</button>
      </form>
      <p><a href="/register">Регистрация</a></p>
    </div>
  );
}