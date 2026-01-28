
import React from 'react';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <div className="py-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
        <p className="text-xl text-slate-600 mb-16">Get hired faster with our pro features.</p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold mb-2">Basic</h3>
            <div className="mb-6">
              <span className="text-4xl font-extrabold">$0</span>
              <span className="text-slate-500"> / mo</span>
            </div>
            <ul className="text-left space-y-4 mb-8">
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> 1 Resume</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> Basic Templates</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> Web Download</li>
            </ul>
            <button className="w-full py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all">Get Started</button>
          </div>

          {/* Pro */}
          <div className="bg-white p-8 rounded-3xl border-2 border-blue-600 shadow-xl relative scale-105">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Most Popular</div>
            <h3 className="text-xl font-bold mb-2">Premium</h3>
            <div className="mb-6">
              <span className="text-4xl font-extrabold">$14</span>
              <span className="text-slate-500"> / mo</span>
            </div>
            <ul className="text-left space-y-4 mb-8">
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> Unlimited Resumes</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> AI Resume Review</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> Premium Templates</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> One-click Export</li>
            </ul>
            <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">Go Premium</button>
          </div>

          {/* Business */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold mb-2">Team</h3>
            <div className="mb-6">
              <span className="text-4xl font-extrabold">$29</span>
              <span className="text-slate-500"> / mo</span>
            </div>
            <ul className="text-left space-y-4 mb-8">
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> All Pro Features</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> Team Collaboration</li>
              <li className="flex items-center gap-2 text-slate-600"><Check size={18} className="text-blue-500" /> Branding Control</li>
            </ul>
            <button className="w-full py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
};
