
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-2xl shadow-lg">
            F
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-blue-900 hidden sm:block">
            FlowState <span className="text-blue-500">Plumbing</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
          <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#ai-help" className="hover:text-blue-600 transition-colors">AI Diagnostics</a>
          <a href="#testimonials" className="hover:text-blue-600 transition-colors">Reviews</a>
          <a href="#booking" className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-100 transition-all">Schedule Appointment</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href="tel:5551234567" className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            <span className="hidden xs:inline">Call (555) 123-4567</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
