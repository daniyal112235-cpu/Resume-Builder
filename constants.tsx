
import React from 'react';
import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 890',
    jobTitle: 'Senior Software Engineer',
    city: 'San Francisco',
    country: 'USA',
  },
  summary: 'Dedicated and innovative software engineer with 5+ years of experience in building scalable web applications. Expert in React, TypeScript, and cloud architecture.',
  experiences: [
    {
      id: '1',
      company: 'TechCorp Solutions',
      position: 'Senior Developer',
      startDate: '2020-01',
      endDate: 'Present',
      description: 'Lead a team of 5 developers to modernize the legacy e-commerce platform, resulting in a 40% increase in performance.',
    }
  ],
  educations: [
    {
      id: '1',
      school: 'University of California',
      degree: 'B.S. in Computer Science',
      startDate: '2014-09',
      endDate: '2018-05',
    }
  ],
  skills: [
    { id: '1', name: 'React', level: 5 },
    { id: '2', name: 'TypeScript', level: 4 },
    { id: '3', name: 'Node.js', level: 4 },
  ],
  languages: [
    { id: '1', name: 'English', level: 5 },
    { id: '2', name: 'Spanish', level: 3 },
  ],
  certifications: ['AWS Certified Solutions Architect', 'Google Professional Cloud Developer'],
  projects: [
    { id: '1', title: 'Open Source UI Library', description: 'Created a modular Tailwind-based UI library with 5k+ stars on GitHub.' }
  ],
  settings: {
    templateId: 'modern',
    themeColor: '#1e40af', // Blue-800
    fontFamily: 'Inter',
    fontSize: '14px',
    lineSpacing: 1.5,
  },
};

export const TEMPLATES = [
  { id: 'standard', name: 'Standard', description: 'Clean and traditional layout' },
  { id: 'modern', name: 'Modern', description: 'Two-column sidebar layout' },
  { id: 'compact', name: 'Compact', description: 'Dense layout for heavy experience' },
];

export const COLORS = [
  '#1e293b', // Slate-800
  '#1e40af', // Blue-800
  '#166534', // Green-800
  '#991b1b', // Red-800
  '#854d0e', // Yellow-800
  '#5b21b6', // Violet-800
];
