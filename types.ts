
export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
  city: string;
  country: string;
  photo?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  languages: Skill[];
  certifications: string[];
  projects: Project[];
  settings: {
    templateId: 'standard' | 'modern' | 'compact';
    themeColor: string;
    fontFamily: string;
    fontSize: string;
    lineSpacing: number;
  };
}

export enum SectionType {
  PERSONAL_INFO = 'Personal Information',
  SUMMARY = 'Professional Summary',
  EXPERIENCE = 'Work Experience',
  EDUCATION = 'Education',
  SKILLS = 'Skills',
  LANGUAGES = 'Languages',
  PROJECTS = 'Projects',
  CERTIFICATIONS = 'Certifications'
}
