
import React, { useState } from 'react';
import { ResumeEditor } from '../../components/ResumeEditor';
import { ResumePreview } from '../../components/ResumePreview';
import { useResumeStore } from '../../store/useResumeStore';
import { Download, Layout, Palette, ZoomIn, ZoomOut, Save, Sparkles } from 'lucide-react';
import { COLORS, TEMPLATES } from '../../constants';

export const Builder: React.FC = () => {
  const { resumeData, updateSettings } = useResumeStore();
  const [zoom, setZoom] = useState(0.7);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Toolbar */}
      <div className="sticky top-16 w-full bg-white border-b border-slate-200 z-50 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Layout size={18} className="text-slate-400" />
            <select 
              value={resumeData.settings.templateId}
              onChange={(e) => updateSettings({ templateId: e.target.value as any })}
              className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          
          <div className="flex items-center gap-2 border-l pl-6">
            <Palette size={18} className="text-slate-400" />
            <div className="flex gap-2">
              {COLORS.map(color => (
                <button 
                  key={color} 
                  onClick={() => updateSettings({ themeColor: color })}
                  className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-125 ${resumeData.settings.themeColor === color ? 'border-slate-400 scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-1">
            <button onClick={() => setZoom(Math.max(0.4, zoom - 0.1))} className="p-1 hover:bg-white rounded transition-colors" title="Zoom Out"><ZoomOut size={16} /></button>
            <span className="text-xs font-bold text-slate-500 w-12 text-center">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(Math.min(1.2, zoom + 0.1))} className="p-1 hover:bg-white rounded transition-colors" title="Zoom In"><ZoomIn size={16} /></button>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
          >
            <Download size={18} /> Export PDF
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor Pane */}
        <div className="w-[500px] border-r border-slate-200 overflow-y-auto bg-white p-4 custom-scrollbar">
          <ResumeEditor />
        </div>

        {/* Preview Pane */}
        <div className="flex-1 bg-slate-200/50 overflow-auto p-12 flex flex-col items-center justify-start custom-scrollbar relative">
          <div className="mb-6 flex items-center gap-2 px-4 py-1.5 bg-white/50 backdrop-blur-sm rounded-full border border-white/80 shadow-sm animate-pulse no-print">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
              Live Preview <Sparkles size={10} className="text-blue-500" />
            </span>
          </div>
          
          <div className="shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out">
            <ResumePreview data={resumeData} zoom={zoom} />
          </div>
          
          <div className="h-20 shrink-0 no-print" /> {/* Bottom Spacer */}
        </div>
      </div>
    </div>
  );
};
