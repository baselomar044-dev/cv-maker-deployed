'use client';

import { useState, useEffect } from 'react';
import { useCV } from '@/lib/CVContext';

export const GeminiChat: React.FC = () => {
  const {
    geminiKey,
    setGeminiKey,
    aiLoading,
    applyAICommand,
    smartSuggestions,
    loadSmartSuggestions,
    language,
    t,
  } = useCV();

  const [command, setCommand] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(geminiKey);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    setTempKey(geminiKey);
  }, [geminiKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim() || !geminiKey || aiLoading) return;
    
    await applyAICommand(command);
    setCommand('');
  };

  const handleSuggestionClick = async (suggestion: string) => {
    if (!geminiKey || aiLoading) return;
    await applyAICommand(suggestion);
    setShowSuggestions(false);
  };

  const handleLoadSuggestions = async () => {
    await loadSmartSuggestions();
    setShowSuggestions(true);
  };

  const saveKey = () => {
    setGeminiKey(tempKey);
    setShowSettings(false);
  };

  const quickCommands = language === 'ar' ? [
    'حسّن الملخص المهني',
    'أضف مهارات تقنية',
    'اجعل الخبرات أقوى',
    'اختصر لصفحة واحدة',
  ] : [
    'Improve summary',
    'Add technical skills',
    'Strengthen experience',
    'Make it one page',
  ];

  return (
    <div className="p-3 bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">🤖 {t('geminiChat')}</span>
          {geminiKey && (
            <span className="w-2 h-2 bg-green-500 rounded-full" title="Connected" />
          )}
        </div>
        <div className="flex items-center gap-2">
          {geminiKey && (
            <button
              onClick={handleLoadSuggestions}
              disabled={aiLoading}
              className="text-xs px-2 py-1 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded transition disabled:opacity-50"
            >
              💡 {t('geminiSuggestions')}
            </button>
          )}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="text-gray-500 hover:text-gray-700"
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Settings */}
      {showSettings && (
        <div className="mb-3 p-3 bg-white rounded-lg border">
          <label className="block text-xs text-gray-500 mb-1">Gemini API Key</label>
          <div className="flex gap-2">
            <input
              type="password"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              placeholder="AIza..."
              className="flex-1 px-2 py-1 text-sm border rounded"
            />
            <button
              onClick={saveKey}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded"
            >
              {t('save')}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            {language === 'ar' 
              ? 'احصل على مفتاح مجاني من Google AI Studio' 
              : 'Get a free key from Google AI Studio'}
          </p>
        </div>
      )}

      {/* Smart Suggestions */}
      {showSuggestions && smartSuggestions.length > 0 && (
        <div className="mb-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-purple-700">💡 {t('geminiSuggestions')}</span>
            <button
              onClick={() => setShowSuggestions(false)}
              className="text-purple-500 hover:text-purple-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-2">
            {smartSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                disabled={aiLoading}
                className="w-full text-start p-2 bg-white rounded border border-purple-200 text-sm hover:bg-purple-100 transition disabled:opacity-50"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Commands */}
      {geminiKey && (
        <div className="flex flex-wrap gap-1 mb-2">
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              onClick={() => setCommand(cmd)}
              className="px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 rounded transition"
            >
              {cmd}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder={geminiKey ? t('askGemini') : (language === 'ar' ? 'أضف API Key أولاً ⚙️' : 'Add API Key first ⚙️')}
          disabled={!geminiKey || aiLoading}
          className="flex-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
        />
        <button
          type="submit"
          disabled={!geminiKey || !command.trim() || aiLoading}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {aiLoading ? (
            <span className="animate-spin inline-block">⏳</span>
          ) : (
            language === 'ar' ? 'إرسال' : 'Send'
          )}
        </button>
      </form>
    </div>
  );
};
