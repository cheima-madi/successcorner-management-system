
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-[#1e40af] mb-6">Welcome to SuccessCorner</h2>
          <div className="space-y-4 text-lg text-slate-600">
            <p>
              At SuccessCorner, we are committed to shaping the future by providing a nurturing 
              environment where students can learn, grow, and excel.
            </p>
            <p>
              With a legacy of academic excellence and a passion for innovation, our school is 
              dedicated to empowering students to become confident, compassionate, and capable 
              leaders of tomorrow.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <span className="text-3xl block mb-2">🎓</span>
                <h4 className="font-bold text-blue-900">Expert Faculty</h4>
                <p className="text-sm text-slate-600">Learning from the best in the industry.</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                <span className="text-3xl block mb-2">🚀</span>
                <h4 className="font-bold text-orange-900">Modern Labs</h4>
                <p className="text-sm text-slate-600">Hands-on experience with latest tech.</p>
            </div>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="w-80 h-80 bg-slate-100 rounded-full flex items-center justify-center p-8 shadow-inner">
             <img src="https://picsum.photos/seed/school/400/400" alt="Education" className="rounded-full shadow-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
