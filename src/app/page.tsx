'use client';

import { useState, useRef, useEffect } from 'react';
import { useCV } from '@/lib/CVContext';
import { EditorPanel } from '@/components/Editor/EditorPanel';
import { CVPreview } from '@/components/Preview/CVPreview';
import { GeminiChat } from '@/components/GeminiChat';
import { TemplateSelector } from '@/components/TemplateSelector';
import { ATSChecker } from '@/components/ATSChecker';
import { CoverLetterEditor } from '@/components/CoverLetterEditor';
import { VersionHistory } from '@/components/VersionHistory';
import { CVManager } from '@/components/CVManager';
import { ColorCustomizer } from '@/components/ColorCustomizer';
import { LoginScreen } from '@/components/LoginScreen';
import { exportToPDF } from '@/lib/pdf';

type Tab = 'editor' | 'templates' | 'coverLetter' | 'ats' | 'history';

export default function Home() {
  const {
    cv,
    cvs,
    language,
    setLanguage,
    t,
    isLoggedIn,
    logout,
    exportData,
    importData,
    saveNow,
    lastSaved,
  } = useCV();

  const [activeTab, setActiveTab] = useState<Tab>('editor');
  const [showCVManager, setShowCVManager] = useState(false);
  const [showColorCustomizer, setShowColorCustomizer] = useState(false);
  const [exporting, setExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  const handleExportPDF = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      await exportToPDF(previewRef.current, `${cv.personalInfo.fullName || 'CV'}.pdf`);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExportJSON = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cv-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (importData(content)) {
        alert(language === 'ar' ? 'تم الاستيراد بنجاح!' : 'Import successful!');
      } else {
        alert(language === 'ar' ? 'فشل الاستيراد' : 'Import failed');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'editor', label: t('editor') },
    { id: 'templates', label: t('templates') },
    { id: 'coverLetter', label: t('coverLetter') },
    { id: 'ats', label: t('atsChecker') },
    { id: 'history', label: t('history') },
  ];

  return (
    <div className={`min-h-screen bg-gray-100 ${language === 'ar' ? 'rtl' : 'ltr'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-[1800px] mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-blue-600">📄 {t('appTitle')}</h1>
              <button
                onClick={() => setShowCVManager(true)}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition flex items-center gap-2"
              >
                📁 {t('myCVs')} ({cvs.length})
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                {language === 'ar' ? 'English' : 'عربي'}
              </button>

              {/* Color Customizer */}
              <button
                onClick={() => setShowColorCustomizer(true)}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                title={t('customizeColors')}
              >
                🎨
              </button>

              {/* Import */}
              <button
                onClick={handleImportJSON}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                📥 {t('import')}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Export JSON */}
              <button
                onClick={handleExportJSON}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                💾 JSON
              </button>

              {/* Export PDF */}
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="px-4 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
              >
                {exporting ? '...' : `📄 ${t('exportPDF')}`}
              </button>

              {/* Logout */}
              <button
                onClick={logout}
                className="px-3 py-1.5 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition"
              >
                🚪 {t('logout')}
              </button>
            </div>
          </div>

          {/* Current CV Name & Last Saved */}
          <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
            <span>📝 {cv.name}</span>
            {lastSaved && (
              <span>
                {language === 'ar' ? 'آخر حفظ: ' : 'Last saved: '}
                {lastSaved.toLocaleTimeString(language === 'ar' ? 'ar-SA' : 'en-US')}
              </span>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-3 border-b">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium transition border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-200px)]">
          {/* Left Panel */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === 'editor' && <EditorPanel />}
              {activeTab === 'templates' && <TemplateSelector />}
              {activeTab === 'coverLetter' && <CoverLetterEditor />}
              {activeTab === 'ats' && <ATSChecker />}
              {activeTab === 'history' && <VersionHistory />}
            </div>

            {/* Gemini Chat */}
            <div className="border-t">
              <GeminiChat />
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-2 bg-gray-50 border-b flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">👁️ {t('preview')}</span>
            </div>
            <div className="overflow-auto h-[calc(100%-40px)] p-4 bg-gray-200">
              <div ref={previewRef}>
                <CVPreview />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {showCVManager && (
        <CVManager onClose={() => setShowCVManager(false)} />
      )}

      {showColorCustomizer && (
        <ColorCustomizer onClose={() => setShowColorCustomizer(false)} />
      )}
    </div>
  );
}
