import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/auth/AuthContext';
import { Shell } from './components/layout/Shell';
import { Splash } from './components/auth/Splash';
import { LoginForm } from './components/auth/LoginForm';
import { SignupForm } from './components/auth/SignupForm';
import { Dashboard } from './components/dashboard/Dashboard';
import { TestFlow } from './components/test/TestFlow';
import { History } from './components/test/History';
import { Toaster } from './components/ui/sonner';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <>{children}</> : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Shell>
          <Routes>
            <Route path="/splash" element={<Splash />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/signup" element={<SignupForm />} />
            
            <Route path="/" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            
            <Route path="/test" element={
              <PrivateRoute>
                <TestFlow />
              </PrivateRoute>
            } />
            
            <Route path="/history" element={
              <PrivateRoute>
                <History />
              </PrivateRoute>
            } />

            <Route path="/profile" element={
              <PrivateRoute>
                <div className="flex flex-col items-center justify-center h-full text-slate-500">
                  <p>Módulo de Perfil em desenvolvimento</p>
                </div>
              </PrivateRoute>
            } />

            <Route path="/settings" element={
              <PrivateRoute>
                <div className="flex flex-col items-center justify-center h-full text-slate-500">
                  <p>Módulo de Configurações em desenvolvimento</p>
                </div>
              </PrivateRoute>
            } />

            <Route path="*" element={<Navigate to="/splash" />} />
          </Routes>
        </Shell>
        <Toaster position="top-center" />
      </AuthProvider>
    </BrowserRouter>
  );
}
