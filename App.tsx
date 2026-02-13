
import React, { useState, useEffect } from 'react';
import { UserRole, User } from './types';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import ContactUs from './pages/ContactUs';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(window.location.hash || '#/');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>(UserRole.GUEST);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const login = (user: User) => {
    setCurrentUser(user);
    setRole(user.role);
    window.location.hash = '#/dashboard';
  };

  const logout = () => {
    setCurrentUser(null);
    setRole(UserRole.GUEST);
    window.location.hash = '#/';
  };

  const renderContent = () => {
    const path = currentPath.split('?')[0];

    // PROTECTION: If logged in, visiting public landing pages redirects to dashboard view
    if (role !== UserRole.GUEST && (path === '#/' || path === '' || path === '#/about' || path === '#/login')) {
      if (role === UserRole.ADMIN) return <AdminDashboard currentPath={currentPath} />;
      if (role === UserRole.TEACHER) return <TeacherDashboard />;
      if (role === UserRole.STUDENT) return <StudentDashboard />;
    }

    // Public Routes
    if (path === '#/' || path === '') return <Home />;
    if (path === '#/about') return <About />;
    if (path === '#/login') return <Login onLogin={login} />;
    if (path === '#/contact') return <ContactUs />;

    // Protected Routes
    if (path === '#/dashboard') {
      if (role === UserRole.ADMIN) return <AdminDashboard currentPath={currentPath} />;
      if (role === UserRole.TEACHER) return <TeacherDashboard />;
      if (role === UserRole.STUDENT) return <StudentDashboard />;
      return <Login onLogin={login} />;
    }

    if (path === '#/unauthorized') {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-lg">
                    <h1 className="text-4xl font-bold text-red-600 mb-4">Whitelabel Error Page</h1>
                    <p className="text-gray-600 mb-2">This application has no explicit mapping for /error, so you are seeing this as a fallback.</p>
                    <p className="text-sm font-mono text-gray-500">{new Date().toString()}</p>
                    <p className="text-red-500 font-bold mt-4">There was an unexpected error (type=Forbidden, status=403).</p>
                    <button 
                        onClick={() => window.location.hash = '#/'}
                        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return <Home />;
  };

  const isDashboard = (currentPath.includes('/dashboard') || (role !== UserRole.GUEST && currentPath.includes('#/'))) && role !== UserRole.GUEST;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar role={role} onLogout={logout} user={currentUser} />
      <div className="flex flex-1 overflow-hidden">
        {isDashboard && <Sidebar role={role} user={currentUser} activePath={currentPath} onLogout={logout} />}
        <main className={`flex-1 overflow-y-auto ${isDashboard ? 'bg-slate-50' : ''}`}>
          <div className={`${isDashboard ? 'p-4 sm:p-8' : ''}`}>
            {renderContent()}
          </div>
        </main>
      </div>
      <footer className="bg-slate-800 text-white py-4 text-center text-xs">
        2024-2025 Constantine 2 Abdelhamid Mehri University | New technologies | TLSI Department
      </footer>
    </div>
  );
};

export default App;
