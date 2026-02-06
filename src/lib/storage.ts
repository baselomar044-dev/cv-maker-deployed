import { CVData, defaultCVData, CoverLetter, CVVersion, defaultCoverLetter } from '@/types/cv';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEYS = {
  CVS: 'cv_maker_cvs',
  ACTIVE_CV: 'cv_maker_active_cv',
  COVER_LETTERS: 'cv_maker_cover_letters',
  VERSIONS: 'cv_maker_versions',
  GEMINI_KEY: 'cv_maker_gemini_key',
  LANGUAGE: 'cv_maker_language',
  LOGGED_IN: 'cv_maker_logged_in',
};

const MAX_VERSIONS = 20;

// CV Management
export const getAllCVs = (): CVData[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.CVS);
  if (!stored) {
    const defaultCV = { ...defaultCVData, id: uuidv4() };
    saveCVs([defaultCV]);
    return [defaultCV];
  }
  return JSON.parse(stored);
};

export const saveCVs = (cvs: CVData[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.CVS, JSON.stringify(cvs));
};

export const getActiveCV = (): CVData => {
  if (typeof window === 'undefined') return { ...defaultCVData, id: uuidv4() };
  const cvs = getAllCVs();
  const activeId = localStorage.getItem(STORAGE_KEYS.ACTIVE_CV);
  const activeCV = cvs.find(cv => cv.id === activeId);
  return activeCV || cvs[0] || { ...defaultCVData, id: uuidv4() };
};

export const setActiveCV = (cvId: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.ACTIVE_CV, cvId);
};

export const saveCV = (cv: CVData): void => {
  const cvs = getAllCVs();
  const index = cvs.findIndex(c => c.id === cv.id);
  const updatedCV = { ...cv, updatedAt: new Date().toISOString() };
  
  if (index >= 0) {
    cvs[index] = updatedCV;
  } else {
    cvs.push(updatedCV);
  }
  
  saveCVs(cvs);
  saveVersion(updatedCV);
};

export const createNewCV = (name: string): CVData => {
  const newCV: CVData = {
    ...defaultCVData,
    id: uuidv4(),
    name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  const cvs = getAllCVs();
  cvs.push(newCV);
  saveCVs(cvs);
  setActiveCV(newCV.id);
  
  return newCV;
};

export const duplicateCV = (cvId: string, newName: string): CVData | null => {
  const cvs = getAllCVs();
  const original = cvs.find(cv => cv.id === cvId);
  
  if (!original) return null;
  
  const duplicate: CVData = {
    ...original,
    id: uuidv4(),
    name: newName,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  cvs.push(duplicate);
  saveCVs(cvs);
  
  return duplicate;
};

export const deleteCV = (cvId: string): boolean => {
  const cvs = getAllCVs();
  if (cvs.length <= 1) return false;
  
  const filtered = cvs.filter(cv => cv.id !== cvId);
  saveCVs(filtered);
  
  const activeId = localStorage.getItem(STORAGE_KEYS.ACTIVE_CV);
  if (activeId === cvId) {
    setActiveCV(filtered[0].id);
  }
  
  return true;
};

// Version History
export const getVersions = (cvId: string): CVVersion[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.VERSIONS);
  if (!stored) return [];
  
  const allVersions: CVVersion[] = JSON.parse(stored);
  return allVersions
    .filter(v => v.cvId === cvId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export const saveVersion = (cv: CVData): void => {
  if (typeof window === 'undefined') return;
  
  const stored = localStorage.getItem(STORAGE_KEYS.VERSIONS);
  let allVersions: CVVersion[] = stored ? JSON.parse(stored) : [];
  
  const newVersion: CVVersion = {
    id: uuidv4(),
    cvId: cv.id,
    data: { ...cv },
    timestamp: new Date().toISOString(),
  };
  
  allVersions.push(newVersion);
  
  // Keep only last MAX_VERSIONS per CV
  const cvVersions = allVersions.filter(v => v.cvId === cv.id);
  if (cvVersions.length > MAX_VERSIONS) {
    const toRemove = cvVersions
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .slice(0, cvVersions.length - MAX_VERSIONS);
    
    allVersions = allVersions.filter(v => !toRemove.find(r => r.id === v.id));
  }
  
  localStorage.setItem(STORAGE_KEYS.VERSIONS, JSON.stringify(allVersions));
};

export const restoreVersion = (versionId: string): CVData | null => {
  const stored = localStorage.getItem(STORAGE_KEYS.VERSIONS);
  if (!stored) return null;
  
  const allVersions: CVVersion[] = JSON.parse(stored);
  const version = allVersions.find(v => v.id === versionId);
  
  if (!version) return null;
  
  const restoredCV = {
    ...version.data,
    updatedAt: new Date().toISOString(),
  };
  
  saveCV(restoredCV);
  return restoredCV;
};

// Cover Letters
export const getCoverLetters = (cvId?: string): CoverLetter[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.COVER_LETTERS);
  if (!stored) return [];
  
  const letters: CoverLetter[] = JSON.parse(stored);
  return cvId ? letters.filter(l => l.cvId === cvId) : letters;
};

export const saveCoverLetter = (letter: CoverLetter): void => {
  if (typeof window === 'undefined') return;
  
  const letters = getCoverLetters();
  const index = letters.findIndex(l => l.id === letter.id);
  const updatedLetter = { ...letter, updatedAt: new Date().toISOString() };
  
  if (index >= 0) {
    letters[index] = updatedLetter;
  } else {
    letters.push(updatedLetter);
  }
  
  localStorage.setItem(STORAGE_KEYS.COVER_LETTERS, JSON.stringify(letters));
};

export const createCoverLetter = (cvId: string): CoverLetter => {
  const newLetter: CoverLetter = {
    ...defaultCoverLetter,
    id: uuidv4(),
    cvId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  saveCoverLetter(newLetter);
  return newLetter;
};

export const deleteCoverLetter = (letterId: string): void => {
  const letters = getCoverLetters();
  const filtered = letters.filter(l => l.id !== letterId);
  localStorage.setItem(STORAGE_KEYS.COVER_LETTERS, JSON.stringify(filtered));
};

// Settings
export const getGeminiKey = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || '';
};

export const setGeminiKey = (key: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, key);
};

export const getLanguage = (): 'ar' | 'en' => {
  if (typeof window === 'undefined') return 'ar';
  return (localStorage.getItem(STORAGE_KEYS.LANGUAGE) as 'ar' | 'en') || 'ar';
};

export const setLanguage = (lang: 'ar' | 'en'): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
};

export const isLoggedIn = (): boolean => {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEYS.LOGGED_IN) === 'true';
};

export const setLoggedIn = (value: boolean): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.LOGGED_IN, value ? 'true' : 'false');
};

// Import/Export
export const exportAllData = (): string => {
  const data = {
    cvs: getAllCVs(),
    coverLetters: getCoverLetters(),
    versions: localStorage.getItem(STORAGE_KEYS.VERSIONS) 
      ? JSON.parse(localStorage.getItem(STORAGE_KEYS.VERSIONS)!) 
      : [],
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
};

export const importAllData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString);
    
    if (data.cvs && Array.isArray(data.cvs)) {
      saveCVs(data.cvs);
      if (data.cvs.length > 0) {
        setActiveCV(data.cvs[0].id);
      }
    }
    
    if (data.coverLetters && Array.isArray(data.coverLetters)) {
      localStorage.setItem(STORAGE_KEYS.COVER_LETTERS, JSON.stringify(data.coverLetters));
    }
    
    if (data.versions && Array.isArray(data.versions)) {
      localStorage.setItem(STORAGE_KEYS.VERSIONS, JSON.stringify(data.versions));
    }
    
    return true;
  } catch (e) {
    console.error('Import failed:', e);
    return false;
  }
};
