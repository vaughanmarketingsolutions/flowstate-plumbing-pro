
import React from 'react';

interface HeroProps {
  onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <section className="relative bg-gray-900 pt-32 pb-40 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2000" 
          alt="Professional Plumbing" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-blue-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-ping"></span>
            Available Now for Emergency Service
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Pipes Leaking? <br />
            <span className="text-blue-400">Flow Like New</span> Again.
          </h1>
          <p className="text-xl text-blue-50/80 mb-10 leading-relaxed max-w-lg">
            Stop worrying about water damage. Get top-rated, licensed plumbing experts at your door in under 2 hours. 100% Guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onBookNow}
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
            >
              Book Service Online
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
            </button>
            <a 
              href="tel:5551234567"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-lg font-bold px-8 py-4 rounded-xl shadow-lg transition-all text-center"
            >
              Emergency Call
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-blue-900 object-cover" 
                  src={`https://picsum.photos/100/100?random=${i}`} 
                  alt="Customer"
                />
              ))}
            </div>
            <div className="text-sm text-blue-100/80">
              <div className="flex text-yellow-400 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
              4.9/5 from 1,200+ Google Reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
