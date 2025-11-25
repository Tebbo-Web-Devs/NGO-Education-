import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import FacilitatorDashboard from './pages/FacilitatorDashboard';
import SupervisorDashboard from './pages/SupervisorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

const ProtectedRoute = ({ children, requiredRole }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">NGO Education Data Collection</div>
      <div className="navbar-user">
        <span>{user.name} ({user.role})</span>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [showNav, setShowNav] = useState(false);
  const [authCheckComplete, setAuthCheckComplete] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setShowNav(true);
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }
    setAuthCheckComplete(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setShowNav(false);
    window.location.href = '/login';
  };

  const handleLoginSuccess = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setShowNav(true);
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }
  };

  if (!authCheckComplete) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      {showNav && user && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route path="/login" element={<Auth onLoginSuccess={handleLoginSuccess} />} />
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {user?.role === 'facilitator' && <FacilitatorDashboard />}
              {user?.role === 'supervisor' && <SupervisorDashboard />}
              {user?.role === 'admin' && <AdminDashboard />}
            </ProtectedRoute>
          }
        />

        <Route
          path="/facilitator"
          element={
            <ProtectedRoute requiredRole="facilitator">
              <FacilitatorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/supervisor"
          element={
            <ProtectedRoute requiredRole="supervisor">
              <SupervisorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/unauthorized" element={<div className="error-page">Access Denied</div>} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
