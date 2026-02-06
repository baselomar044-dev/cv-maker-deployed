'use client';

import { useCV } from '@/lib/CVContext';

export const VersionHistory: React.FC = () => {
  const { versions, restoreVersion, language, t } = useCV();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getVersionSummary = (version: typeof versions[0]) => {
    const cv = version.data;
    const parts = [];
    
    if (cv.personalInfo.fullName) {
      parts.push(cv.personalInfo.fullName);
    }
    if (cv.experience.length > 0) {
      parts.push(`${cv.experience.length} ${language === 'ar' ? 'خبرات' : 'experiences'}`);
    }
    if (cv.skills.length > 0) {
      parts.push(`${cv.skills.length} ${language === 'ar' ? 'مهارات' : 'skills'}`);
    }
    
    return parts.join(' • ') || (language === 'ar' ? 'سيرة فارغة' : 'Empty CV');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">📜 {t('versionHistory')}</h2>
        <span className="text-sm text-gray-500">
          {versions.length} {language === 'ar' ? 'نسخة' : 'versions'}
        </span>
      </div>

      {versions.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">📜</div>
          <p>{t('noHistory')}</p>
          <p className="text-sm mt-2">
            {language === 'ar' 
              ? 'سيتم حفظ النسخ تلقائياً عند التعديل' 
              : 'Versions will be saved automatically as you edit'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {versions.map((version, index) => (
            <div
              key={version.id}
              className={`p-4 rounded-lg border transition ${
                index === 0 
                  ? 'bg-blue-50 border-blue-200' 
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">
                      {formatDate(version.timestamp)}
                    </span>
                    {index === 0 && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                        {language === 'ar' ? 'الأحدث' : 'Latest'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {getVersionSummary(version)}
                  </p>
                </div>
                
                {index !== 0 && (
                  <button
                    onClick={() => {
                      if (confirm(
                        language === 'ar' 
                          ? 'هل تريد استعادة هذه النسخة؟ سيتم حفظ النسخة الحالية في السجل.' 
                          : 'Restore this version? Current version will be saved to history.'
                      )) {
                        restoreVersion(version.id);
                      }
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
                  >
                    ↩️ {t('restoreVersion')}
                  </button>
                )}
              </div>

              {/* Version Details */}
              <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-500">
                <div className="bg-gray-100 rounded px-2 py-1">
                  👤 {version.data.personalInfo.fullName || '-'}
                </div>
                <div className="bg-gray-100 rounded px-2 py-1">
                  💼 {version.data.experience.length} {language === 'ar' ? 'خبرة' : 'exp'}
                </div>
                <div className="bg-gray-100 rounded px-2 py-1">
                  🎓 {version.data.education.length} {language === 'ar' ? 'تعليم' : 'edu'}
                </div>
                <div className="bg-gray-100 rounded px-2 py-1">
                  ⚡ {version.data.skills.length} {language === 'ar' ? 'مهارة' : 'skills'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <p>
          💡 {language === 'ar' 
            ? 'يتم حفظ آخر 20 نسخة تلقائياً. يمكنك استعادة أي نسخة سابقة بضغطة واحدة.' 
            : 'Last 20 versions are saved automatically. You can restore any previous version with one click.'}
        </p>
      </div>
    </div>
  );
};
