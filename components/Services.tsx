
import React from 'react';

const services = [
  {
    title: "Emergency Repairs",
    desc: "Burst pipes, major leaks, and sewer backups. We're on it 24/7.",
    icon: "💧",
    price: "$99 Diagnostic"
  },
  {
    title: "Water Heaters",
    desc: "Installation, repair, and maintenance for tank & tankless systems.",
    icon: "🔥",
    price: "Free Quote"
  },
  {
    title: "Drain Cleaning",
    desc: "Slow drains or total clogs—we use high-tech hydro-jetting.",
    icon: "🌀",
    price: "From $129"
  },
  {
    title: "Kitchen & Bath",
    desc: "Faucet replacement, toilet repair, and garbage disposal installs.",
    icon: "🚿",
    price: "From $149"
  },
  {
    title: "Pipe Relining",
    desc: "Fix cracked or leaking pipes without digging up your yard.",
    icon: "🛠️",
    price: "Free Quote"
  },
  {
    title: "Gas Line Service",
    desc: "Safe gas line installation and leak detection by certified experts.",
    icon: "⛽",
    price: "From $199"
  }
];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
        <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Complete Plumbing Solutions</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          From simple leaky faucets to complex commercial main line replacements, we handle everything with precision and care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, idx) => (
          <div key={idx} className="group p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-2xl transition-all hover:-translate-y-1 cursor-default">
            <div className="text-4xl mb-6">{s.icon}</div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {s.desc}
            </p>
            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <span className="text-blue-600 font-bold">{s.price}</span>
              <button className="text-sm font-bold text-gray-400 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
