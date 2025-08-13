
import './App.css'
import { AuthProvider } from './contexts/AuthProvider';
import { ThemeProvider } from './contexts/ThemeProvider';
import { Header } from './components/Header';
import { Profile } from './components/Profile';
import { ThemeToggle } from './components/ThemeToggle';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <div style={{ padding: '2rem' }}>
          <Header />
          <ThemeToggle />
          <Profile />
        </div>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;