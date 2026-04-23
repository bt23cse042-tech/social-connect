import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Feed from './components/Feed';
import Profile from './components/Profile';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setCurrentPage('feed');
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentPage('feed');
  };

  const handleSignup = (user) => {
    setCurrentUser(user);
    setCurrentPage('feed');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setCurrentPage('login');
  };

  return (
    <div className="app">
      {currentUser && (
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="logo">🚀 Social Connect</h1>
            <div className="nav-links">
              <button onClick={() => setCurrentPage('feed')}>Feed</button>
              <button onClick={() => setCurrentPage('profile')}>Profile</button>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          </div>
        </nav>
      )}

      <main className="main-content">
        {!currentUser ? (
          <>
            {currentPage === 'login' ? (
              <Login onLogin={handleLogin} />
            ) : (
              <Signup onSignup={handleSignup} />
            )}
            <div className="auth-switch">
              {currentPage === 'login' ? (
                <button onClick={() => setCurrentPage('signup')}>Need an account? Sign up</button>
              ) : (
                <button onClick={() => setCurrentPage('login')}>Already have an account? Login</button>
              )}
            </div>
          </>
        ) : (
          <>
            {currentPage === 'feed' && <Feed currentUser={currentUser} />}
            {currentPage === 'profile' && <Profile userId={currentUser.id} currentUser={currentUser} />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
