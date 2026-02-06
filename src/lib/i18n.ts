// Internationalization - Arabic & English

export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // App
    appTitle: 'منشئ السيرة الذاتية',
    login: 'تسجيل الدخول',
    logout: 'تسجيل الخروج',
    password: 'كلمة المرور',
    enterPassword: 'أدخل كلمة المرور',
    wrongPassword: 'كلمة المرور خاطئة',
    
    // Navigation
    editor: 'المحرر',
    templates: 'القوالب',
    coverLetter: 'رسالة التقديم',
    atsChecker: 'فحص ATS',
    history: 'السجل',
    myCVs: 'سيراتي',
    
    // Actions
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    add: 'إضافة',
    import: 'استيراد',
    export: 'تصدير',
    exportPDF: 'تصدير PDF',
    exportJSON: 'تصدير JSON',
    importJSON: 'استيراد JSON',
    importPDF: 'استيراد PDF',
    preview: 'معاينة',
    download: 'تحميل',
    
    // Editor Sections
    personalInfo: 'المعلومات الشخصية',
    summary: 'الملخص المهني',
    experience: 'الخبرات العملية',
    education: 'التعليم',
    skills: 'المهارات',
    languages: 'اللغات',
    certifications: 'الشهادات',
    projects: 'المشاريع',
    
    // Personal Info Fields
    fullName: 'الاسم الكامل',
    jobTitle: 'المسمى الوظيفي',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    location: 'الموقع',
    linkedin: 'لينكد إن',
    website: 'الموقع الإلكتروني',
    
    // Experience Fields
    company: 'الشركة',
    position: 'المنصب',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    current: 'حتى الآن',
    description: 'الوصف',
    
    // Education Fields
    institution: 'المؤسسة التعليمية',
    degree: 'الدرجة العلمية',
    field: 'التخصص',
    gpa: 'المعدل',
    
    // Templates
    selectTemplate: 'اختر قالب',
    customizeColors: 'تخصيص الألوان',
    primaryColor: 'اللون الأساسي',
    accentColor: 'اللون الثانوي',
    
    // Multiple CVs
    createNewCV: 'إنشاء سيرة جديدة',
    cvName: 'اسم السيرة',
    duplicateCV: 'نسخ السيرة',
    deleteCV: 'حذف السيرة',
    switchCV: 'تبديل السيرة',
    
    // Cover Letter
    coverLetterTitle: 'رسالة التقديم',
    recipientName: 'اسم المستلم',
    companyName: 'اسم الشركة',
    jobPosition: 'الوظيفة المتقدم لها',
    letterContent: 'محتوى الرسالة',
    generateCoverLetter: 'إنشاء رسالة بالذكاء الاصطناعي',
    
    // ATS Checker
    atsScore: 'نتيجة ATS',
    atsChecking: 'جاري الفحص...',
    atsPassed: 'ممتاز! سيرتك متوافقة مع أنظمة ATS',
    atsFailed: 'تحتاج تحسينات',
    atsIssues: 'المشاكل المكتشفة',
    atsSuggestions: 'اقتراحات التحسين',
    
    // History
    versionHistory: 'سجل النسخ',
    restoreVersion: 'استعادة هذه النسخة',
    versionDate: 'تاريخ الحفظ',
    noHistory: 'لا يوجد سجل بعد',
    
    // Gemini
    geminiChat: 'مساعد Gemini',
    askGemini: 'اكتب أمرك هنا...',
    geminiSuggestions: 'اقتراحات ذكية',
    applySuggestion: 'تطبيق الاقتراح',
    
    // Messages
    saved: 'تم الحفظ',
    deleted: 'تم الحذف',
    imported: 'تم الاستيراد',
    exported: 'تم التصدير',
    error: 'حدث خطأ',
    loading: 'جاري التحميل...',
  },
  en: {
    // App
    appTitle: 'CV Maker',
    login: 'Login',
    logout: 'Logout',
    password: 'Password',
    enterPassword: 'Enter password',
    wrongPassword: 'Wrong password',
    
    // Navigation
    editor: 'Editor',
    templates: 'Templates',
    coverLetter: 'Cover Letter',
    atsChecker: 'ATS Checker',
    history: 'History',
    myCVs: 'My CVs',
    
    // Actions
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    import: 'Import',
    export: 'Export',
    exportPDF: 'Export PDF',
    exportJSON: 'Export JSON',
    importJSON: 'Import JSON',
    importPDF: 'Import PDF',
    preview: 'Preview',
    download: 'Download',
    
    // Editor Sections
    personalInfo: 'Personal Information',
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    languages: 'Languages',
    certifications: 'Certifications',
    projects: 'Projects',
    
    // Personal Info Fields
    fullName: 'Full Name',
    jobTitle: 'Job Title',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    linkedin: 'LinkedIn',
    website: 'Website',
    
    // Experience Fields
    company: 'Company',
    position: 'Position',
    startDate: 'Start Date',
    endDate: 'End Date',
    current: 'Present',
    description: 'Description',
    
    // Education Fields
    institution: 'Institution',
    degree: 'Degree',
    field: 'Field of Study',
    gpa: 'GPA',
    
    // Templates
    selectTemplate: 'Select Template',
    customizeColors: 'Customize Colors',
    primaryColor: 'Primary Color',
    accentColor: 'Accent Color',
    
    // Multiple CVs
    createNewCV: 'Create New CV',
    cvName: 'CV Name',
    duplicateCV: 'Duplicate CV',
    deleteCV: 'Delete CV',
    switchCV: 'Switch CV',
    
    // Cover Letter
    coverLetterTitle: 'Cover Letter',
    recipientName: 'Recipient Name',
    companyName: 'Company Name',
    jobPosition: 'Position Applied For',
    letterContent: 'Letter Content',
    generateCoverLetter: 'Generate with AI',
    
    // ATS Checker
    atsScore: 'ATS Score',
    atsChecking: 'Checking...',
    atsPassed: 'Excellent! Your CV is ATS-friendly',
    atsFailed: 'Needs improvements',
    atsIssues: 'Issues Found',
    atsSuggestions: 'Suggestions',
    
    // History
    versionHistory: 'Version History',
    restoreVersion: 'Restore This Version',
    versionDate: 'Saved On',
    noHistory: 'No history yet',
    
    // Gemini
    geminiChat: 'Gemini Assistant',
    askGemini: 'Type your command...',
    geminiSuggestions: 'Smart Suggestions',
    applySuggestion: 'Apply Suggestion',
    
    // Messages
    saved: 'Saved',
    deleted: 'Deleted',
    imported: 'Imported',
    exported: 'Exported',
    error: 'Error occurred',
    loading: 'Loading...',
  }
};

export const getTranslation = (lang: Language, key: keyof typeof translations.ar): string => {
  return translations[lang][key] || key;
};
