'use client';

import { useState, useEffect } from 'react';
import { useCV } from '@/lib/CVContext';
import { checkATS, getScoreColor, getScoreBgColor } from '@/lib/atsChecker';
import { ATSResult } from '@/types/cv';

export const ATSChecker: React.FC = () => {
  const { cv, language, t } = useCV();
  const [result, setResult] = useState<ATSResult | null>(null);
  const [checking, setChecking] = useState(false);

  const runCheck = () => {
    setChecking(true);
    // Simulate checking delay for better UX
    setTimeout(() => {
      const atsResult = checkATS(cv, language);
      setResult(atsResult);
      setChecking(false);
    }, 1000);
  };

  useEffect(() => {
    // Auto-check on mount
    runCheck();
  }, []);

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '•';
    }
  };

  const getIssueColor = (type: string) => {
    switch (type) {
      case 'error': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">🔍 {t('atsChecker')}</h2>
        <button
          onClick={runCheck}
          disabled={checking}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition disabled:opacity-50"
        >
          {checking ? t('atsChecking') : language === 'ar' ? 'فحص مرة أخرى' : 'Check Again'}
        </button>
      </div>

      {checking ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-500">{t('atsChecking')}</p>
        </div>
      ) : result ? (
        <>
          {/* Score Display */}
          <div className={`p-6 rounded-xl text-center ${getScoreBgColor(result.score)}`}>
            <div className={`text-5xl font-bold ${getScoreColor(result.score)}`}>
              {result.score}%
            </div>
            <div className="mt-2 text-lg">
              {result.passed ? (
                <span className="text-green-600">✅ {t('atsPassed')}</span>
              ) : (
                <span className="text-red-600">⚠️ {t('atsFailed')}</span>
              )}
            </div>
          </div>

          {/* Issues */}
          {result.issues.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-medium text-gray-700">{t('atsIssues')} ({result.issues.length})</h3>
              {result.issues.map((issue, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${getIssueColor(issue.type)}`}
                >
                  <div className="flex items-start gap-2">
                    <span>{getIssueIcon(issue.type)}</span>
                    <div>
                      <span className="font-medium">{issue.section}:</span>{' '}
                      <span>{issue.message}</span>
                      {issue.fix && (
                        <p className="mt-1 text-sm opacity-80">
                          💡 {issue.fix}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Suggestions */}
          {result.suggestions.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-medium text-gray-700">{t('atsSuggestions')}</h3>
              <div className="bg-green-50 rounded-lg p-4 space-y-2">
                {result.suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start gap-2 text-green-800">
                    <span>💡</span>
                    <span>{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ATS Tips */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-700 mb-3">
              {language === 'ar' ? '📚 نصائح لتحسين نتيجة ATS' : '📚 Tips to Improve ATS Score'}
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• {language === 'ar' ? 'استخدم كلمات مفتاحية من الوصف الوظيفي' : 'Use keywords from the job description'}</li>
              <li>• {language === 'ar' ? 'تجنب الجداول والأعمدة المعقدة' : 'Avoid complex tables and columns'}</li>
              <li>• {language === 'ar' ? 'استخدم عناوين واضحة للأقسام' : 'Use clear section headings'}</li>
              <li>• {language === 'ar' ? 'استخدم تنسيق بسيط وخطوط قياسية' : 'Use simple formatting and standard fonts'}</li>
              <li>• {language === 'ar' ? 'أضف أرقام ونتائج قابلة للقياس' : 'Include numbers and measurable results'}</li>
            </ul>
          </div>
        </>
      ) : null}
    </div>
  );
};
