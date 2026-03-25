import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { normalizeFileName } from './formatters';

export async function exportarPDF(nombreEmpresa: string): Promise<void> {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pageWidth - margin * 2;

  const sections = [
    'cabecera-reporte',
    'radar-chart',
    'canal-1',
    'canal-2',
    'canal-3',
    'canal-4',
    'canal-5',
    'resumen-ejecutivo',
    'hoja-criterios',
  ];

  let isFirstPage = true;

  for (const sectionId of sections) {
    const element = document.getElementById(sectionId);
    if (!element) continue;

    const canvas = await html2canvas(element, {
      scale: 1.8,
      useCORS: true,
      backgroundColor: '#F8F9FC',
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const imgWidth = contentWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Si la imagen cabe en una página
    if (imgHeight <= pageHeight - margin * 2) {
      if (!isFirstPage) {
        pdf.addPage();
      }
      pdf.addImage(imgData, 'PNG', margin, margin, imgWidth, imgHeight);
      isFirstPage = false;
    } else {
      // Dividir en múltiples páginas
      let yOffset = 0;
      while (yOffset < imgHeight) {
        if (!isFirstPage) {
          pdf.addPage();
        }
        const pageContentHeight = pageHeight - margin * 2;
        const sliceHeight = Math.min(pageContentHeight, imgHeight - yOffset);
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = Math.ceil((sliceHeight / imgHeight) * canvas.height);
        const ctx = sliceCanvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(
            canvas,
            0,
            Math.floor((yOffset / imgHeight) * canvas.height),
            canvas.width,
            sliceCanvas.height,
            0,
            0,
            canvas.width,
            sliceCanvas.height
          );
        }
        const sliceData = sliceCanvas.toDataURL('image/png');
        pdf.addImage(sliceData, 'PNG', margin, margin, imgWidth, sliceHeight);
        yOffset += sliceHeight;
        isFirstPage = false;
      }
    }
  }

  const fecha = new Date().toISOString().split('T')[0];
  const fileName = `DPI_${normalizeFileName(nombreEmpresa)}_${fecha}.pdf`;
  pdf.save(fileName);
}
