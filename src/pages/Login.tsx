import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Milk, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);
    
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
    
    setLoading(false);
  };

  const demoUsers = [
    { email: 'admin@farm.com', role: 'Admin', password: 'demo123' },
    { email: 'vet@farm.com', role: 'Veterinarian', password: 'demo123' },
    { email: 'milker@farm.com', role: 'Milker', password: 'demo123' },
    { email: 'caretaker@farm.com', role: 'Caretaker', password: 'demo123' }
  ];

  return (
    <div className="min-h-screen animated-gradient flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Milk className="w-16 h-16 text-purple-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Dairy Farm</h1>
          <p className="text-gray-400">Management System</p>
        </div>

        {/* Login Form */}
        <div className="glass-card rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Login</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 glass-effect rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 glass-effect rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogIn className="w-5 h-5" />
              <span>{loading ? 'Logging in...' : 'Login'}</span>
            </button>
          </form>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 glass-card rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Demo Credentials:</h3>
          <div className="space-y-2">
            {demoUsers.map((user, index) => (
              <div
                key={index}
                onClick={() => {
                  setEmail(user.email);
                  setPassword(user.password);
                }}
                className="glass-effect rounded-lg p-3 cursor-pointer hover:bg-white/10 transition-colors duration-200"
              >
                <p className="text-white text-sm font-medium">{user.role}</p>
                <p className="text-gray-400 text-xs">{user.email}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-3 text-center">
            Click on any role to auto-fill credentials (Password: demo123)
          </p>
        </div>
      </div>
    </div>
  );
}
