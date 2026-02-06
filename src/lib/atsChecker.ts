import { CVData, ATSResult, ATSIssue } from '@/types/cv';

export const checkATS = (cv: CVData, lang: 'ar' | 'en' = 'ar'): ATSResult => {
  const issues: ATSIssue[] = [];
  const suggestions: string[] = [];
  let score = 100;

  const t = lang === 'ar' ? {
    noName: 'الاسم مفقود',
    noEmail: 'البريد الإلكتروني مفقود',
    noPhone: 'رقم الهاتف مفقود',
    noSummary: 'الملخص المهني مفقود',
    shortSummary: 'الملخص المهني قصير جداً (أقل من 50 حرف)',
    noExperience: 'لا توجد خبرات عملية',
    noEducation: 'لا يوجد تعليم',
    noSkills: 'لا توجد مهارات',
    fewSkills: 'عدد المهارات قليل (أقل من 5)',
    noJobTitle: 'المسمى الوظيفي مفقود',
    noLocation: 'الموقع مفقود',
    shortDescription: 'وصف الخبرة قصير جداً',
    addLinkedIn: 'أضف رابط LinkedIn',
    addMoreSkills: 'أضف المزيد من المهارات المتعلقة بمجالك',
    addQuantifiableResults: 'أضف نتائج قابلة للقياس في الخبرات (أرقام، نسب)',
    useActionVerbs: 'استخدم أفعال قوية في وصف الخبرات (قاد، طوّر، حقق)',
    addCertifications: 'أضف شهادات مهنية إن وجدت',
    addProjects: 'أضف مشاريع لإظهار خبرتك العملية',
    personalInfo: 'المعلومات الشخصية',
    summary: 'الملخص',
    experience: 'الخبرات',
    education: 'التعليم',
    skills: 'المهارات',
  } : {
    noName: 'Name is missing',
    noEmail: 'Email is missing',
    noPhone: 'Phone number is missing',
    noSummary: 'Professional summary is missing',
    shortSummary: 'Summary is too short (less than 50 characters)',
    noExperience: 'No work experience listed',
    noEducation: 'No education listed',
    noSkills: 'No skills listed',
    fewSkills: 'Few skills listed (less than 5)',
    noJobTitle: 'Job title is missing',
    noLocation: 'Location is missing',
    shortDescription: 'Experience description is too short',
    addLinkedIn: 'Add LinkedIn profile link',
    addMoreSkills: 'Add more skills relevant to your field',
    addQuantifiableResults: 'Add quantifiable results in experience (numbers, percentages)',
    useActionVerbs: 'Use action verbs in experience descriptions (led, developed, achieved)',
    addCertifications: 'Add professional certifications if available',
    addProjects: 'Add projects to showcase practical experience',
    personalInfo: 'Personal Information',
    summary: 'Summary',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
  };

  // Personal Info Checks
  if (!cv.personalInfo.fullName.trim()) {
    issues.push({ type: 'error', section: t.personalInfo, message: t.noName });
    score -= 15;
  }
  
  if (!cv.personalInfo.email.trim()) {
    issues.push({ type: 'error', section: t.personalInfo, message: t.noEmail });
    score -= 15;
  }
  
  if (!cv.personalInfo.phone.trim()) {
    issues.push({ type: 'error', section: t.personalInfo, message: t.noPhone });
    score -= 10;
  }
  
  if (!cv.personalInfo.jobTitle.trim()) {
    issues.push({ type: 'warning', section: t.personalInfo, message: t.noJobTitle });
    score -= 5;
  }
  
  if (!cv.personalInfo.location.trim()) {
    issues.push({ type: 'info', section: t.personalInfo, message: t.noLocation });
    score -= 2;
  }
  
  if (!cv.personalInfo.linkedin?.trim()) {
    suggestions.push(t.addLinkedIn);
  }

  // Summary Check
  if (!cv.summary.trim()) {
    issues.push({ type: 'error', section: t.summary, message: t.noSummary });
    score -= 10;
  } else if (cv.summary.length < 50) {
    issues.push({ type: 'warning', section: t.summary, message: t.shortSummary });
    score -= 5;
  }

  // Experience Check
  if (cv.experience.length === 0) {
    issues.push({ type: 'error', section: t.experience, message: t.noExperience });
    score -= 15;
  } else {
    cv.experience.forEach((exp, index) => {
      if (exp.description.length < 50) {
        issues.push({ 
          type: 'warning', 
          section: `${t.experience} ${index + 1}`, 
          message: t.shortDescription 
        });
        score -= 3;
      }
    });
    
    // Check for quantifiable results
    const hasNumbers = cv.experience.some(exp => /\d+/.test(exp.description));
    if (!hasNumbers) {
      suggestions.push(t.addQuantifiableResults);
    }
    
    // Check for action verbs
    suggestions.push(t.useActionVerbs);
  }

  // Education Check
  if (cv.education.length === 0) {
    issues.push({ type: 'warning', section: t.education, message: t.noEducation });
    score -= 10;
  }

  // Skills Check
  if (cv.skills.length === 0) {
    issues.push({ type: 'error', section: t.skills, message: t.noSkills });
    score -= 10;
  } else if (cv.skills.length < 5) {
    issues.push({ type: 'warning', section: t.skills, message: t.fewSkills });
    score -= 5;
    suggestions.push(t.addMoreSkills);
  }

  // Additional suggestions
  if (cv.certifications.length === 0) {
    suggestions.push(t.addCertifications);
  }
  
  if (cv.projects.length === 0) {
    suggestions.push(t.addProjects);
  }

  // Ensure score doesn't go below 0
  score = Math.max(0, score);

  return {
    score,
    passed: score >= 70,
    issues,
    suggestions,
  };
};

export const getScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  return 'text-red-600';
};

export const getScoreBgColor = (score: number): string => {
  if (score >= 80) return 'bg-green-100';
  if (score >= 60) return 'bg-yellow-100';
  return 'bg-red-100';
};
