import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import WorkoutEditor from './pages/WorkoutEditor';
import WorkoutDetails from './pages/WorkoutDetails';

// Guard for protected routes
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { status } = useAuth();
  
  if (status === 'unauthenticated') {
    return <Navigate to="/" replace />;
  }
  
  // While initializing, we might want to show a spinner, but for now we render children 
  // or nothing. Since our auth is local and sync-like fast, this is fine.
  return <>{children}</>;
};

// Guard for public routes (redirect to dashboard if logged in)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { status } = useAuth();
  
  if (status === 'authenticated') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
      <Route path="/auth" element={<PublicRoute><Auth /></PublicRoute>} />
      
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/add-workout" element={<PrivateRoute><WorkoutEditor /></PrivateRoute>} />
      <Route path="/edit-workout/:id" element={<PrivateRoute><WorkoutEditor /></PrivateRoute>} />
      <Route path="/workout/:id" element={<PrivateRoute><WorkoutDetails /></PrivateRoute>} />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AuthProvider>
  );
};

export default App;