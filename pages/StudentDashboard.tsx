
import React, { useState, useEffect } from 'react';

interface CourseMaterial {
  id: string;
  name: string;
  teacher: string;
  size: string;
  date: string;
  data: string; // The Base64 string from the teacher
}

const StudentDashboard: React.FC = () => {
  const [materials, setMaterials] = useState<CourseMaterial[]>([]);

  useEffect(() => {
    const syncFiles = () => {
      const saved = localStorage.getItem('sc_uploaded_materials');
      if (saved) {
        setMaterials(JSON.parse(saved));
      }
    };

    syncFiles();
    window.addEventListener('storage', syncFiles);
    return () => window.removeEventListener('storage', syncFiles);
  }, []);

  const handleView = (data: string) => {
    if (!data) {
      alert("Error: File data is missing.");
      return;
    }
    
    // Open the actual Base64 data in a new window using an iframe
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(`<iframe src="${data}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
      newWindow.document.title = "SuccessCorner - Resource Viewer";
    } else {
      alert("Please allow popups to view the document.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-20">
      {/* Page Header */}
      <div className="flex items-center justify-between bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Student Resource Library</h1>
          <p className="text-slate-400 text-sm font-medium mt-1">Access your course materials and study guides below.</p>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Status</p>
            <p className="text-sm font-bold text-green-500">Active Session</p>
          </div>
          <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          </div>
        </div>
      </div>

      {/* Main Resource List */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
        <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-6">
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">Recent Uploads</h3>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Latest Materials from Teachers</p>
          </div>
          <div className="bg-blue-50 text-[#1e40af] px-4 py-1.5 rounded-full text-xs font-black tracking-widest">
            {materials.length} TOTAL FILES
          </div>
        </div>

        <div className="grid gap-4">
          {materials.map((item) => (
            <div 
              key={item.id} 
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white rounded-2xl border border-slate-100 group hover:border-blue-400 hover:shadow-xl hover:shadow-blue-50/50 transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-blue-50 group-hover:scale-105 transition-all">
                  {item.name.toLowerCase().endsWith('.pdf') ? '📕' : '📄'}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                      {item.teacher}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {item.date} • {item.size}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleView(item.data)}
                className="mt-4 sm:mt-0 w-full sm:w-auto px-10 py-3 bg-[#1e40af] text-white font-black tracking-[0.15em] text-[11px] rounded-xl transition-all shadow-lg shadow-blue-200/50 hover:bg-blue-800 uppercase active:scale-95"
              >
                OPEN RESOURCE
              </button>
            </div>
          ))}
          
          {materials.length === 0 && (
            <div className="py-20 text-center">
              <span className="text-5xl block mb-4 grayscale opacity-20">📚</span>
              <p className="text-slate-400 font-bold">No materials have been uploaded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
