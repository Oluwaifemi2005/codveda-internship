import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Chat from './pages/Chat';

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return user ? <Chat /> : <Login />;
};

export default App;