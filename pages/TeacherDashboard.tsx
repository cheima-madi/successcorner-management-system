
import React, { useState, useEffect } from 'react';

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  date: string;
  teacher: string;
  data: string; // Base64 encoded file content
}

const TeacherDashboard: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>(() => {
    const saved = localStorage.getItem('sc_uploaded_materials');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('sc_uploaded_materials', JSON.stringify(files));
  }, [files]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    // LocalStorage has limits (usually 5-10MB). We check for 5MB to be safe.
    if (file.size > 5 * 1024 * 1024) {
      alert("File is too large for this demo. Please upload a file smaller than 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Data = e.target?.result as string;
      
      const newFile: UploadedFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        date: new Date().toLocaleDateString(),
        teacher: 'Dr. ABDELKOUI.F',
        data: base64Data
      };

      setFiles(prev => [newFile, ...prev]);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleView = (data: string) => {
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(`<iframe src="${data}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-24">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-[#1e40af] tracking-tight">Resource Management</h2>
          <p className="text-slate-500 mt-2">Upload course materials for your students (Max 5MB for demo)</p>
        </div>
        
        <label 
          onDragEnter={handleDrag} 
          onDragLeave={handleDrag} 
          onDragOver={handleDrag} 
          onDrop={handleDrop}
          className={`relative block p-16 border-4 border-dashed rounded-[2rem] text-center cursor-pointer transition-all duration-300 ${dragActive ? 'border-blue-500 bg-blue-50/50 scale-[1.02]' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}`}
        >
          <input 
            type="file" 
            className="hidden" 
            onChange={handleInputChange}
            accept=".pdf,.jpg,.jpeg,.png,.txt"
          />
          
          <div className="flex flex-col items-center">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-transform ${dragActive ? 'scale-110 bg-blue-100' : 'bg-slate-100'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-12 w-12 ${dragActive ? 'text-blue-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800">Drop your files here</h3>
            <p className="text-slate-500 mt-2 italic font-medium">Support for PDF, Images, Text (Max 5MB)</p>
            <span className="mt-6 px-8 py-3 bg-[#1e40af] text-white rounded-xl font-black text-sm hover:bg-blue-800 transition shadow-lg inline-block transform active:scale-95 uppercase tracking-wider">Browse Computer</span>
          </div>
        </label>
      </div>

      <div id="courses-list" className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 scroll-mt-28">
          <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-6">
            <div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">Your Uploaded Courses</h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Resource Repository</p>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black tracking-widest">{files.length} FILES TOTAL</span>
            </div>
          </div>
          
          <div className="grid gap-4">
              {files.map(file => (
                  <div key={file.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 group hover:border-blue-400 hover:shadow-lg hover:shadow-blue-50/50 transition-all duration-300">
                      <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-blue-50 group-hover:scale-105 transition-all">
                            {file.name.toLowerCase().endsWith('.pdf') ? '📕' : '📄'}
                          </div>
                          <div>
                              <p className="font-bold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">{file.name}</p>
                              <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">Uploaded {file.date} • {file.size}</p>
                          </div>
                      </div>
                      <div className="flex gap-3 mt-4 sm:mt-0 w-full sm:w-auto">
                          <button 
                            onClick={() => handleView(file.data)}
                            className="flex-1 sm:flex-none px-6 py-2.5 text-blue-600 font-black tracking-[0.15em] text-[10px] bg-blue-50 hover:bg-blue-600 hover:text-white rounded-xl transition-all shadow-sm uppercase active:scale-95"
                          >
                            VIEW
                          </button>
                          <button 
                            onClick={() => removeFile(file.id)}
                            className="flex-1 sm:flex-none px-6 py-2.5 text-red-600 font-black tracking-[0.15em] text-[10px] bg-red-50 hover:bg-red-600 hover:text-white rounded-xl transition-all shadow-sm uppercase active:scale-95"
                          >
                            REMOVE
                          </button>
                      </div>
                  </div>
              ))}
              {files.length === 0 && (
                <div className="py-24 text-center">
                  <div className="text-6xl mb-4 grayscale opacity-30">📁</div>
                  <h4 className="text-lg font-bold text-slate-400">No course materials found</h4>
                  <p className="text-slate-300 text-sm mt-1">Start by dragging a file into the upload zone above.</p>
                </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
