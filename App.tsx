
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import TrustBar from './components/TrustBar';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero onBookNow={() => {
          document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
        }} />
        
        <TrustBar />
        
        <section id="services" className="py-20 bg-white">
          <Services />
        </section>

        <section id="ai-help" className="py-20 bg-blue-50">
          <div className="max-container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
                Smart Plumbing Diagnostics
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Got a mysterious leak or a strange sound? Chat with our AI expert for an instant preliminary diagnosis.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100">
              <AIChat />
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-20 bg-gray-50">
          <Testimonials />
        </section>

        <section id="booking" className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                Ready to Fix Your Plumbing Woes?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Join 5,000+ happy homeowners in the area. Our licensed plumbers are available 24/7 for emergencies. No hidden fees, just expert service.
              </p>
              <ul className="space-y-4">
                {[
                  "Licensed & Insured Professionals",
                  "2-Hour Arrival Windows",
                  "100% Satisfaction Guarantee",
                  "Honest Upfront Pricing"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Book Your Appointment</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      {/* Floating Chat Trigger for Mobile */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          <span className="hidden md:inline font-semibold">AI Diagnostic</span>
        </button>
      )}

      {isChatOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-end p-6 pointer-events-none">
          <div className="w-full max-w-md h-[600px] bg-white rounded-2xl shadow-2xl border border-blue-100 flex flex-col pointer-events-auto overflow-hidden">
            <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-bold">FlowState AI Diagnostic</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:bg-blue-700 p-1 rounded">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <AIChat />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
