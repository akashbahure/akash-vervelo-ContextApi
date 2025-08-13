import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export const Profile = () => {
 const {user} =useAuth();
 const {theme} = useTheme();

  return (
    <div
      style={{
        background: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        padding: '1rem',
      }}
    >
      <h2>Profile</h2>
      <p>{user ? `Logged in as ${user.name}........` : 'Not logged in'}</p>
    </div>
  );
};