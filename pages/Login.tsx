
import React, { useState } from 'react';
import { UserRole, User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified login logic for demo
    if (username.toLowerCase().includes('admin')) {
      onLogin({ id: 1, name: 'Nada Boularas', email: 'NadaBoularas@gmail.com', age: 20, role: UserRole.ADMIN });
    } else if (username.toLowerCase().includes('teacher')) {
      onLogin({ id: 2, name: 'Abdelkoui Feriel', email: 'AbdelkouiFeriel@gmail.com', age: 35, role: UserRole.TEACHER });
    } else if (username.toLowerCase().includes('student')) {
      onLogin({ id: 3, name: 'Malak Idri', email: 'MalakIdri@gmail.com', age: 20, role: UserRole.STUDENT });
    } else {
      setError('Invalid credentials. Use "admin", "teacher", or "student" to test.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Login</h2>
          <p className="text-slate-500 mt-2">Enter your credentials to continue</p>
        </div>
        
        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <label className="text-sm font-semibold text-slate-600 block mb-2">Username:</label>
            <div className="relative">
                <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border-b-2 border-slate-200 focus:border-blue-500 focus:outline-none transition pl-10"
                placeholder="Enter username"
                required
                />
                <span className="absolute left-3 top-3.5 text-slate-400">👤</span>
            </div>
          </div>
          
          <div className="relative">
            <label className="text-sm font-semibold text-slate-600 block mb-2">Password:</label>
            <div className="relative">
                <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border-b-2 border-slate-200 focus:border-blue-500 focus:outline-none transition pl-10"
                placeholder="Enter password"
                required
                />
                <span className="absolute left-3 top-3.5 text-slate-400">🔒</span>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-[#1e40af] text-white rounded-xl font-bold hover:bg-blue-800 transition shadow-lg transform active:scale-95"
          >
            Login
          </button>
        </form>
        <div className="mt-8 text-center text-xs text-slate-400">
          Tip: Use "admin", "teacher", or "student" to bypass auth.
        </div>
      </div>
    </div>
  );
};

export default Login;
