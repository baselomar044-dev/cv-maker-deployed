'use client';

import { useState } from 'react';
import { useCV } from '@/lib/CVContext';
import { CustomColors, defaultColors } from '@/types/cv';

interface ColorCustomizerProps {
  onClose: () => void;
}

const presetColors = [
  { name: 'Blue', nameAr: 'أزرق', primary: '#2563eb', accent: '#3b82f6' },
  { name: 'Green', nameAr: 'أخضر', primary: '#059669', accent: '#10b981' },
  { name: 'Purple', nameAr: 'بنفسجي', primary: '#7c3aed', accent: '#8b5cf6' },
  { name: 'Red', nameAr: 'أحمر', primary: '#dc2626', accent: '#ef4444' },
  { name: 'Orange', nameAr: 'برتقالي', primary: '#ea580c', accent: '#f97316' },
  { name: 'Teal', nameAr: 'فيروزي', primary: '#0d9488', accent: '#14b8a6' },
  { name: 'Pink', nameAr: 'وردي', primary: '#db2777', accent: '#ec4899' },
  { name: 'Indigo', nameAr: 'نيلي', primary: '#4f46e5', accent: '#6366f1' },
  { name: 'Slate', nameAr: 'رمادي', primary: '#475569', accent: '#64748b' },
  { name: 'Black', nameAr: 'أسود', primary: '#171717', accent: '#404040' },
];

export const ColorCustomizer: React.FC<ColorCustomizerProps> = ({ onClose }) => {
  const { cv, setCustomColors, language, t } = useCV();
  const [colors, setColors] = useState<CustomColors>(cv.customColors || defaultColors);

  const handleSave = () => {
    setCustomColors(colors);
    onClose();
  };

  const handleReset = () => {
    setColors(defaultColors);
  };

  const handlePreset = (preset: typeof presetColors[0]) => {
    setColors({
      ...colors,
      primary: preset.primary,
      accent: preset.accent,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">🎨 {t('customizeColors')}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Presets */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'ألوان جاهزة' : 'Preset Colors'}
            </label>
            <div className="grid grid-cols-5 gap-2">
              {presetColors.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => handlePreset(preset)}
                  className="group relative"
                  title={language === 'ar' ? preset.nameAr : preset.name}
                >
                  <div
                    className="w-full aspect-square rounded-lg border-2 transition hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${preset.primary} 50%, ${preset.accent} 50%)`,
                      borderColor: colors.primary === preset.primary ? preset.primary : 'transparent',
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('primaryColor')}
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={colors.primary}
                  onChange={(e) => setColors({ ...colors, primary: e.target.value })}
                  className="w-12 h-12 rounded-lg cursor-pointer border-0"
                />
                <input
                  type="text"
                  value={colors.primary}
                  onChange={(e) => setColors({ ...colors, primary: e.target.value })}
                  className="flex-1 px-3 py-2 border rounded-lg font-mono text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('accentColor')}
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={colors.accent}
                  onChange={(e) => setColors({ ...colors, accent: e.target.value })}
                  className="w-12 h-12 rounded-lg cursor-pointer border-0"
                />
                <input
                  type="text"
                  value={colors.accent}
                  onChange={(e) => setColors({ ...colors, accent: e.target.value })}
                  className="flex-1 px-3 py-2 border rounded-lg font-mono text-sm"
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'ar' ? 'معاينة' : 'Preview'}
            </label>
            <div className="p-4 border rounded-lg">
              <div
                className="h-3 rounded-full mb-2"
                style={{ backgroundColor: colors.primary }}
              />
              <div
                className="h-2 w-2/3 rounded-full mb-2"
                style={{ backgroundColor: colors.accent }}
              />
              <div className="h-2 w-1/2 rounded-full bg-gray-200" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
          >
            ↩️ {language === 'ar' ? 'إعادة تعيين' : 'Reset'}
          </button>
          <div className="flex-1" />
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
          >
            {t('cancel')}
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
          >
            {t('save')}
          </button>
        </div>
      </div>
    </div>
  );
};
