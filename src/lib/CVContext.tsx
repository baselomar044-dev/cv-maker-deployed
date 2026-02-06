'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  CVData, 
  Experience, 
  Education, 
  Skill, 
  Language as LanguageType, 
  Certification, 
  Project,
  CoverLetter,
  CVVersion,
  CustomColors,
  defaultCVData,
  defaultColors,
} from '@/types/cv';
import { Language, translations, getTranslation } from './i18n';
import {
  getAllCVs,
  getActiveCV,
  setActiveCV,
  saveCV as saveToStorage,
  createNewCV as createNew,
  duplicateCV as duplicate,
  deleteCV as remove,
  getVersions,
  restoreVersion as restore,
  getCoverLetters,
  saveCoverLetter,
  createCoverLetter,
  deleteCoverLetter,
  getGeminiKey,
  setGeminiKey as saveGeminiKey,
  getLanguage,
  setLanguage as saveLanguage,
  isLoggedIn as checkLoggedIn,
  setLoggedIn as saveLoggedIn,
  exportAllData,
  importAllData,
} from './storage';
import { modifyCV, generateSmartSuggestions } from './gemini';

interface CVContextType {
  // CV Data
  cv: CVData;
  cvs: CVData[];
  activeCVId: string;
  
  // CV Actions
  updatePersonalInfo: (info: Partial<CVData['personalInfo']>) => void;
  updateSummary: (summary: string) => void;
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (fromIndex: number, toIndex: number) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addLanguage: (lang: LanguageType) => void;
  updateLanguage: (id: string, lang: Partial<LanguageType>) => void;
  removeLanguage: (id: string) => void;
  addCertification: (cert: Certification) => void;
  updateCertification: (id: string, cert: Partial<Certification>) => void;
  removeCertification: (id: string) => void;
  addProject: (proj: Project) => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  removeProject: (id: string) => void;
  
  // Template & Colors
  setTemplate: (templateId: string) => void;
  setCustomColors: (colors: CustomColors) => void;
  
  // Multiple CVs
  switchCV: (cvId: string) => void;
  createCV: (name: string) => void;
  duplicateCurrentCV: (newName: string) => void;
  deleteCurrentCV: () => boolean;
  renameCV: (name: string) => void;
  
  // Version History
  versions: CVVersion[];
  restoreVersion: (versionId: string) => void;
  
  // Cover Letters
  coverLetters: CoverLetter[];
  activeCoverLetter: CoverLetter | null;
  setActiveCoverLetter: (letter: CoverLetter | null) => void;
  updateCoverLetter: (letter: Partial<CoverLetter>) => void;
  createNewCoverLetter: () => void;
  removeCoverLetter: (id: string) => void;
  
  // Gemini AI
  geminiKey: string;
  setGeminiKey: (key: string) => void;
  aiLoading: boolean;
  applyAICommand: (command: string) => Promise<void>;
  smartSuggestions: string[];
  loadSmartSuggestions: () => Promise<void>;
  
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.ar) => string;
  
  // Auth
  isLoggedIn: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  
  // Import/Export
  exportData: () => string;
  importData: (json: string) => boolean;
  
  // Saving
  saveNow: () => void;
  lastSaved: Date | null;
}

const CVContext = createContext<CVContextType | undefined>(undefined);

const APP_PASSWORD = '1606';

export const CVProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cv, setCV] = useState<CVData>({ ...defaultCVData, id: 'default' });
  const [cvs, setCVs] = useState<CVData[]>([]);
  const [versions, setVersions] = useState<CVVersion[]>([]);
  const [coverLetters, setCoverLetters] = useState<CoverLetter[]>([]);
  const [activeCoverLetter, setActiveCoverLetter] = useState<CoverLetter | null>(null);
  const [geminiKey, setGeminiKeyState] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [smartSuggestions, setSmartSuggestions] = useState<string[]>([]);
  const [language, setLanguageState] = useState<Language>('ar');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Initialize
  useEffect(() => {
    const activeCV = getActiveCV();
    setCV(activeCV);
    setCVs(getAllCVs());
    setVersions(getVersions(activeCV.id));
    setCoverLetters(getCoverLetters(activeCV.id));
    setGeminiKeyState(getGeminiKey());
    setLanguageState(getLanguage());
    setIsLoggedIn(checkLoggedIn());
  }, []);

  const t = useCallback((key: keyof typeof translations.ar): string => {
    return getTranslation(language, key);
  }, [language]);

  // Auth
  const login = (password: string): boolean => {
    if (password === APP_PASSWORD) {
      setIsLoggedIn(true);
      saveLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    saveLoggedIn(false);
  };

  // Save CV
  const saveNow = useCallback(() => {
    saveToStorage(cv);
    setLastSaved(new Date());
    setVersions(getVersions(cv.id));
  }, [cv]);

  // Auto-save
  useEffect(() => {
    const timer = setTimeout(() => {
      if (cv.id && isLoggedIn) {
        saveNow();
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [cv, isLoggedIn, saveNow]);

  // Personal Info
  const updatePersonalInfo = (info: Partial<CVData['personalInfo']>) => {
    setCV(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }));
  };

  const updateSummary = (summary: string) => {
    setCV(prev => ({ ...prev, summary }));
  };

  // Experience
  const addExperience = (exp: Experience) => {
    setCV(prev => ({
      ...prev,
      experience: [...prev.experience, exp],
    }));
  };

  const updateExperience = (id: string, exp: Partial<Experience>) => {
    setCV(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, ...exp } : e),
    }));
  };

  const removeExperience = (id: string) => {
    setCV(prev => ({
      ...prev,
      experience: prev.experience.filter(e => e.id !== id),
    }));
  };

  const reorderExperience = (fromIndex: number, toIndex: number) => {
    setCV(prev => {
      const items = [...prev.experience];
      const [removed] = items.splice(fromIndex, 1);
      items.splice(toIndex, 0, removed);
      return { ...prev, experience: items };
    });
  };

  // Education
  const addEducation = (edu: Education) => {
    setCV(prev => ({
      ...prev,
      education: [...prev.education, edu],
    }));
  };

  const updateEducation = (id: string, edu: Partial<Education>) => {
    setCV(prev => ({
      ...prev,
      education: prev.education.map(e => e.id === id ? { ...e, ...edu } : e),
    }));
  };

  const removeEducation = (id: string) => {
    setCV(prev => ({
      ...prev,
      education: prev.education.filter(e => e.id !== id),
    }));
  };

  // Skills
  const addSkill = (skill: Skill) => {
    setCV(prev => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
  };

  const updateSkill = (id: string, skill: Partial<Skill>) => {
    setCV(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, ...skill } : s),
    }));
  };

  const removeSkill = (id: string) => {
    setCV(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id),
    }));
  };

  // Languages
  const addLanguage = (lang: LanguageType) => {
    setCV(prev => ({
      ...prev,
      languages: [...prev.languages, lang],
    }));
  };

  const updateLanguage = (id: string, lang: Partial<LanguageType>) => {
    setCV(prev => ({
      ...prev,
      languages: prev.languages.map(l => l.id === id ? { ...l, ...lang } : l),
    }));
  };

  const removeLanguage = (id: string) => {
    setCV(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l.id !== id),
    }));
  };

  // Certifications
  const addCertification = (cert: Certification) => {
    setCV(prev => ({
      ...prev,
      certifications: [...prev.certifications, cert],
    }));
  };

  const updateCertification = (id: string, cert: Partial<Certification>) => {
    setCV(prev => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === id ? { ...c, ...cert } : c),
    }));
  };

  const removeCertification = (id: string) => {
    setCV(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c.id !== id),
    }));
  };

  // Projects
  const addProject = (proj: Project) => {
    setCV(prev => ({
      ...prev,
      projects: [...prev.projects, proj],
    }));
  };

  const updateProject = (id: string, proj: Partial<Project>) => {
    setCV(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...proj } : p),
    }));
  };

  const removeProject = (id: string) => {
    setCV(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id),
    }));
  };

  // Template & Colors
  const setTemplate = (templateId: string) => {
    setCV(prev => ({ ...prev, templateId }));
  };

  const setCustomColors = (colors: CustomColors) => {
    setCV(prev => ({ ...prev, customColors: colors }));
  };

  // Multiple CVs
  const switchCV = (cvId: string) => {
    saveToStorage(cv);
    setActiveCV(cvId);
    const newActiveCV = getAllCVs().find(c => c.id === cvId);
    if (newActiveCV) {
      setCV(newActiveCV);
      setVersions(getVersions(cvId));
      setCoverLetters(getCoverLetters(cvId));
    }
    setCVs(getAllCVs());
  };

  const createCV = (name: string) => {
    saveToStorage(cv);
    const newCV = createNew(name);
    setCV(newCV);
    setCVs(getAllCVs());
    setVersions([]);
    setCoverLetters([]);
  };

  const duplicateCurrentCV = (newName: string) => {
    const duplicated = duplicate(cv.id, newName);
    if (duplicated) {
      setCVs(getAllCVs());
    }
  };

  const deleteCurrentCV = (): boolean => {
    const success = remove(cv.id);
    if (success) {
      const remaining = getAllCVs();
      setCVs(remaining);
      if (remaining.length > 0) {
        setCV(remaining[0]);
        setActiveCV(remaining[0].id);
      }
    }
    return success;
  };

  const renameCV = (name: string) => {
    setCV(prev => ({ ...prev, name }));
  };

  // Version History
  const restoreVersion = (versionId: string) => {
    const restored = restore(versionId);
    if (restored) {
      setCV(restored);
    }
  };

  // Cover Letters
  const updateCoverLetter = (letter: Partial<CoverLetter>) => {
    if (!activeCoverLetter) return;
    const updated = { ...activeCoverLetter, ...letter };
    saveCoverLetter(updated);
    setActiveCoverLetter(updated);
    setCoverLetters(getCoverLetters(cv.id));
  };

  const createNewCoverLetter = () => {
    const newLetter = createCoverLetter(cv.id);
    setActiveCoverLetter(newLetter);
    setCoverLetters(getCoverLetters(cv.id));
  };

  const removeCoverLetter = (id: string) => {
    deleteCoverLetter(id);
    if (activeCoverLetter?.id === id) {
      setActiveCoverLetter(null);
    }
    setCoverLetters(getCoverLetters(cv.id));
  };

  // Gemini AI
  const setGeminiKey = (key: string) => {
    setGeminiKeyState(key);
    saveGeminiKey(key);
  };

  const applyAICommand = async (command: string) => {
    if (!geminiKey) return;
    setAiLoading(true);
    try {
      const modified = await modifyCV(geminiKey, cv, command, language);
      setCV(modified);
    } catch (error) {
      console.error('AI command failed:', error);
    } finally {
      setAiLoading(false);
    }
  };

  const loadSmartSuggestions = async () => {
    if (!geminiKey) return;
    setAiLoading(true);
    try {
      const suggestions = await generateSmartSuggestions(geminiKey, cv, language);
      setSmartSuggestions(suggestions);
    } catch (error) {
      console.error('Failed to load suggestions:', error);
    } finally {
      setAiLoading(false);
    }
  };

  // Language
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    saveLanguage(lang);
  };

  // Import/Export
  const exportData = (): string => {
    return exportAllData();
  };

  const importData = (json: string): boolean => {
    const success = importAllData(json);
    if (success) {
      setCVs(getAllCVs());
      const activeCV = getActiveCV();
      setCV(activeCV);
      setVersions(getVersions(activeCV.id));
      setCoverLetters(getCoverLetters(activeCV.id));
    }
    return success;
  };

  return (
    <CVContext.Provider value={{
      cv,
      cvs,
      activeCVId: cv.id,
      updatePersonalInfo,
      updateSummary,
      addExperience,
      updateExperience,
      removeExperience,
      reorderExperience,
      addEducation,
      updateEducation,
      removeEducation,
      addSkill,
      updateSkill,
      removeSkill,
      addLanguage,
      updateLanguage,
      removeLanguage,
      addCertification,
      updateCertification,
      removeCertification,
      addProject,
      updateProject,
      removeProject,
      setTemplate,
      setCustomColors,
      switchCV,
      createCV,
      duplicateCurrentCV,
      deleteCurrentCV,
      renameCV,
      versions,
      restoreVersion,
      coverLetters,
      activeCoverLetter,
      setActiveCoverLetter,
      updateCoverLetter,
      createNewCoverLetter,
      removeCoverLetter,
      geminiKey,
      setGeminiKey,
      aiLoading,
      applyAICommand,
      smartSuggestions,
      loadSmartSuggestions,
      language,
      setLanguage,
      t,
      isLoggedIn,
      login,
      logout,
      exportData,
      importData,
      saveNow,
      lastSaved,
    }}>
      {children}
    </CVContext.Provider>
  );
};

export const useCV = () => {
  const context = useContext(CVContext);
  if (!context) {
    throw new Error('useCV must be used within a CVProvider');
  }
  return context;
};
