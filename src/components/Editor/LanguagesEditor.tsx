'use client';

import { useCV } from '@/lib/CVContext';
import { Languages, Plus, X } from 'lucide-react';

const languageLevels = [
  { value: 'basic', label: 'أساسي', labelEn: 'Basic' },
  { value: 'conversational', label: 'محادثة', labelEn: 'Conversational' },
  { value: 'fluent', label: 'طليق', labelEn: 'Fluent' },
  { value: 'native', label: 'لغة أم', labelEn: 'Native' },
];

export default function LanguagesEditor() {
  const { cv, addLanguage, updateLanguage, deleteLanguage } = useCV();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Languages className="h-5 w-5" />
          اللغات
        </h3>
        <button
          onClick={addLanguage}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          <Plus className="h-4 w-4" />
          إضافة لغة
        </button>
      </div>

      {cv.languages.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          <Languages className="h-12 w-12 mx-auto mb-2 text-gray-300" />
          <p>لا توجد لغات مضافة</p>
          <button
            onClick={addLanguage}
            className="mt-2 text-blue-600 hover:underline text-sm"
          >
            أضف لغاتك
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {cv.languages.map((lang) => (
            <div
              key={lang.id}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg bg-white"
            >
              <input
                type="text"
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                placeholder="English"
                className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                dir="ltr"
              />
              <select
                value={lang.level}
                onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
              >
                {languageLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
              <button
                onClick={() => deleteLanguage(lang.id)}
                className="text-red-500 hover:text-red-700 p-1"
                title="حذف"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
