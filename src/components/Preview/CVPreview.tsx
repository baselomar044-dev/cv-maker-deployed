'use client';

import { useCV } from '@/lib/CVContext';
import { ClassicTemplate } from '@/templates/ClassicTemplate';
import { ModernTemplate } from '@/templates/ModernTemplate';
import { MinimalTemplate } from '@/templates/MinimalTemplate';
import { BoldTemplate } from '@/templates/BoldTemplate';
import { CreativeTemplate } from '@/templates/CreativeTemplate';
import { CorporateTemplate } from '@/templates/CorporateTemplate';
import { TechTemplate } from '@/templates/TechTemplate';
import { ElegantTemplate } from '@/templates/ElegantTemplate';
import { CompactTemplate } from '@/templates/CompactTemplate';
import { TwoColumnTemplate } from '@/templates/TwoColumnTemplate';

const templates: Record<string, React.FC<{ cv: any; colors?: any }>> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  bold: BoldTemplate,
  creative: CreativeTemplate,
  corporate: CorporateTemplate,
  tech: TechTemplate,
  elegant: ElegantTemplate,
  compact: CompactTemplate,
  'two-column': TwoColumnTemplate,
};

export const CVPreview: React.FC = () => {
  const { cv } = useCV();
  
  const Template = templates[cv.templateId] || templates.modern;

  return (
    <div className="bg-white shadow-lg mx-auto" style={{ width: '210mm', minHeight: '297mm' }}>
      <Template cv={cv} colors={cv.customColors} />
    </div>
  );
};
