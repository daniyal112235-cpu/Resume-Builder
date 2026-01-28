
import React from 'react';
import { ResumeData } from '../types';
import { Mail, Phone, MapPin, Globe, FolderKanban, Award, Languages as LangIcon } from 'lucide-react';

interface PreviewProps {
  data: ResumeData;
  zoom?: number;
}

export const ResumePreview: React.FC<PreviewProps> = ({ data, zoom = 1 }) => {
  const { personalInfo, summary, experiences, educations, skills, languages, certifications, projects, settings } = data;

  const ModernTemplate = () => (
    <div className="flex h-full min-h-[297mm]">
      {/* Sidebar */}
      <div 
        className="w-[35%] p-8 text-white h-full" 
        style={{ backgroundColor: settings.themeColor }}
      >
        <div className="mb-10">
          <h1 className="text-2xl font-black uppercase tracking-widest leading-none">
            {personalInfo.firstName}<br/>{personalInfo.lastName}
          </h1>
          <p className="text-[10px] opacity-90 mt-3 font-bold tracking-[0.2em] uppercase border-t border-white/20 pt-3">{personalInfo.jobTitle}</p>
        </div>

        <div className="space-y-4 mb-10">
          <h3 className="text-xs font-black border-b border-white/20 pb-1 uppercase tracking-widest opacity-60">Contact</h3>
          <div className="flex items-center gap-3 text-[10px] break-all"><Mail size={12} className="shrink-0"/> {personalInfo.email}</div>
          <div className="flex items-center gap-3 text-[10px]"><Phone size={12} className="shrink-0"/> {personalInfo.phone}</div>
          <div className="flex items-center gap-3 text-[10px]"><MapPin size={12} className="shrink-0"/> {personalInfo.city}, {personalInfo.country}</div>
        </div>

        <div className="space-y-6 mb-10">
          <h3 className="text-xs font-black border-b border-white/20 pb-1 uppercase tracking-widest opacity-60">Skills</h3>
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.id} className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold">
                  <span>{skill.name}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-white" style={{ width: `${(skill.level / 5) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {languages.length > 0 && (
          <div className="space-y-4 mb-10">
            <h3 className="text-xs font-black border-b border-white/20 pb-1 uppercase tracking-widest opacity-60">Languages</h3>
            <div className="space-y-3">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between items-center text-[10px]">
                  <span className="font-bold">{lang.name}</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(v => (
                      <div key={v} className={`w-1.5 h-1.5 rounded-full ${v <= lang.level ? 'bg-white' : 'bg-white/20'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-[65%] p-10 bg-white">
        <section className="mb-10">
          <h3 className="text-sm font-black uppercase tracking-widest border-b-2 pb-1 mb-4" style={{ color: settings.themeColor, borderColor: settings.themeColor }}>Profile</h3>
          <p className="text-[11px] leading-relaxed text-slate-700">{summary}</p>
        </section>

        <section className="mb-10">
          <h3 className="text-sm font-black uppercase tracking-widest border-b-2 pb-1 mb-5" style={{ color: settings.themeColor, borderColor: settings.themeColor }}>Experience</h3>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-[11px] font-black text-slate-900 uppercase">{exp.position}</h4>
                  <span className="text-[9px] text-slate-400 font-bold tracking-wider">{exp.startDate} — {exp.endDate}</span>
                </div>
                <p className="text-[10px] font-bold mb-2" style={{ color: settings.themeColor }}>{exp.company}</p>
                <p className="text-[10px] text-slate-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h3 className="text-sm font-black uppercase tracking-widest border-b-2 pb-1 mb-5" style={{ color: settings.themeColor, borderColor: settings.themeColor }}>Education</h3>
          <div className="space-y-6">
            {educations.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="text-[11px] font-black text-slate-900 uppercase">{edu.school}</h4>
                  <span className="text-[9px] text-slate-400 font-bold tracking-wider">{edu.startDate} — {edu.endDate}</span>
                </div>
                <p className="text-[10px] text-slate-600 font-bold italic">{edu.degree}</p>
              </div>
            ))}
          </div>
        </section>

        {projects.length > 0 && (
          <section className="mb-10">
            <h3 className="text-sm font-black uppercase tracking-widest border-b-2 pb-1 mb-5" style={{ color: settings.themeColor, borderColor: settings.themeColor }}>Projects</h3>
            <div className="space-y-6">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h4 className="text-[11px] font-black text-slate-900 uppercase mb-1">{proj.title}</h4>
                  <p className="text-[10px] text-slate-600 leading-relaxed mb-1">{proj.description}</p>
                  {proj.link && <a href={proj.link} className="text-[9px] font-bold text-blue-600 underline" target="_blank" rel="noopener noreferrer">{proj.link}</a>}
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h3 className="text-sm font-black uppercase tracking-widest border-b-2 pb-1 mb-5" style={{ color: settings.themeColor, borderColor: settings.themeColor }}>Certifications</h3>
            <ul className="list-disc list-inside space-y-2">
              {certifications.map((cert, idx) => (
                <li key={idx} className="text-[10px] text-slate-700 font-medium">{cert}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );

  const StandardTemplate = () => (
    <div className="p-16 h-full bg-white">
      <header className="text-center mb-12 border-b-2 pb-8" style={{ borderColor: settings.themeColor }}>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-lg text-slate-500 font-bold uppercase tracking-[0.2em] mb-4">{personalInfo.jobTitle}</p>
        <div className="flex justify-center flex-wrap gap-x-8 gap-y-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><Mail size={12} style={{ color: settings.themeColor }}/> {personalInfo.email}</span>
          <span className="flex items-center gap-1.5"><Phone size={12} style={{ color: settings.themeColor }}/> {personalInfo.phone}</span>
          <span className="flex items-center gap-1.5"><MapPin size={12} style={{ color: settings.themeColor }}/> {personalInfo.city}, {personalInfo.country}</span>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-8 space-y-10">
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: settings.themeColor }}>Summary</h3>
            <p className="text-[11px] leading-relaxed text-slate-700 font-medium">{summary}</p>
          </section>

          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-6" style={{ color: settings.themeColor }}>Professional Experience</h3>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-wider">{exp.position}</h4>
                    <span className="text-[9px] font-bold text-slate-400 italic">{exp.startDate} — {exp.endDate}</span>
                  </div>
                  <p className="text-[10px] font-black text-slate-700 mb-3">{exp.company}</p>
                  <p className="text-[10px] text-slate-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          {projects.length > 0 && (
            <section>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-6" style={{ color: settings.themeColor }}>Key Projects</h3>
              <div className="space-y-6">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <h4 className="text-[11px] font-black text-slate-900 uppercase mb-1">{proj.title}</h4>
                    <p className="text-[10px] text-slate-600 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-4 space-y-10 border-l border-slate-100 pl-8">
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: settings.themeColor }}>Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="px-2 py-1 bg-slate-50 border border-slate-100 text-[9px] font-bold text-slate-700 rounded uppercase tracking-wider">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: settings.themeColor }}>Education</h3>
            {educations.map((edu) => (
              <div key={edu.id} className="mb-6">
                <h4 className="font-black text-slate-900 text-[10px] uppercase mb-0.5">{edu.school}</h4>
                <p className="text-[10px] text-slate-600 font-bold mb-0.5 italic">{edu.degree}</p>
                <p className="text-[9px] text-slate-400 font-bold">{edu.startDate} — {edu.endDate}</p>
              </div>
            ))}
          </section>

          {languages.length > 0 && (
            <section>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: settings.themeColor }}>Languages</h3>
              <div className="space-y-2">
                {languages.map(lang => (
                  <div key={lang.id} className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    <span>{lang.name}</span>
                    <span style={{ color: settings.themeColor }}>{lang.level}/5</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: settings.themeColor }}>Certifications</h3>
              <div className="space-y-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="text-[9px] font-bold text-slate-600 flex gap-2">
                    <Award size={10} className="shrink-0" style={{ color: settings.themeColor }}/>
                    <span className="uppercase tracking-wider">{cert}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );

  const CompactTemplate = () => (
    <div className="p-10 h-full bg-white text-slate-800">
      <div className="flex justify-between items-start border-b-4 pb-6 mb-6" style={{ borderColor: settings.themeColor }}>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-2">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-sm font-bold uppercase tracking-[0.25em]" style={{ color: settings.themeColor }}>{personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-[10px] font-bold text-slate-500 space-y-0.5">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.city}, {personalInfo.country}</p>
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="text-[11px] font-black uppercase tracking-widest mb-2 flex items-center gap-2 border-b border-slate-100 pb-1">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: settings.themeColor }}></span>
            Professional Summary
          </h3>
          <p className="text-[10px] leading-relaxed italic">{summary}</p>
        </section>

        <section>
          <h3 className="text-[11px] font-black uppercase tracking-widest mb-3 flex items-center gap-2 border-b border-slate-100 pb-1">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: settings.themeColor }}></span>
            Experience
          </h3>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-center mb-0.5">
                  <span className="text-[10px] font-black">{exp.position} — <span style={{ color: settings.themeColor }}>{exp.company}</span></span>
                  <span className="text-[9px] font-bold text-slate-400">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="text-[10px] text-slate-600 leading-tight">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-8">
          <section>
            <h3 className="text-[11px] font-black uppercase tracking-widest mb-3 flex items-center gap-2 border-b border-slate-100 pb-1">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: settings.themeColor }}></span>
              Education
            </h3>
            {educations.map((edu) => (
              <div key={edu.id} className="mb-3">
                <p className="text-[10px] font-black uppercase">{edu.school}</p>
                <p className="text-[9px] font-bold text-slate-500 italic">{edu.degree}</p>
                <p className="text-[9px] text-slate-400">{edu.startDate} – {edu.endDate}</p>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-[11px] font-black uppercase tracking-widest mb-3 flex items-center gap-2 border-b border-slate-100 pb-1">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: settings.themeColor }}></span>
              Skills & Languages
            </h3>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {skills.map(s => <span key={s.id} className="text-[9px] font-bold border px-1.5 py-0.5 rounded-sm bg-slate-50 border-slate-100">{s.name}</span>)}
              </div>
              <div className="space-y-1">
                {languages.map(l => (
                  <div key={l.id} className="flex justify-between text-[9px] font-bold text-slate-500 uppercase">
                    <span>{l.name}</span>
                    <span style={{ color: settings.themeColor }}>{l.level}/5</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {projects.length > 0 && (
          <section>
            <h3 className="text-[11px] font-black uppercase tracking-widest mb-3 flex items-center gap-2 border-b border-slate-100 pb-1">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: settings.themeColor }}></span>
              Projects
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <p className="text-[10px] font-black mb-0.5">{proj.title}</p>
                  <p className="text-[9px] text-slate-600 leading-tight">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );

  return (
    <div 
      id="resume-preview" 
      className="resume-page transition-all origin-top"
      style={{ transform: `scale(${zoom})` }}
    >
      {settings.templateId === 'modern' ? <ModernTemplate /> : 
       settings.templateId === 'compact' ? <CompactTemplate /> :
       <StandardTemplate />}
    </div>
  );
};
