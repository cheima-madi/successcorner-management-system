
import React, { useState, useEffect, useMemo } from 'react';
import { User, UserRole, Message } from '../types';

interface AdminDashboardProps {
  currentPath: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentPath }) => {
  // Derive active tab directly from URL hash (Source of Truth)
  const activeTab = useMemo(() => {
    if (currentPath.includes('tab=students')) return 'students';
    if (currentPath.includes('tab=teachers')) return 'teachers';
    if (currentPath.includes('tab=messages')) return 'messages';
    return 'overview';
  }, [currentPath]);
  
  // Persistence: State initialized from localStorage or defaults
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('sc_users');
      return saved ? JSON.parse(saved) : [
        { id: 101, name: 'Lina Boularas', email: 'lina@gmail.com', age: 21, role: UserRole.STUDENT },
        { id: 102, name: 'Insaf Boularas', email: 'insaf@gmail.com', age: 27, role: UserRole.STUDENT },
        { id: 201, name: 'Abdelkoui Feriel', email: 'feriel@gmail.com', age: 35, role: UserRole.TEACHER },
      ];
    } catch (e) {
      return [];
    }
  });
  
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = localStorage.getItem('sc_messages');
      return saved ? JSON.parse(saved) : [
        { id: 1, name: 'Nada Boularas', email: 'NadaBoularas@gmail.com', phone: '0657937177', message: 'Hello, I have a question about the registration.' }
      ];
    } catch (e) {
      return [];
    }
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', age: '', role: UserRole.STUDENT });

  // Persistence: Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('sc_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sc_messages', JSON.stringify(messages));
  }, [messages]);

  const navigateToTab = (tab: string) => {
    const targetHash = tab === 'overview' ? `#/dashboard` : `#/dashboard?tab=${tab}`;
    window.location.hash = targetHash;
  };

  const handleOpenForm = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, age: user.age.toString(), role: user.role });
    } else {
      setEditingUser(null);
      setFormData({ 
        name: '', 
        email: '', 
        age: '', 
        role: activeTab === 'teachers' ? UserRole.TEACHER : UserRole.STUDENT 
      });
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: editingUser ? editingUser.id : (users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 100),
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age),
      role: formData.role
    };

    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? newUser : u));
    } else {
      setUsers(prev => [...prev, newUser]);
    }
    handleCloseForm();
  };

  // Immediate deletion without blocking dialogs
  const handleDelete = (id: number) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const handleDeleteMessage = (id: number) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const currentList = useMemo(() => {
     return users.filter(u => 
      activeTab === 'students' ? u.role === UserRole.STUDENT : u.role === UserRole.TEACHER
    );
  }, [users, activeTab]);

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto pb-10">
      {/* Dynamic Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight">
            {activeTab === 'overview' && 'System Dashboard Overview'}
            {activeTab === 'students' && 'Student Management'}
            {activeTab === 'teachers' && 'Teacher Management'}
            {activeTab === 'messages' && 'Message Center'}
          </h1>
          <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">
            Dashboard / <span className="text-blue-500">{activeTab}</span>
          </p>
        </div>
        {(activeTab === 'students' || activeTab === 'teachers') && (
          <button 
            onClick={() => handleOpenForm()}
            className="bg-[#1e40af] text-white px-5 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition shadow-lg flex items-center gap-2 transform active:scale-95 text-sm"
          >
            <span className="text-lg">+</span> 
            <span>Create New {activeTab === 'students' ? 'Student' : 'Teacher'}</span>
          </button>
        )}
      </header>

      {/* Stats Quick View - Clickable Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button 
          onClick={() => navigateToTab('students')}
          className={`p-4 rounded-xl text-left transition-all duration-300 border ${activeTab === 'students' ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-200' : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'} transform active:scale-95`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className={`${activeTab === 'students' ? 'text-blue-100' : 'text-slate-400'} text-[9px] font-black uppercase tracking-widest`}>Total Students</p>
              <h3 className="text-2xl font-black mt-0.5">{users.filter(u=>u.role===UserRole.STUDENT).length}</h3>
            </div>
            <span className="text-2xl">🎓</span>
          </div>
        </button>
        <button 
          onClick={() => navigateToTab('teachers')}
          className={`p-4 rounded-xl text-left transition-all duration-300 border ${activeTab === 'teachers' ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-200' : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'} transform active:scale-95`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className={`${activeTab === 'teachers' ? 'text-blue-100' : 'text-slate-400'} text-[9px] font-black uppercase tracking-widest`}>Total Teachers</p>
              <h3 className="text-2xl font-black mt-0.5">{users.filter(u=>u.role===UserRole.TEACHER).length}</h3>
            </div>
            <span className="text-2xl">👨‍🏫</span>
          </div>
        </button>
        <button 
          onClick={() => navigateToTab('messages')}
          className={`p-4 rounded-xl text-left transition-all duration-300 border ${activeTab === 'messages' ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-200' : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'} transform active:scale-95`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className={`${activeTab === 'messages' ? 'text-blue-100' : 'text-slate-400'} text-[9px] font-black uppercase tracking-widest`}>Messages</p>
              <h3 className="text-2xl font-black mt-0.5">{messages.length}</h3>
            </div>
            <span className="text-2xl">📧</span>
          </div>
        </button>
      </div>

      {/* Main Content Area */}
      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
             <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-blue-500"></span>
               Recent Students
             </h3>
             <div className="space-y-4">
                {users.filter(u => u.role === UserRole.STUDENT).slice(0, 3).map(user => (
                   <div key={user.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">{user.name.charAt(0)}</div>
                         <span className="text-sm font-bold text-slate-700">{user.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">#{user.id}</span>
                   </div>
                ))}
             </div>
             <button onClick={() => navigateToTab('students')} className="w-full mt-6 py-2 text-sm font-bold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition">View All Students</button>
          </div>
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
             <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-orange-500"></span>
               Quick Messages
             </h3>
             <div className="space-y-4">
                {messages.slice(0, 2).map(m => (
                   <div key={m.id} className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs font-bold text-slate-800">{m.name}</p>
                      <p className="text-[11px] text-slate-500 italic mt-1 truncate">"{m.message}"</p>
                   </div>
                ))}
             </div>
             <button onClick={() => navigateToTab('messages')} className="w-full mt-6 py-2 text-sm font-bold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition">Go to Inbox</button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            {activeTab === 'messages' ? (
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Sender Details</th>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {messages.map(m => (
                    <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-400 text-xs">#{m.id}</td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800 text-sm">{m.name}</p>
                        <p className="text-[10px] text-slate-400">{m.email}</p>
                        <p className="text-[10px] text-blue-500 font-bold">{m.phone}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-slate-600 text-sm italic truncate max-w-md">"{m.message}"</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleDeleteMessage(m.id)}
                          className="bg-red-50 text-red-600 px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm"
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Full Name</th>
                    <th className="px-6 py-4">Email Address</th>
                    <th className="px-6 py-4">Age</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentList.map(user => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 font-mono text-slate-400 text-xs">#{user.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center font-black text-blue-600 text-[10px]">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-bold text-slate-800 text-sm">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm font-medium">{user.email}</td>
                      <td className="px-6 py-4 font-bold text-slate-700 text-sm">{user.age}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleOpenForm(user)}
                            className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                          >
                            EDIT
                          </button>
                          <button 
                            onClick={() => handleDelete(user.id)}
                            className="bg-red-50 text-red-600 px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all"
                          >
                            DELETE
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {((activeTab === 'messages' && messages.length === 0) || (activeTab !== 'messages' && currentList.length === 0)) && (
              <div className="px-6 py-12 text-center">
                 <div className="text-4xl mb-2">📭</div>
                 <h3 className="text-md font-bold text-slate-800">No records found</h3>
                 <p className="text-slate-400 text-xs mt-1">Add a new entry or check your message center.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-scale-up border border-slate-200">
            <div className="px-6 py-5 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-black text-slate-800">
                {editingUser ? 'Edit Profile' : `Add ${activeTab === 'students' ? 'Student' : 'Teacher'}`}
              </h2>
              <button onClick={handleCloseForm} className="text-slate-400 hover:text-slate-800 text-2xl transition">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 outline-none transition-all font-bold text-sm"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 outline-none transition-all font-bold text-sm"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Age</label>
                  <input 
                    type="number" 
                    value={formData.age}
                    onChange={e => setFormData({...formData, age: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 outline-none transition-all font-bold text-sm"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</label>
                  <select 
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 outline-none transition-all font-bold text-sm"
                  >
                    <option value={UserRole.STUDENT}>STUDENT</option>
                    <option value={UserRole.TEACHER}>TEACHER</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-lg font-bold text-xs hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-[#1e40af] text-white rounded-lg font-bold text-xs hover:bg-blue-800 shadow-md transition-all active:scale-95"
                >
                  {editingUser ? 'Save Changes' : 'Confirm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
