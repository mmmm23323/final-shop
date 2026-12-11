import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem' }}>
      <h1 style={{ fontSize: '5rem', color: 'var(--accent)' }}>404</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>Страница не найдена</p>
      <Link to="/" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Вернуться на главную</Link>
    </div>
  );
}