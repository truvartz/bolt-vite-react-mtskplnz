import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Animals from './pages/Animals';
import Milk from './pages/Milk';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

// Placeholder components for remaining modules
function Reproduction() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Reproduction Management</h1>
      <p className="text-gray-400">Track heat detection, inseminations, pregnancies, and births</p>
    </div>
  );
}

function Feeding() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Feeding & Ration Management</h1>
      <p className="text-gray-400">Manage feed stocks, rations, and consumption</p>
    </div>
  );
}

function Health() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Health & Treatment Management</h1>
      <p className="text-gray-400">Track diseases, treatments, and milk withdrawal periods</p>
    </div>
  );
}

function DryPeriod() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Dry Period Management</h1>
      <p className="text-gray-400">Manage dry-off dates, close-up periods, and metabolic risks</p>
    </div>
  );
}

function Calves() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Calf & Young Animal Management</h1>
      <p className="text-gray-400">Track calf births, feeding, health, and development</p>
    </div>
  );
}

function Finance() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Finance & Economics</h1>
      <p className="text-gray-400">Monitor income, expenses, and profitability</p>
    </div>
  );
}

function Reports() {
  return (
    <div className="glass-card rounded-xl p-8 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Reports & Decision Support</h1>
      <p className="text-gray-400">Generate comprehensive reports and analytics</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="animals" element={<Animals />} />
            <Route path="reproduction" element={<Reproduction />} />
            <Route path="milk" element={<Milk />} />
            <Route path="feeding" element={<Feeding />} />
            <Route path="health" element={<Health />} />
            <Route path="dry-period" element={<DryPeriod />} />
            <Route path="calves" element={<Calves />} />
            <Route path="finance" element={<Finance />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
