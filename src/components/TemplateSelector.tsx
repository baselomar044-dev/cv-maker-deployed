'use client';

import { useCV } from '@/lib/CVContext';
import { templates } from '@/lib/templates';

export const TemplateSelector: React.FC = () => {
  const { cv, setTemplate, language, t } = useCV();

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">🎨 {t('selectTemplate')}</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setTemplate(template.id)}
            className={`p-4 border-2 rounded-xl transition text-start ${
              cv.templateId === template.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            {/* Template Preview */}
            <div className="aspect-[3/4] bg-white border rounded-lg mb-3 overflow-hidden">
              <TemplatePreview templateId={template.id} />
            </div>
            
            <h3 className="font-medium">
              {language === 'ar' ? template.nameAr : template.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {language === 'ar' ? template.descriptionAr : template.description}
            </p>
            
            {cv.templateId === template.id && (
              <span className="inline-block mt-2 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                {language === 'ar' ? 'مُختار' : 'Selected'}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

// Mini template preview
const TemplatePreview: React.FC<{ templateId: string }> = ({ templateId }) => {
  const previewStyles: Record<string, React.CSSProperties> = {
    classic: { borderTop: '4px solid #1f2937' },
    modern: { borderTop: '4px solid #2563eb' },
    minimal: { borderTop: '2px solid #e5e7eb' },
    bold: { borderTop: '8px solid #111827' },
    creative: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', opacity: 0.1 },
    corporate: { borderTop: '4px solid #1e3a5f' },
    tech: { background: '#0f172a', opacity: 0.05 },
    elegant: { borderTop: '2px solid #78716c' },
    compact: { borderTop: '3px solid #059669' },
    'two-column': { borderLeft: '40px solid #e5e7eb' },
  };

  return (
    <div className="w-full h-full p-2" style={previewStyles[templateId]}>
      <div className="h-3 w-1/2 bg-gray-300 rounded mb-2" />
      <div className="h-2 w-1/3 bg-gray-200 rounded mb-4" />
      <div className="space-y-1">
        <div className="h-1.5 w-full bg-gray-100 rounded" />
        <div className="h-1.5 w-5/6 bg-gray-100 rounded" />
        <div className="h-1.5 w-4/6 bg-gray-100 rounded" />
      </div>
      <div className="mt-4 space-y-1">
        <div className="h-2 w-1/4 bg-gray-200 rounded" />
        <div className="h-1.5 w-full bg-gray-100 rounded" />
        <div className="h-1.5 w-5/6 bg-gray-100 rounded" />
      </div>
    </div>
  );
};
