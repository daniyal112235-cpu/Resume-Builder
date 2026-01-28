import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, Sparkles, Send, ArrowRight, FileText, Layout } from 'lucide-react';

export const CoverLetters: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-20 pb-32 bg-slate-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold text-xs uppercase tracking-widest mb-6">
              <Sparkles size={14} /> Included with every resume
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-8">
              Create matching<br/>
              <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">cover letters</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Stand out with a professional cover letter that matches your resume design. Use our builder to create a persuasive story in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/builder" className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Create Cover Letter <ArrowRight size={20} />
              </Link>
              <Link to="/templates" className="px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                View Examples
              </Link>
            </div>
          </div>
          
          <div className="relative">
            {/* Cover Letter Preview using CSS */}
            <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100 rotate-2 relative z-20">
              <div className="w-full aspect-[1/1.414] bg-white rounded-xl p-8 border border-slate-200">
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <div className="h-4 bg-slate-800 rounded mb-2"></div>
                    <div className="h-3 bg-slate-300 rounded w-32"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded w-4/5"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-slate-100 rounded"></div>
                    <div className="h-2 bg-slate-100 rounded"></div>
                    <div className="h-2 bg-slate-100 rounded"></div>
                    <div className="h-2 bg-slate-100 rounded w-3/5"></div>
                  </div>
                  <div className="space-y-3 mt-8">
                    <div className="h-3 bg-slate-300 rounded w-24"></div>
                    <div className="h-2 bg-slate-200 rounded w-32"></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-100 rounded-full blur-3xl opacity-60"></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="p-8 bg-blue-50 rounded-3xl">
            <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-100">
              <Mail size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Persuasive Messaging</h3>
            <p className="text-slate-600">Our builder suggests impactful phrases that help explain why you are the perfect fit for the role.</p>
          </div>
          <div className="p-8 bg-slate-50 rounded-3xl">
            <div className="bg-slate-900 w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6">
              <Layout size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Matching Designs</h3>
            <p className="text-slate-600">Sync your cover letter style with your resume to present a cohesive and professional brand.</p>
          </div>
          <div className="p-8 bg-indigo-50 rounded-3xl">
            <div className="bg-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-100">
              <Send size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">One-Click Export</h3>
            <p className="text-slate-600">Download your cover letter as a high-quality PDF, ready to be attached to your application.</p>
          </div>
        </div>
      </section>
    </div>
  );
};