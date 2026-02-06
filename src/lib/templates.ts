import { Template } from '@/types/cv';

export const templates: Template[] = [
  {
    id: 'classic',
    name: 'Classic',
    nameAr: 'كلاسيكي',
    description: 'Traditional professional layout',
    descriptionAr: 'تصميم تقليدي احترافي',
    category: 'professional',
  },
  {
    id: 'modern',
    name: 'Modern',
    nameAr: 'عصري',
    description: 'Clean and contemporary design',
    descriptionAr: 'تصميم نظيف ومعاصر',
    category: 'modern',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    nameAr: 'بسيط',
    description: 'Simple and elegant',
    descriptionAr: 'بسيط وأنيق',
    category: 'minimal',
  },
  {
    id: 'bold',
    name: 'Bold',
    nameAr: 'جريء',
    description: 'Strong typography and presence',
    descriptionAr: 'خطوط قوية وحضور مميز',
    category: 'modern',
  },
  {
    id: 'creative',
    name: 'Creative',
    nameAr: 'إبداعي',
    description: 'Unique design for creatives',
    descriptionAr: 'تصميم فريد للمبدعين',
    category: 'creative',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    nameAr: 'مؤسسي',
    description: 'Perfect for corporate roles',
    descriptionAr: 'مثالي للوظائف المؤسسية',
    category: 'professional',
  },
  {
    id: 'tech',
    name: 'Tech',
    nameAr: 'تقني',
    description: 'Ideal for tech professionals',
    descriptionAr: 'مثالي للمحترفين التقنيين',
    category: 'modern',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    nameAr: 'أنيق',
    description: 'Sophisticated serif design',
    descriptionAr: 'تصميم راقي بخطوط كلاسيكية',
    category: 'professional',
  },
  {
    id: 'compact',
    name: 'Compact',
    nameAr: 'مضغوط',
    description: 'Fits more content on one page',
    descriptionAr: 'يحتوي محتوى أكثر في صفحة واحدة',
    category: 'minimal',
  },
  {
    id: 'two-column',
    name: 'Two Column',
    nameAr: 'عمودين',
    description: 'Sidebar layout with sections',
    descriptionAr: 'تخطيط بعمودين مع شريط جانبي',
    category: 'modern',
  },
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(t => t.id === id);
};
