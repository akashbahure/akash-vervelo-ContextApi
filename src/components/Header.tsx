import { useAuth } from '../contexts/AuthContext';

export const Header = () => {
  const { user, login, logout } = useAuth();

  return (
    <header style={{ padding: '1rem', background: '#f0f0f0' }}>
      {user ? (
        <>
          <span>Welcome, {user.name}! </span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={() => login('Akash Bahure')}>Login</button>
      )}
    </header>
  );
};