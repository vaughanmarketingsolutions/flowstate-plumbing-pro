
import React from 'react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    location: "Oakwood Estates",
    content: "Our water heater burst at 2 AM. FlowState had someone here in 45 minutes and fixed it before the sun came up. Absolute lifesavers!",
    rating: 5
  },
  {
    name: "Michael Chen",
    location: "Downtown",
    content: "Highly recommend their pipe relining service. They saved my landscaping and the price was exactly what they quoted upfront.",
    rating: 5
  },
  {
    name: "David Miller",
    location: "Suburban Heights",
    content: "Professional, clean, and fast. They even wore shoe covers inside. The AI diagnostic was surprisingly accurate too!",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">What Our Customers Say</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="flex text-yellow-400 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
              <p className="text-gray-700 italic mb-8">"{t.content}"</p>
            </div>
            <div className="flex items-center gap-4 border-t pt-6 border-gray-50">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
