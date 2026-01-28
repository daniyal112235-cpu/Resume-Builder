import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Check, ArrowRight, Star, Zap, Search } from 'lucide-react';
import { TEMPLATES } from '../../constants';
import { useResumeStore } from '../../store/useResumeStore';

export const Templates: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const { updateSettings } = useResumeStore();

  const categories = ['All', 'Professional', 'Modern', 'Creative', 'Simple'];

  const TemplateCard: React.FC<{ template: typeof TEMPLATES[0]; index: number }> = ({ template, index }) => (
    <div className="group">
      <div className="relative aspect-[1/1.414] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
        {/* Template Preview using CSS */}
        <div className="w-full h-full p-6 flex flex-col">
          {/* Template Header */}
          <div className="mb-6" style={{ backgroundColor: '#1e40af' }}>
            <div className="h-16 flex items-center justify-between px-6">
              <div className="text-white">
                <div className="text-lg font-bold">JOHN DOE</div>
                <div className="text-xs opacity-90">SOFTWARE ENGINEER</div>
              </div>
            </div>
          </div>

          {/* Template Content Preview */}
          <div className="space-y-4 flex-1">
            <div className="space-y-2">
              <div className="h-3 bg-slate-200 rounded"></div>
              <div className="h-3 bg-slate-200 rounded w-4/5"></div>
              <div className="h-3 bg-slate-200 rounded w-3/5"></div>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-slate-100 rounded"></div>
              <div className="h-2 bg-slate-100 rounded"></div>
              <div className="h-2 bg-slate-100 rounded w-4/5"></div>
            </div>
          </div>

          {/* Template Footer */}
          <div className="flex gap-2 mt-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-2 flex-1 bg-slate-100 rounded"></div>
            ))}
          </div>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-8 text-center">
          <div className="bg-blue-600 p-3 rounded-full mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <Search className="text-white w-6 h-6" />
          </div>
          <h3 className="text-white text-xl font-bold mb-2">{template.name}</h3>
          <p className="text-slate-200 text-sm mb-6">{template.description}</p>
          <Link
            to="/builder"
            onClick={() => updateSettings({ templateId: template.id as any })}
            className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-colors flex items-center gap-2"
          >
            Use This Template <ArrowRight size={18} />
          </Link>
        </div>

        {index === 1 && (
          <div className="absolute top-4 right-4 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            Popular
          </div>
        )}
      </div>
      <div className="mt-4 flex justify-between items-center px-2">
        <span className="font-bold text-slate-800">{template.name}</span>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />)}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Professional <span className="text-blue-600">Resume Templates</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Choose from our collection of ATS-friendly, professionally designed resume templates
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TEMPLATES.map((template, idx) => (
            <TemplateCard key={template.id} template={template} index={idx} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 mt-24">
        <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-[2rem] p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-blue-500 blur-3xl"></div>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 relative z-10">
            Start Building Your Resume Now
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto relative z-10">
            No credit card required. Create, edit, and download your resume for free.
          </p>
          <Link to="/builder" className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-900/40 relative z-10">
            Create My Resume Now <Zap size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};