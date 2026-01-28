
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { ResumeData, PersonalInfo, Experience, Education, Skill, Project } from '../types';
import { INITIAL_RESUME_DATA } from '../constants';

const LOCAL_STORAGE_KEY = 'resume_io_clone_data';

interface ResumeContextType {
  resumeData: ResumeData;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, updates: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, updates: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, updates: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, updates: Partial<Skill>) => void;
  removeLanguage: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addCertification: (cert: string) => void;
  removeCertification: (index: number) => void;
  updateCertification: (index: number, value: string) => void;
  updateSettings: (updates: Partial<ResumeData['settings']>) => void;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_RESUME_DATA;
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(resumeData));
  }, [resumeData]);

  const updatePersonalInfo = useCallback((info: Partial<PersonalInfo>) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info }
    }));
  }, []);

  const updateSummary = useCallback((summary: string) => {
    setResumeData(prev => ({ ...prev, summary }));
  }, []);

  const addExperience = useCallback(() => {
    const newExp: Experience = {
      id: Math.random().toString(36).substr(2, 9),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    setResumeData(prev => ({ ...prev, experiences: [...prev.experiences, newExp] }));
  }, []);

  const updateExperience = useCallback((id: string, updates: Partial<Experience>) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => exp.id === id ? { ...exp, ...updates } : exp)
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setResumeData(prev => ({ ...prev, experiences: prev.experiences.filter(exp => exp.id !== id) }));
  }, []);

  const addEducation = useCallback(() => {
    const newEdu: Education = {
      id: Math.random().toString(36).substr(2, 9),
      school: '',
      degree: '',
      startDate: '',
      endDate: '',
    };
    setResumeData(prev => ({ ...prev, educations: [...prev.educations, newEdu] }));
  }, []);

  const updateEducation = useCallback((id: string, updates: Partial<Education>) => {
    setResumeData(prev => ({
      ...prev,
      educations: prev.educations.map(edu => edu.id === id ? { ...edu, ...updates } : edu)
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setResumeData(prev => ({ ...prev, educations: prev.educations.filter(edu => edu.id !== id) }));
  }, []);

  const addSkill = useCallback(() => {
    const newSkill: Skill = { id: Math.random().toString(36).substr(2, 9), name: '', level: 3 };
    setResumeData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
  }, []);

  const updateSkill = useCallback((id: string, updates: Partial<Skill>) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  }, []);

  const removeSkill = useCallback((id: string) => {
    setResumeData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  }, []);

  const addLanguage = useCallback(() => {
    const newLang: Skill = { id: Math.random().toString(36).substr(2, 9), name: '', level: 3 };
    setResumeData(prev => ({ ...prev, languages: [...prev.languages, newLang] }));
  }, []);

  const updateLanguage = useCallback((id: string, updates: Partial<Skill>) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.map(l => l.id === id ? { ...l, ...updates } : l)
    }));
  }, []);

  const removeLanguage = useCallback((id: string) => {
    setResumeData(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) }));
  }, []);

  const addProject = useCallback(() => {
    const newProj: Project = { id: Math.random().toString(36).substr(2, 9), title: '', description: '', link: '' };
    setResumeData(prev => ({ ...prev, projects: [...prev.projects, newProj] }));
  }, []);

  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...updates } : p)
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setResumeData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  }, []);

  const addCertification = useCallback((cert: string) => {
    setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, cert] }));
  }, []);

  const removeCertification = useCallback((index: number) => {
    setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter((_, i) => i !== index) }));
  }, []);

  const updateCertification = useCallback((index: number, value: string) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map((c, i) => i === index ? value : c)
    }));
  }, []);

  const updateSettings = useCallback((updates: Partial<ResumeData['settings']>) => {
    setResumeData(prev => ({ ...prev, settings: { ...prev.settings, ...updates } }));
  }, []);

  const value = {
    resumeData,
    updatePersonalInfo,
    updateSummary,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addLanguage,
    updateLanguage,
    removeLanguage,
    addProject,
    updateProject,
    removeProject,
    addCertification,
    removeCertification,
    updateCertification,
    updateSettings,
    setResumeData
  };

  return React.createElement(ResumeContext.Provider, { value }, children);
};

export const useResumeStore = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResumeStore must be used within a ResumeProvider');
  }
  return context;
};
