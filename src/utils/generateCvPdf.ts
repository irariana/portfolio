import { jsPDF } from 'jspdf';
import type { CvData } from '../data/cvData';

type FontStyle = 'normal' | 'bold' | 'italic';
type Rgb = [number, number, number];

interface TextRun {
  text: string;
  style?: FontStyle;
  color?: Rgb;
  url?: string;
  underlineColor?: Rgb;
}

const INK_PRIMARY: Rgb = [17, 24, 39];
const INK_BODY: Rgb = [31, 41, 55];
const INK_MUTED: Rgb = [55, 65, 81];
const INK_LIGHT: Rgb = [107, 114, 128];
const INK_SEP: Rgb = [156, 163, 175];
const LINK_UNDERLINE_SUBTLE: Rgb = [203, 213, 225];
const ACCENT_BLUE: Rgb = [11, 111, 164];

/**
 * Normalizes typography characters to clean ISO-8859-1 / WinAnsi text so every
 * glyph renders cleanly in standard PDF Helvetica and parses reliably in ATS.
 */
function atsText(value: string): string {
  return value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u00A0\u202F]/g, ' ')
    .replace(/\u2022/g, '\u00B7')
    .replace(/\u2014|\u2013/g, '-');
}

function rgbEqual(a?: Rgb, b?: Rgb): boolean {
  if (!a && !b) return true;
  if (!a || !b) return false;
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}

function loadCircularPhotoDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 400;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.clearRect(0, 0, size, size);
        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // Match object-cover + object-top framing from the HTML CV header
        const imgRatio = img.naturalWidth / img.naturalHeight;
        let drawW = size;
        let drawH = size;
        let offsetX = 0;
        const offsetY = 0;

        if (imgRatio > 1) {
          drawH = size;
          drawW = size * imgRatio;
          offsetX = -(drawW - size) / 2;
        } else {
          drawW = size;
          drawH = size / imgRatio;
        }

        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
        ctx.restore();
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Draws a wrapped paragraph while merging all contiguous tokens on the same
 * line that share style, color, and link target into a single PDF text operator.
 * This prevents glued words during ATS extraction and Ctrl+A / Ctrl+C copy.
 */
function drawRichParagraph(
  doc: jsPDF,
  runs: TextRun[],
  x: number,
  startY: number,
  maxWidth: number,
  fontSize: number,
  lineHeight: number
): number {
  doc.setFontSize(fontSize);

  // Fast path: single plain run (no mixed styles or links) uses native line splitting
  if (runs.length === 1 && !runs[0].url) {
    const run = runs[0];
    const style = run.style ?? 'normal';
    const color = run.color ?? INK_BODY;
    doc.setFont('helvetica', style);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(atsText(run.text), maxWidth) as string[];
    let y = startY;
    for (const line of lines) {
      doc.text(line, x, y);
      y += lineHeight;
    }
    return y;
  }

  interface Token {
    text: string;
    style: FontStyle;
    color: Rgb;
    url?: string;
    underlineColor?: Rgb;
    isSpace: boolean;
  }

  interface Segment {
    text: string;
    style: FontStyle;
    color: Rgb;
    url?: string;
    underlineColor?: Rgb;
  }

  const tokens: Token[] = [];
  for (const run of runs) {
    const clean = atsText(run.text);
    const parts = clean.split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      const isSpace = /^\s+$/.test(part);
      tokens.push({
        text: isSpace ? ' ' : part,
        style: run.style ?? 'normal',
        color: run.color ?? INK_BODY,
        url: run.url,
        underlineColor: run.underlineColor,
        isSpace,
      });
    }
  }

  let y = startY;
  let lineTokens: Token[] = [];

  const coalesceTokens = (items: Token[]): Segment[] => {
    const segments: Segment[] = [];
    for (const tok of items) {
      const prev = segments[segments.length - 1];
      if (
        prev &&
        prev.style === tok.style &&
        rgbEqual(prev.color, tok.color) &&
        prev.url === tok.url &&
        rgbEqual(prev.underlineColor, tok.underlineColor)
      ) {
        prev.text += tok.text;
      } else {
        segments.push({
          text: tok.text,
          style: tok.style,
          color: tok.color,
          url: tok.url,
          underlineColor: tok.underlineColor,
        });
      }
    }
    return segments;
  };

  const measureTokens = (items: Token[]): number => {
    const segments = coalesceTokens(items);
    let total = 0;
    for (const seg of segments) {
      doc.setFont('helvetica', seg.style);
      total += doc.getTextWidth(seg.text);
    }
    return total;
  };

  const flushLine = () => {
    while (lineTokens.length > 0 && lineTokens[0].isSpace) {
      lineTokens.shift();
    }
    while (lineTokens.length > 0 && lineTokens[lineTokens.length - 1].isSpace) {
      lineTokens.pop();
    }
    if (lineTokens.length === 0) return;

    const segments = coalesceTokens(lineTokens);
    let cursorX = x;

    for (const seg of segments) {
      doc.setFont('helvetica', seg.style);
      doc.setTextColor(...seg.color);
      const segW = doc.getTextWidth(seg.text);

      if (seg.url) {
        doc.textWithLink(seg.text, cursorX, y, { url: seg.url });
      } else {
        doc.text(seg.text, cursorX, y);
      }

      if (seg.underlineColor) {
        doc.setDrawColor(...seg.underlineColor);
        doc.setLineWidth(0.14);
        doc.line(cursorX, y + 0.6, cursorX + segW, y + 0.6);
      }

      cursorX += segW;
    }

    lineTokens = [];
  };

  for (const tok of tokens) {
    if (lineTokens.length === 0 && tok.isSpace) continue;

    if (!tok.isSpace && lineTokens.length > 0) {
      const candidateWidth = measureTokens([...lineTokens, tok]);
      if (candidateWidth > maxWidth) {
        flushLine();
        y += lineHeight;
      }
    }

    if (lineTokens.length === 0 && tok.isSpace) continue;
    lineTokens.push(tok);
  }

  if (lineTokens.length > 0) {
    flushLine();
    y += lineHeight;
  }

  return y;
}

/**
 * Builds the vector 1-page A4 ATS PDF document.
 * All text is emitted first in strict top-to-bottom reading order starting with
 * the candidate's full name; the circular portrait is placed afterwards in its
 * reserved top-left slot so PDF/ATS parsers never reorder header text after body sections.
 */
export function buildCvPdfDoc(data: CvData, photoDataUrl: string | null): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: atsText(`CV - ${data.fullName} - ${data.headline}`),
    subject:
      'Curriculum Vitae - Developpeur Data & BI - Recherche de stage (10 a 12 semaines des avril 2027)',
    author: atsText(data.fullName),
    keywords:
      'Data Engineering, Business Intelligence, Python, SQL, R, TypeScript, React, Node.js, Microsoft Fabric, Power BI, PySpark, DAX, BUT Sciences des Donnees',
  });

  const MARGIN_X = 14;
  const CONTENT_W = 210 - MARGIN_X * 2;
  const HEADER_TOP_Y = 14;
  let y = HEADER_TOP_Y;

  // 1. HEADER (Reserve top-left slot for circular portrait; write text FIRST for strict ATS order)
  const PHOTO_SIZE = 25;
  const PHOTO_GAP = 5.5;
  const headerX = photoDataUrl ? MARGIN_X + PHOTO_SIZE + PHOTO_GAP : MARGIN_X;
  const headerW = photoDataUrl
    ? CONTENT_W - PHOTO_SIZE - PHOTO_GAP
    : CONTENT_W;

  // Full name (first text operator in the entire PDF stream)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17.5);
  doc.setTextColor(...INK_PRIMARY);
  doc.text(atsText(data.fullName), headerX, y + 4.5);

  let hy = y + 9.4;

  // Headline (with internship duration & availability) + domains in reference blue
  const headlineFull = atsText(
    `${data.headline} · ${data.domains.join(' · ')}`
  );
  hy = drawRichParagraph(
    doc,
    [{ text: headlineFull, style: 'bold', color: ACCENT_BLUE }],
    headerX,
    hy,
    headerW,
    8.9,
    4.0
  );

  // Single-line clickable contact bar (100% real PDF URI links, plain text)
  hy += 0.6;
  const contactItems = [
    { label: data.phone, href: data.phoneHref, accent: false },
    { label: data.email, href: `mailto:${data.email}`, accent: true },
    { label: data.portfolioLabel, href: data.portfolioHref, accent: true },
    { label: data.linkedinLabel, href: data.linkedinHref, accent: true },
    { label: data.githubLabel, href: data.githubHref, accent: true },
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.25);
  let cx = headerX;

  contactItems.forEach((item, index) => {
    const label = atsText(item.label);
    const labelW = doc.getTextWidth(label);

    if (index > 0) {
      const sep = ' | ';
      const sepW = doc.getTextWidth(sep);
      if (cx + sepW + labelW > headerX + headerW) {
        hy += 3.9;
        cx = headerX;
      } else {
        doc.setTextColor(...INK_SEP);
        doc.text(sep, cx, hy);
        cx += sepW;
      }
    }

    doc.setTextColor(...(item.accent ? ACCENT_BLUE : INK_BODY));
    doc.textWithLink(label, cx, hy, { url: item.href });

    if (item.accent) {
      doc.setDrawColor(...ACCENT_BLUE);
      doc.setLineWidth(0.14);
      doc.line(cx, hy + 0.55, cx + labelW, hy + 0.55);
    }

    cx += labelW;
  });

  hy += 4.7;

  // 3-line summary
  hy = drawRichParagraph(
    doc,
    [{ text: data.summary, style: 'normal', color: INK_BODY }],
    headerX,
    hy,
    headerW,
    8.65,
    4.0
  );

  y = Math.max(hy, HEADER_TOP_Y + PHOTO_SIZE + 1.8);

  // Helper for uppercase blue section headers + 1px hairline
  const drawSectionHeader = (title: string) => {
    y += 3.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...ACCENT_BLUE);
    doc.text(atsText(title), MARGIN_X, y);
    doc.setDrawColor(...ACCENT_BLUE);
    doc.setLineWidth(0.32);
    doc.line(MARGIN_X, y + 1.2, MARGIN_X + CONTENT_W, y + 1.2);
    y += 5.1;
  };

  // Helper for bulleted labeled lines
  const drawBulletRow = (label: string, items: string) => {
    doc.setFillColor(...INK_PRIMARY);
    doc.circle(MARGIN_X + 1.4, y - 0.95, 0.5, 'F');
    y = drawRichParagraph(
      doc,
      [
        { text: `${label} : `, style: 'bold', color: INK_PRIMARY },
        { text: items, style: 'normal', color: INK_BODY },
      ],
      MARGIN_X + 4.2,
      y,
      CONTENT_W - 4.2,
      8.6,
      3.95
    );
    y += 0.7;
  };

  // 2. COMPÉTENCES
  drawSectionHeader('COMPÉTENCES');
  for (const group of data.skills) {
    drawBulletRow(group.label, group.items);
  }

  // 3. PROJETS (clickable project titles linking directly to portfolio case studies)
  drawSectionHeader('PROJETS');
  for (const project of data.projects) {
    y = drawRichParagraph(
      doc,
      [
        {
          text: project.title,
          style: 'bold',
          color: INK_PRIMARY,
          url: project.url,
          underlineColor: LINK_UNDERLINE_SUBTLE,
        },
        { text: ` (${project.year})`, style: 'normal', color: INK_LIGHT },
      ],
      MARGIN_X,
      y,
      CONTENT_W,
      8.8,
      3.85
    );
    y = drawRichParagraph(
      doc,
      [{ text: project.description, style: 'normal', color: INK_BODY }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.55,
      3.92
    );
    y = drawRichParagraph(
      doc,
      [{ text: `Outils : ${project.tools}`, style: 'italic', color: INK_MUTED }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.35,
      3.75
    );
    y += 2.0;
  }

  // 4. FORMATION
  drawSectionHeader('FORMATION');
  for (const edu of data.education) {
    y = drawRichParagraph(
      doc,
      [
        { text: edu.degree, style: 'bold', color: INK_PRIMARY },
        { text: ' | ', style: 'normal', color: INK_SEP },
        { text: edu.institution, style: 'normal', color: INK_BODY },
        { text: ' | ', style: 'normal', color: INK_SEP },
        { text: edu.location, style: 'italic', color: INK_BODY },
        { text: ` (${edu.period})`, style: 'normal', color: INK_BODY },
      ],
      MARGIN_X,
      y,
      CONTENT_W,
      8.8,
      3.85
    );
    y = drawRichParagraph(
      doc,
      [{ text: edu.details, style: 'normal', color: INK_MUTED }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.5,
      3.85
    );
    y += 1.6;
  }

  // 5. EXPÉRIENCES
  drawSectionHeader('EXPÉRIENCES');
  for (const exp of data.experiences) {
    y = drawRichParagraph(
      doc,
      [
        { text: exp.role, style: 'bold', color: INK_PRIMARY },
        { text: ' | ', style: 'normal', color: INK_SEP },
        { text: exp.organization, style: 'normal', color: INK_BODY },
        { text: ' | ', style: 'normal', color: INK_SEP },
        { text: exp.location, style: 'italic', color: INK_BODY },
        { text: ` (${exp.period})`, style: 'normal', color: INK_BODY },
      ],
      MARGIN_X,
      y,
      CONTENT_W,
      8.8,
      3.85
    );
    y = drawRichParagraph(
      doc,
      [{ text: exp.details, style: 'normal', color: INK_MUTED }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.5,
      3.85
    );
    y += 1.6;
  }

  // 6. DISTINCTIONS & CENTRES D'INTÉRÊT
  drawSectionHeader("DISTINCTIONS & CENTRES D'INTÉRÊT");
  drawBulletRow('Distinctions', data.distinctions);
  drawBulletRow("Centres d'intérêt", data.interests);

  // Place circular portrait at the end of the content stream into the reserved top-left slot
  if (photoDataUrl) {
    doc.addImage(
      photoDataUrl,
      'PNG',
      MARGIN_X,
      HEADER_TOP_Y - 1,
      PHOTO_SIZE,
      PHOTO_SIZE
    );
  }

  return doc;
}

export async function downloadCvPdf(data: CvData): Promise<void> {
  const photoDataUrl = await loadCircularPhotoDataUrl(data.photoUrl);
  const doc = buildCvPdfDoc(data, photoDataUrl);
  doc.save('CV_Irariana_RAKOTOVAO.pdf');
}
