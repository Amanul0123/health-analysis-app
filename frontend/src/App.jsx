import React, { useState, useEffect } from 'react';
import { Heart, LogOut, User } from 'lucide-react';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import HealthForm from './components/HealthForm';
import ResultDashboard from './components/ResultDashboard';
import HealthHistory from './components/HealthHistory';

export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [view, setView] = useState('dashboard');
  const [currentResult, setCurrentResult] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (newToken, userData) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setView('dashboard');
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setView('dashboard');
  };

  const handleFormSubmit = (result) => {
    setCurrentResult(result);
    setView('result');
  };

  if (!token) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="w-8 h-8 text-indigo-600 mr-2" />
              <span className="text-xl font-bold text-gray-800">HealthTrack</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-8 px-4">
        {view === 'dashboard' && (
          <Dashboard user={user} onNavigate={setView} />
        )}

        {view === 'form' && (
          <HealthForm
            onSubmit={handleFormSubmit}
            onCancel={() => setView('dashboard')}
          />
        )}

        {view === 'result' && currentResult && (
          <ResultDashboard
            result={currentResult}
            onBack={() => setView('dashboard')}
          />
        )}

        {view === 'history' && (
          <HealthHistory onBack={() => setView('dashboard')} />
        )}
      </div>
    </div>
  );
}