import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Cours from './pages/Cours';
import CoursDetail from './pages/CoursDetail';
import Quiz from './pages/Quiz';
import Assistant from './pages/Assistant';
import Planning from './pages/Planning';
import Performances from './pages/Performances';
import Profil from './pages/Profil';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="loading-page" style={{ height: '100vh' }}>
      <div className="loading-spinner"></div>
      <span style={{ color: 'var(--gray-400)', fontSize: 13 }}>Chargement BacIA...</span>
    </div>
  );
  return user ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/dashboard" /> : children;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="cours" element={<Cours />} />
            <Route path="cours/:id" element={<CoursDetail />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="planning" element={<Planning />} />
            <Route path="performances" element={<Performances />} />
            <Route path="profil" element={<Profil />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
