import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CVData } from '@/types/cv';

export async function exportToPDF(
  elementId: string,
  filename: string
): Promise<void> {
  const element = document.getElementById(elementId);
  
  if (!element) {
    throw new Error('Preview element not found');
  }

  // Store original styles
  const originalStyle = element.style.cssText;
  
  // Set element to A4 size for capture
  element.style.width = '210mm';
  element.style.minHeight = '297mm';
  element.style.padding = '0';
  element.style.margin = '0';

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: 794, // A4 width in pixels at 96 DPI
      windowHeight: 1123, // A4 height in pixels at 96 DPI
    });

    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    pdf.addImage(
      imgData,
      'PNG',
      imgX,
      imgY,
      imgWidth * ratio,
      imgHeight * ratio
    );

    // Handle multiple pages if content is longer than one page
    const pageHeight = pdfHeight;
    const contentHeight = (imgHeight * ratio);
    
    if (contentHeight > pageHeight) {
      let heightLeft = contentHeight - pageHeight;
      let position = -pageHeight;
      
      while (heightLeft > 0) {
        pdf.addPage();
        pdf.addImage(
          imgData,
          'PNG',
          imgX,
          position,
          imgWidth * ratio,
          imgHeight * ratio
        );
        heightLeft -= pageHeight;
        position -= pageHeight;
      }
    }

    pdf.save(`${filename}.pdf`);
  } finally {
    // Restore original styles
    element.style.cssText = originalStyle;
  }
}

export function generateFilename(cv: CVData): string {
  const name = cv.personalInfo.fullName
    ?.replace(/[^a-zA-Z0-9]/g, '-')
    ?.toLowerCase() || 'cv';
  const date = new Date().toISOString().split('T')[0];
  return `${name}-cv-${date}`;
}
