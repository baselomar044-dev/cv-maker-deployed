// CV Data Types

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
  photo?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category?: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'basic' | 'conversational' | 'professional' | 'fluent' | 'native';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  startDate?: string;
  endDate?: string;
}

export interface CVData {
  id: string;
  name: string;
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  certifications: Certification[];
  projects: Project[];
  templateId: string;
  customColors: CustomColors;
  createdAt: string;
  updatedAt: string;
}

export interface CustomColors {
  primary: string;
  accent: string;
  text: string;
  background: string;
}

export interface CoverLetter {
  id: string;
  cvId: string;
  recipientName: string;
  companyName: string;
  jobPosition: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ATSResult {
  score: number;
  passed: boolean;
  issues: ATSIssue[];
  suggestions: string[];
}

export interface ATSIssue {
  type: 'error' | 'warning' | 'info';
  section: string;
  message: string;
  fix?: string;
}

export interface CVVersion {
  id: string;
  cvId: string;
  data: CVData;
  timestamp: string;
  description?: string;
}

export interface Template {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  thumbnail?: string;
  category: 'professional' | 'creative' | 'modern' | 'minimal';
}

export const defaultColors: CustomColors = {
  primary: '#2563eb',
  accent: '#3b82f6',
  text: '#1f2937',
  background: '#ffffff',
};

export const defaultCVData: CVData = {
  id: '',
  name: 'السيرة الذاتية الرئيسية',
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  languages: [],
  certifications: [],
  projects: [],
  templateId: 'modern',
  customColors: defaultColors,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const defaultCoverLetter: CoverLetter = {
  id: '',
  cvId: '',
  recipientName: '',
  companyName: '',
  jobPosition: '',
  content: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
