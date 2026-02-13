
import React from 'react';
import { UserRole, User } from '../types';

interface SidebarProps {
  role: UserRole;
  user: User | null;
  activePath: string;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, user, activePath, onLogout }) => {
  const isAdmin = role === UserRole.ADMIN;
  const isStudent = role === UserRole.STUDENT;

  const isTabActive = (tabName: string) => {
    if (tabName === 'dashboard' && (activePath === '#/dashboard' || activePath === '#/dashboard/')) return true;
    if (tabName === 'contact' && activePath === '#/contact') return true;
    return activePath.includes(`tab=${tabName}`);
  };

  const navigate = (hash: string) => {
    if (hash === '#/dashboard#courses-list') {
      window.location.hash = '#/dashboard';
      setTimeout(() => {
        const element = document.getElementById('courses-list');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.location.hash = hash;
    }
  };

  const getLinkClass = (tabName: string) => {
    const active = isTabActive(tabName);
    return `w-full flex items-center p-3.5 rounded-xl transition-all duration-200 group mb-1 ${
      active 
        ? 'bg-blue-50 text-[#1e40af] font-bold shadow-sm' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
    }`;
  };

  const getInitials = (name: string = "User") => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };
  
  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-[calc(100vh-80px)] flex flex-col shadow-sm shrink-0">
      {/* Profile Section */}
      <div className="p-6 flex flex-col items-center border-b border-slate-50 bg-slate-50/30">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3 shadow-inner border-2 border-white overflow-hidden ring-4 ring-blue-50">
          <span className="text-xl text-blue-600 font-black tracking-tighter">{getInitials(user?.name)}</span>
        </div>
        <h3 className="text-md font-bold text-slate-800 text-center leading-tight px-2">{user?.name || "User"}</h3>
        <p className="text-[9px] text-blue-500 font-black uppercase tracking-[0.2em] mt-1.5 py-0.5 px-2 bg-blue-50 rounded-full">{role}</p>
      </div>

      <nav className="flex-1 p-4 space-y-0.5 overflow-y-auto">
        <div className="mb-2 px-3">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Navigation</p>
        </div>
        
        <button onClick={() => navigate('#/dashboard')} className={getLinkClass('dashboard')}>
          <span className="mr-3 text-lg">📊</span> 
          <span className="text-sm">Dashboard</span>
        </button>
        
        {isAdmin && (
          <>
            <div className="pt-4 pb-2 px-3">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Management</p>
            </div>
            <button onClick={() => navigate('#/dashboard?tab=students')} className={getLinkClass('students')}>
              <span className="mr-3 text-lg">🎓</span> 
              <span className="text-sm">Student Management</span>
            </button>
            <button onClick={() => navigate('#/dashboard?tab=teachers')} className={getLinkClass('teachers')}>
              <span className="mr-3 text-lg">👨‍🏫</span> 
              <span className="text-sm">Teacher Management</span>
            </button>
            <button onClick={() => navigate('#/dashboard?tab=messages')} className={getLinkClass('messages')}>
              <span className="mr-3 text-lg">📧</span> 
              <span className="text-sm">Messages</span>
            </button>
          </>
        )}
        
        {!isAdmin && role === UserRole.TEACHER && (
           <button onClick={() => navigate('#/dashboard#courses-list')} className={getLinkClass('course-materials')}>
              <span className="mr-3 text-lg">📁</span> 
              <span className="text-sm">Course Materials</span>
            </button>
        )}

        {isStudent && (
          <button onClick={() => navigate('#/contact')} className={getLinkClass('contact')}>
            <span className="mr-3 text-lg">📧</span> 
            <span className="text-sm">Contact Support</span>
          </button>
        )}
      </nav>

      <div className="p-4 border-t border-slate-50">
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 p-3 rounded-xl text-white bg-slate-900 hover:bg-red-600 transition-all font-bold text-sm shadow-lg transform active:scale-95"
        >
          <span className="text-base">🚪</span> Log Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
