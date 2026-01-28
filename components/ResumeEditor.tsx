
import React from 'react';
import { User, FileText, Briefcase, GraduationCap, Star, Trash2, Plus, Globe, Award, FolderKanban, Languages as LangIcon } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

const SectionHeader: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2 pt-4 first:pt-0">
    <div className="text-blue-600">{icon}</div>
    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
  </div>
);

export const ResumeEditor: React.FC = () => {
  const { 
    resumeData, updatePersonalInfo, updateSummary, 
    addExperience, updateExperience, removeExperience,
    addEducation, updateEducation, removeEducation,
    addSkill, updateSkill, removeSkill,
    addLanguage, updateLanguage, removeLanguage,
    addProject, updateProject, removeProject,
    addCertification, updateCertification, removeCertification
  } = useResumeStore();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-8 max-w-full overflow-x-hidden pb-32">
      {/* Personal Info */}
      <section>
        <SectionHeader icon={<User size={20}/>} title="Personal Details" />
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">First Name</label>
            <input 
              type="text" 
              value={resumeData.personalInfo.firstName}
              onChange={(e) => updatePersonalInfo({ firstName: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
            />
          </div>
          <div className="col-span-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Name</label>
            <input 
              type="text" 
              value={resumeData.personalInfo.lastName}
              onChange={(e) => updatePersonalInfo({ lastName: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <div className="col-span-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Job Title</label>
            <input 
              type="text" 
              value={resumeData.personalInfo.jobTitle}
              onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              placeholder="e.g. Software Engineer"
            />
          </div>
          <div className="col-span-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</label>
            <input 
              type="email" 
              value={resumeData.personalInfo.email}
              onChange={(e) => updatePersonalInfo({ email: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <div className="col-span-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</label>
            <input 
              type="text" 
              value={resumeData.personalInfo.phone}
              onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <div className="col-span-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">City</label>
            <input 
              type="text" 
              value={resumeData.personalInfo.city}
              onChange={(e) => updatePersonalInfo({ city: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <div className="col-span-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Country</label>
            <input 
              type="text" 
              value={resumeData.personalInfo.country}
              onChange={(e) => updatePersonalInfo({ country: e.target.value })}
              className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
        </div>
      </section>

      {/* Summary */}
      <section>
        <SectionHeader icon={<FileText size={20}/>} title="Professional Summary" />
        <textarea 
          rows={4}
          value={resumeData.summary}
          onChange={(e) => updateSummary(e.target.value)}
          className="w-full mt-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-sm"
          placeholder="Write a brief overview of your career highlights..."
        />
      </section>

      {/* Experience */}
      <section>
        <SectionHeader icon={<Briefcase size={20}/>} title="Work Experience" />
        <div className="space-y-4">
          {resumeData.experiences.map((exp) => (
            <div key={exp.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 group relative">
              <button 
                onClick={() => removeExperience(exp.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Company</label>
                  <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Position</label>
                  <input type="text" value={exp.position} onChange={(e) => updateExperience(exp.id, { position: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Start Date</label>
                  <input type="text" value={exp.startDate} onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" placeholder="MM/YYYY" />
                </div>
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">End Date</label>
                  <input type="text" value={exp.endDate} onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" placeholder="MM/YYYY" />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                  <textarea rows={3} value={exp.description} onChange={(e) => updateExperience(exp.id, { description: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg resize-none text-sm" />
                </div>
              </div>
            </div>
          ))}
          <button onClick={addExperience} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-medium hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2 text-sm">
            <Plus size={16} /> Add Experience
          </button>
        </div>
      </section>

      {/* Education */}
      <section>
        <SectionHeader icon={<GraduationCap size={20}/>} title="Education" />
        <div className="space-y-4">
          {resumeData.educations.map((edu) => (
            <div key={edu.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 group relative">
              <button 
                onClick={() => removeEducation(edu.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">School</label>
                  <input type="text" value={edu.school} onChange={(e) => updateEducation(edu.id, { school: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Degree</label>
                  <input type="text" value={edu.degree} onChange={(e) => updateEducation(edu.id, { degree: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Start Date</label>
                  <input type="text" value={edu.startDate} onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" placeholder="MM/YYYY" />
                </div>
                <div className="col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">End Date</label>
                  <input type="text" value={edu.endDate} onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" placeholder="MM/YYYY" />
                </div>
              </div>
            </div>
          ))}
          <button onClick={addEducation} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-medium hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2 text-sm">
            <Plus size={16} /> Add Education
          </button>
        </div>
      </section>

      {/* Projects */}
      <section>
        <SectionHeader icon={<FolderKanban size={20}/>} title="Projects" />
        <div className="space-y-4">
          {resumeData.projects.map((proj) => (
            <div key={proj.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 group relative">
              <button onClick={() => removeProject(proj.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Project Title</label>
                  <input type="text" value={proj.title} onChange={(e) => updateProject(proj.id, { title: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                  <textarea rows={2} value={proj.description} onChange={(e) => updateProject(proj.id, { description: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg resize-none text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Link</label>
                  <input type="text" value={proj.link} onChange={(e) => updateProject(proj.id, { link: e.target.value })} className="w-full mt-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm" placeholder="https://..." />
                </div>
              </div>
            </div>
          ))}
          <button onClick={addProject} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-medium hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2 text-sm">
            <Plus size={16} /> Add Project
          </button>
        </div>
      </section>

      {/* Skills & Languages */}
      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <SectionHeader icon={<Star size={20}/>} title="Skills" />
          <div className="space-y-2">
            {resumeData.skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100 group">
                <input type="text" value={skill.name} onChange={(e) => updateSkill(skill.id, { name: e.target.value })} className="flex-1 bg-transparent border-none outline-none text-sm font-medium" placeholder="Skill" />
                <select value={skill.level} onChange={(e) => updateSkill(skill.id, { level: Number(e.target.value) })} className="text-[10px] bg-white border border-slate-200 rounded p-1">
                  {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}/5</option>)}
                </select>
                <button onClick={() => removeSkill(skill.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
              </div>
            ))}
            <button onClick={addSkill} className="w-full mt-2 py-2 border border-dashed border-slate-200 rounded-lg text-slate-500 hover:text-blue-500 hover:border-blue-500 transition-all text-xs font-bold uppercase tracking-wider">
              Add Skill
            </button>
          </div>
        </section>

        <section>
          <SectionHeader icon={<LangIcon size={20}/>} title="Languages" />
          <div className="space-y-2">
            {resumeData.languages.map((lang) => (
              <div key={lang.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100 group">
                <input type="text" value={lang.name} onChange={(e) => updateLanguage(lang.id, { name: e.target.value })} className="flex-1 bg-transparent border-none outline-none text-sm font-medium" placeholder="Language" />
                <select value={lang.level} onChange={(e) => updateLanguage(lang.id, { level: Number(e.target.value) })} className="text-[10px] bg-white border border-slate-200 rounded p-1">
                  {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}/5</option>)}
                </select>
                <button onClick={() => removeLanguage(lang.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
              </div>
            ))}
            <button onClick={addLanguage} className="w-full mt-2 py-2 border border-dashed border-slate-200 rounded-lg text-slate-500 hover:text-blue-500 hover:border-blue-500 transition-all text-xs font-bold uppercase tracking-wider">
              Add Language
            </button>
          </div>
        </section>
      </div>

      {/* Certifications */}
      <section>
        <SectionHeader icon={<Award size={20}/>} title="Certifications" />
        <div className="space-y-2">
          {resumeData.certifications.map((cert, idx) => (
            <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100 group">
              <input type="text" value={cert} onChange={(e) => updateCertification(idx, e.target.value)} className="flex-1 bg-transparent border-none outline-none text-sm font-medium" />
              <button onClick={() => removeCertification(idx)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
            </div>
          ))}
          <button onClick={() => addCertification('')} className="w-full mt-2 py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-medium hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2 text-sm">
            <Plus size={16} /> Add Certification
          </button>
        </div>
      </section>
    </div>
  );
};
