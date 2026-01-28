import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Zap, Shield, FileText, ArrowRight, Users, Award } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-sm mb-8 animate-bounce">
            <Zap size={16} /> Trusted by over 20M users worldwide
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
            The #1 professional<br />
            <span className="text-blue-600">resume builder</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12">
            Build a resume that gets you hired. Our field-tested templates follow exact resume rules that employers look for.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/builder" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
              Create My Resume <ArrowRight size={20} />
            </Link>
            <Link to="/templates" className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-full text-lg hover:bg-slate-50 transition-all">
              View Templates
            </Link>
          </div>

          <div className="mt-20 relative max-w-5xl mx-auto">
            {/* Resume Preview using CSS */}
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-8">
              <div className="flex">
                {/* Left Sidebar */}
                <div className="w-1/3 bg-blue-800 text-white p-6 rounded-xl">
                  <div className="mb-8">
                    <div className="h-4 bg-white/20 rounded mb-2"></div>
                    <div className="h-3 bg-white/10 rounded w-3/4"></div>
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="space-y-2">
                        <div className="h-2 bg-white/20 rounded"></div>
                        <div className="h-2 bg-white/20 rounded w-2/3"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Content */}
                <div className="w-2/3 p-6">
                  <div className="mb-8">
                    <div className="h-5 bg-slate-800 rounded mb-3"></div>
                    <div className="space-y-2">
                      <div className="h-2 bg-slate-200 rounded"></div>
                      <div className="h-2 bg-slate-200 rounded"></div>
                      <div className="h-2 bg-slate-200 rounded w-4/5"></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i}>
                        <div className="h-4 bg-slate-800 rounded mb-2"></div>
                        <div className="h-2 bg-slate-100 rounded mb-1"></div>
                        <div className="h-2 bg-slate-100 rounded w-3/4"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need to land the job</h2>
            <p className="text-slate-600">Built by recruitment experts to maximize your interview chances.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Zap className="text-orange-500" size={24} />, title: 'Real-time Editing', desc: 'See your changes instantly with our live preview tool.' },
              { icon: <Shield className="text-green-500" size={24} />, title: 'ATS-Friendly', desc: 'Our templates are optimized for Applicant Tracking Systems.' },
              { icon: <CheckCircle className="text-blue-500" size={24} />, title: 'Expert Guidance', desc: 'Pre-written phrases and smart suggestions for every section.' },
              { icon: <Users className="text-purple-500" size={24} />, title: '20M+ Users', desc: 'Join millions who have landed jobs with our resumes.' },
              { icon: <Award className="text-yellow-500" size={24} />, title: 'Proven Results', desc: 'Field-tested templates with higher interview rates.' },
              { icon: <FileText className="text-indigo-500" size={24} />, title: 'Free Download', desc: 'Download your resume as PDF for free, no watermarks.' },
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};