
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-2xl">
                F
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                FlowState <span className="text-blue-500">Plumbing</span>
              </span>
            </div>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              The modern choice for plumbing in the tri-state area. We combine old-school reliability with new-school tech to give you the best experience possible.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'LI'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-lg mb-6">Services</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Residential Plumbing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Commercial Plumbing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Drain Cleaning</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Water Filtration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">24/7 Emergencies</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6">Contact Us</h5>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                123 Pipe Way, Suite 100<br />Metro City, ST 12345
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                hello@flowstateplumbing.com
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} FlowState Plumbing Professionals. All rights reserved. Licensed Master Plumber #1234567-B.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
