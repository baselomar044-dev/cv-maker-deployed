'use client';

import { useState } from 'react';
import { useCV } from '@/lib/CVContext';
import { generateCoverLetter } from '@/lib/gemini';

export const CoverLetterEditor: React.FC = () => {
  const {
    cv,
    coverLetters,
    activeCoverLetter,
    setActiveCoverLetter,
    updateCoverLetter,
    createNewCoverLetter,
    removeCoverLetter,
    geminiKey,
    language,
    t,
  } = useCV();

  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!geminiKey || !activeCoverLetter) return;
    
    setGenerating(true);
    try {
      const content = await generateCoverLetter(
        geminiKey,
        cv,
        activeCoverLetter.companyName,
        activeCoverLetter.jobPosition,
        activeCoverLetter.recipientName,
        language
      );
      updateCoverLetter({ content });
    } catch (error) {
      console.error('Failed to generate cover letter:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleExportTxt = () => {
    if (!activeCoverLetter) return;
    const blob = new Blob([activeCoverLetter.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cover-letter-${activeCoverLetter.companyName || 'untitled'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">✉️ {t('coverLetterTitle')}</h2>
        <button
          onClick={createNewCoverLetter}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
        >
          + {language === 'ar' ? 'رسالة جديدة' : 'New Letter'}
        </button>
      </div>

      {/* Cover Letters List */}
      {coverLetters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {coverLetters.map(letter => (
            <button
              key={letter.id}
              onClick={() => setActiveCoverLetter(letter)}
              className={`px-3 py-1.5 rounded-lg text-sm transition ${
                activeCoverLetter?.id === letter.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {letter.companyName || (language === 'ar' ? 'بدون عنوان' : 'Untitled')}
            </button>
          ))}
        </div>
      )}

      {activeCoverLetter ? (
        <div className="space-y-4">
          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('companyName')}
              </label>
              <input
                type="text"
                value={activeCoverLetter.companyName}
                onChange={(e) => updateCoverLetter({ companyName: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={language === 'ar' ? 'اسم الشركة' : 'Company name'}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('jobPosition')}
              </label>
              <input
                type="text"
                value={activeCoverLetter.jobPosition}
                onChange={(e) => updateCoverLetter({ jobPosition: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={language === 'ar' ? 'المنصب المتقدم له' : 'Position applying for'}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('recipientName')}
              </label>
              <input
                type="text"
                value={activeCoverLetter.recipientName}
                onChange={(e) => updateCoverLetter({ recipientName: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={language === 'ar' ? 'اسم المستلم (اختياري)' : 'Recipient name (optional)'}
              />
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={generating || !geminiKey}
            className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {generating ? (
              <>
                <span className="animate-spin">⏳</span>
                {language === 'ar' ? 'جاري الإنشاء...' : 'Generating...'}
              </>
            ) : (
              <>
                🤖 {t('generateCoverLetter')}
              </>
            )}
          </button>

          {!geminiKey && (
            <p className="text-sm text-amber-600">
              ⚠️ {language === 'ar' ? 'أضف مفتاح Gemini API لاستخدام الإنشاء الذكي' : 'Add Gemini API key to use AI generation'}
            </p>
          )}

          {/* Content Editor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('letterContent')}
            </label>
            <textarea
              value={activeCoverLetter.content}
              onChange={(e) => updateCoverLetter({ content: e.target.value })}
              rows={15}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
              placeholder={language === 'ar' ? 'اكتب رسالة التقديم هنا أو استخدم الإنشاء الذكي...' : 'Write your cover letter here or use AI generation...'}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleExportTxt}
              disabled={!activeCoverLetter.content}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition disabled:opacity-50"
            >
              📥 {language === 'ar' ? 'تحميل TXT' : 'Download TXT'}
            </button>
            <button
              onClick={() => {
                if (confirm(language === 'ar' ? 'حذف هذه الرسالة؟' : 'Delete this letter?')) {
                  removeCoverLetter(activeCoverLetter.id);
                }
              }}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm transition"
            >
              🗑️ {t('delete')}
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">✉️</div>
          <p>{language === 'ar' ? 'أنشئ رسالة تقديم جديدة للبدء' : 'Create a new cover letter to get started'}</p>
        </div>
      )}
    </div>
  );
};
