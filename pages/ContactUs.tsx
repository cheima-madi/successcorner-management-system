
import React, { useState } from 'react';

const ContactUs: React.FC = () => {
  const [status, setStatus] = useState<null | 'success'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        <div className="md:w-1/3 bg-[#f8fafc] p-12 border-r border-slate-100 space-y-12">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Address</h4>
              <p className="text-slate-500">Algeria, Constantine</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Phone</h4>
              <p className="text-slate-500">(941) 914-2202</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Email</h4>
              <p className="text-slate-500">SuccessCorner@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-12 bg-white">
          <h2 className="text-3xl font-bold text-blue-700 mb-2">Send us a message</h2>
          <p className="text-slate-500 mb-8">
            If you have any question or you need more informations about our school, 
            you can send us a message from here. It's our pleasure to help you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Enter your name" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-blue-500 outline-none transition" required />
            <input type="email" placeholder="Enter your email" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-blue-500 outline-none transition" required />
            <input type="tel" placeholder="Enter your phone number" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-blue-500 outline-none transition" />
            <textarea placeholder="Enter your message" rows={4} className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-blue-500 outline-none transition" required></textarea>
            
            <button 
              type="submit" 
              className="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg"
            >
              Send
            </button>
            
            {status === 'success' && (
                <p className="mt-4 text-green-600 font-medium">✓ Your message has been sent successfully!</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
