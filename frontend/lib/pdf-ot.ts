import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface OTData {
  consecutivo: string;
  activo?: { id: string; nombre: string; codigo?: string };
  cliente?: { id: string; nombre: string };
  tipo: string;
  prioridad: string;
  estado: string;
  descripcion: string;
  diagnostico: string | null;
  trabajos_realizados: string | null;
  solicitante: string | null;
  tecnico_responsable: string | null;
  fecha_programada: string | null;
  fecha_inicio: string | null;
  fecha_fin: string | null;
  horas_trabajo: number;
  costo_mano_obra: number;
  costo_repuestos: number;
  costo_externo: number;
  horometro_apertura: number | null;
  observaciones: string | null;
}

interface Repuesto {
  descripcion: string;
  cantidad: number;
  costo_unitario: number;
}

function fdate(d: string | null): string {
  if (!d) return '-';
  return new Date(d).toLocaleDateString('es-CO');
}

function formatCOP(n: number): string {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);
}

export function exportOTPdf(ot: OTData, repuestos: Repuesto[]) {
  const doc = new jsPDF('p', 'mm', 'letter');
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Header bar
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 32, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('ORDEN DE TRABAJO', margin, 15);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text('ASM\u00b7360\u00b0 Suite  |  Asmetales Ingenier\u00eda S.A.S.', margin, 23);

  // OT number badge (right side)
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(ot.consecutivo, pageWidth - margin, 15, { align: 'right' });
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  const estadoLabel = ot.estado.replace('_', ' ').toUpperCase();
  doc.text(`Estado: ${estadoLabel}`, pageWidth - margin, 23, { align: 'right' });

  y = 40;
  doc.setTextColor(0, 0, 0);

  // Section: Equipment info
  doc.setFillColor(241, 245, 249); // slate-100
  doc.rect(margin, y, contentWidth, 8, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text('EQUIPO / ACTIVO', margin + 3, y + 5.5);
  y += 12;

  const equipoData: [string, string][] = [
    ['Nombre', ot.activo?.nombre || '-'],
    ['C\u00f3digo / Serial', ot.activo?.codigo || '-'],
    ['Cliente', ot.cliente?.nombre || '-'],
  ];
  if (ot.horometro_apertura) {
    equipoData.push(['Hor\u00f3metro apertura', `${ot.horometro_apertura} h`]);
  }

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    body: equipoData,
    theme: 'plain',
    styles: { fontSize: 9, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 42, textColor: [100, 116, 139] },
      1: { textColor: [15, 23, 42] },
    },
  });
  y = (doc as any).lastAutoTable.finalY + 6;

  // Section: General info
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 8, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text('INFORMACI\u00d3N GENERAL', margin + 3, y + 5.5);
  y += 12;

  const infoData: [string, string][] = [
    ['Tipo', ot.tipo.charAt(0).toUpperCase() + ot.tipo.slice(1)],
    ['Prioridad', ot.prioridad.charAt(0).toUpperCase() + ot.prioridad.slice(1)],
    ['Solicitante', ot.solicitante || '-'],
    ['T\u00e9cnico responsable', ot.tecnico_responsable || 'Sin asignar'],
    ['Fecha programada', fdate(ot.fecha_programada)],
    ['Fecha inicio', fdate(ot.fecha_inicio)],
    ['Fecha fin', fdate(ot.fecha_fin)],
  ];

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    body: infoData,
    theme: 'plain',
    styles: { fontSize: 9, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 42, textColor: [100, 116, 139] },
      1: { textColor: [15, 23, 42] },
    },
  });
  y = (doc as any).lastAutoTable.finalY + 6;

  // Section: Description
  if (ot.descripcion) {
    y = renderTextSection(doc, 'DESCRIPCI\u00d3N DEL TRABAJO', ot.descripcion, y, margin, contentWidth);
  }

  // Section: Diagnosis
  if (ot.diagnostico) {
    y = renderTextSection(doc, 'DIAGN\u00d3STICO', ot.diagnostico, y, margin, contentWidth);
  }

  // Section: Work performed
  if (ot.trabajos_realizados) {
    y = renderTextSection(doc, 'TRABAJOS REALIZADOS', ot.trabajos_realizados, y, margin, contentWidth);
  }

  // Check page break before parts table
  if (y > 220 && repuestos.length > 0) {
    doc.addPage();
    y = margin;
  }

  // Section: Parts/supplies
  if (repuestos.length > 0) {
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 8, 'F');
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text('REPUESTOS / INSUMOS UTILIZADOS', margin + 3, y + 5.5);
    y += 12;

    const repuestosBody = repuestos.map((r, i) => [
      (i + 1).toString(),
      r.descripcion,
      Number(r.cantidad).toString(),
      formatCOP(Number(r.costo_unitario)),
      formatCOP(Number(r.cantidad) * Number(r.costo_unitario)),
    ]);

    const totalRepuestos = repuestos.reduce((sum, r) => sum + Number(r.cantidad) * Number(r.costo_unitario), 0);

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [['#', 'Descripci\u00f3n', 'Cant.', 'Costo Unit.', 'Subtotal']],
      body: repuestosBody,
      foot: [['', '', '', 'TOTAL', formatCOP(totalRepuestos)]],
      theme: 'striped',
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold' },
      footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold' },
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        2: { cellWidth: 15, halign: 'center' },
        3: { cellWidth: 30, halign: 'right' },
        4: { cellWidth: 30, halign: 'right' },
      },
    });
    y = (doc as any).lastAutoTable.finalY + 6;
  }

  // Check page break before cost summary
  if (y > 240) {
    doc.addPage();
    y = margin;
  }

  // Section: Cost summary
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 8, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text('RESUMEN DE COSTOS', margin + 3, y + 5.5);
  y += 12;

  const costoTotal = Number(ot.costo_mano_obra) + Number(ot.costo_repuestos) + Number(ot.costo_externo);

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    body: [
      ['Horas de trabajo', `${Number(ot.horas_trabajo)} h`],
      ['Costo mano de obra', formatCOP(Number(ot.costo_mano_obra))],
      ['Costo repuestos', formatCOP(Number(ot.costo_repuestos))],
      ['Costo externo', formatCOP(Number(ot.costo_externo))],
    ],
    foot: [['COSTO TOTAL', formatCOP(costoTotal)]],
    theme: 'plain',
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50, textColor: [100, 116, 139] },
      1: { halign: 'right', textColor: [15, 23, 42] },
    },
    footStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 10,
    },
  });
  y = (doc as any).lastAutoTable.finalY + 6;

  // Section: Observations
  if (ot.observaciones) {
    if (y > 240) { doc.addPage(); y = margin; }
    y = renderTextSection(doc, 'OBSERVACIONES / RECOMENDACIONES', ot.observaciones, y, margin, contentWidth);
  }

  // Footer on each page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.text(
      `Generado por ASM\u00b7360\u00b0 Suite  |  ${new Date().toLocaleDateString('es-CO')} ${new Date().toLocaleTimeString('es-CO')}`,
      margin, pageHeight - 10,
    );
    doc.text(`P\u00e1gina ${i} de ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  doc.save(`OT_${ot.consecutivo}.pdf`);
}

function renderTextSection(
  doc: jsPDF, title: string, text: string, startY: number,
  margin: number, contentWidth: number,
): number {
  let y = startY;
  const pageHeight = doc.internal.pageSize.getHeight();

  if (y > 245) { doc.addPage(); y = margin; }

  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 8, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(title, margin + 3, y + 5.5);
  y += 12;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  const lines = doc.splitTextToSize(text, contentWidth - 6);
  for (const line of lines) {
    if (y > pageHeight - 25) { doc.addPage(); y = margin; }
    doc.text(line, margin + 3, y);
    y += 4.5;
  }
  return y + 4;
}
