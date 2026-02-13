
import React from 'react';
import { UserRole, User } from '../types';

interface NavbarProps {
  role: UserRole;
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ role, user, onLogout }) => {
  const currentHash = window.location.hash || '#/';

  const navTo = (hash: string) => {
    window.location.hash = hash;
  };

  const handlePublicNav = (targetHash: string) => {
    // If a user is logged in (not a GUEST), prompt them to log out first
    if (role !== UserRole.GUEST) {
      const confirmLogout = window.confirm("You must log out to view public pages. Would you like to log out now?");
      if (confirmLogout) {
        onLogout();
      }
    } else {
      navTo(targetHash);
    }
  };

  const isActive = (hash: string) => {
    // Only highlight as active if we are actually a guest viewing these pages
    if (role !== UserRole.GUEST) return false;
    return currentHash === hash || (hash === '#/' && currentHash === '');
  };

  return (
    <nav className="bg-[#1e40af] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Section */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => handlePublicNav('#/')}
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
              <span className="text-[#1e40af] font-black text-xl">SC</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight leading-none">SuccessCorner</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-blue-200 font-medium">Academic Excellence</span>
            </div>
          </div>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-2">
            <button 
              onClick={() => handlePublicNav('#/')}
              className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${isActive('#/') ? 'bg-white text-[#1e40af] shadow-md' : 'hover:bg-blue-800/50 text-blue-100'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handlePublicNav('#/about')}
              className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${isActive('#/about') ? 'bg-white text-[#1e40af] shadow-md' : 'hover:bg-blue-800/50 text-blue-100'}`}
            >
              About Us
            </button>
            <button 
              onClick={() => handlePublicNav('#/contact')}
              className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${isActive('#/contact') ? 'bg-white text-[#1e40af] shadow-md' : 'hover:bg-blue-800/50 text-blue-100'}`}
            >
              Contact Us
            </button>
            
            {role !== UserRole.GUEST && (
              <div className="flex items-center gap-6 ml-6 border-l border-blue-400/30 pl-6">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold text-white">{user?.name}</span>
                  <span className="text-[10px] text-blue-200 uppercase font-medium">{role} Panel</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl font-bold transition-all duration-300 shadow-lg transform active:scale-95 text-sm"
                >
                  Log Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button className="p-2 rounded-lg bg-blue-800/50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
