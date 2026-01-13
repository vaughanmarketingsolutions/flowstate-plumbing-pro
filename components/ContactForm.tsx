
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          ✓
        </div>
        <h4 className="text-2xl font-bold text-gray-900 mb-2">Request Received!</h4>
        <p className="text-gray-600">A FlowState dispatcher will call you in the next 15 minutes to confirm.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-blue-600 font-bold hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
          <input 
            required
            type="text" 
            placeholder="John Doe"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label>
          <input 
            required
            type="tel" 
            placeholder="(555) 000-0000"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
        <input 
          required
          type="email" 
          placeholder="john@example.com"
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Service Needed</label>
        <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none appearance-none">
          <option>Emergency Repair</option>
          <option>Drain Cleaning</option>
          <option>Water Heater Issue</option>
          <option>New Installation</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Message (Optional)</label>
        <textarea 
          rows={3}
          placeholder="Briefly describe the issue..."
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none resize-none"
        ></textarea>
      </div>
      <button 
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-blue-200 transition-all transform active:scale-95"
      >
        Send Booking Request
      </button>
      <p className="text-center text-[11px] text-gray-400 mt-4">
        By submitting, you agree to receive SMS alerts regarding your service.
      </p>
    </form>
  );
};

export default ContactForm;
