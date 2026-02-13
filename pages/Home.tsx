
import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] bg-white overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-1/2 h-full bg-blue-50 rounded-full blur-3xl opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <h1 className="text-6xl lg:text-8xl font-black text-[#1e40af] leading-[1.1]">
              LEARN TODAY <br/>
              <span className="text-orange-500">FOR THE FUTURE</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
              SuccessCorner is a vibrant learning community dedicated to academic excellence. 
              We provide a supportive and inclusive environment where students are 
              encouraged to explore their potential and develop critical skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button 
                onClick={() => window.location.hash = '#/about'}
                className="px-10 py-5 bg-[#1e40af] text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:bg-blue-800 transition transform hover:-translate-y-1"
              >
                Learn More
              </button>
              <button 
                onClick={() => window.location.hash = '#/login'}
                className="px-10 py-5 bg-orange-500 text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:bg-orange-600 transition transform hover:-translate-y-1"
              >
                Start Journey
              </button>
            </div>
          </div>

          <div className="flex-1 relative max-w-md lg:max-w-none">
            <div className="relative z-10 w-full aspect-square bg-slate-200 rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Students studying" 
                className="w-full h-full object-cover -rotate-3 scale-110"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl z-20 border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">1k+</div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Students</p>
                  <p className="text-xs text-slate-400">Enrolled this year</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
