
import React from 'react';

const TrustBar: React.FC = () => {
  return (
    <div className="bg-white border-y border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
        <div className="flex items-center gap-2 font-black text-xl text-gray-400">
          <span className="text-2xl">🛡️</span> LICENSED
        </div>
        <div className="flex items-center gap-2 font-black text-xl text-gray-400">
          <span className="text-2xl">✅</span> INSURED
        </div>
        <div className="flex items-center gap-2 font-black text-xl text-gray-400">
          <span className="text-2xl">⭐</span> TOP RATED
        </div>
        <div className="flex items-center gap-2 font-black text-xl text-gray-400">
          <span className="text-2xl">🏗️</span> OSHA CERTIFIED
        </div>
        <div className="flex items-center gap-2 font-black text-xl text-gray-400">
          <span className="text-2xl">💧</span> EPA COMPLIANT
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
