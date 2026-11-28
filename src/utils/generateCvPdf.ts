import { jsPDF } from 'jspdf';
import type { CvData } from '../data/cvData';

type FontStyle = 'normal' | 'bold' | 'italic';
type Rgb = [number, number, number];

interface TextRun {
  text: string;
  style?: FontStyle;
  color?: Rgb;
}

const INK_PRIMARY: Rgb = [17, 24, 39];
const INK_BODY: Rgb = [31, 41, 55];
const INK_MUTED: Rgb = [55, 65, 81];
const INK_LIGHT: Rgb = [107, 114, 128];
const INK_SEP: Rgb = [156, 163, 175];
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

function drawRichParagraph(
  doc: jsPDF,
  runs: TextRun[],
  x: number,
  startY: number,
  maxWidth: number,
  fontSize: number,
  lineHeight: number
): number {
  interface Token {
    text: string;
    style: FontStyle;
    color: Rgb;
    isSpace: boolean;
  }

  const tokens: Token[] = [];
  for (const run of runs) {
    const clean = atsText(run.text);
    const parts = clean.split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      tokens.push({
        text: part,
        style: run.style ?? 'normal',
        color: run.color ?? INK_BODY,
        isSpace: /^\s+$/.test(part),
      });
    }
  }

  doc.setFontSize(fontSize);

  let y = startY;
  let lineTokens: Token[] = [];
  let lineWidth = 0;

  const flushLine = () => {
    // Trim trailing whitespace on wrapped lines
    while (lineTokens.length > 0 && lineTokens[lineTokens.length - 1].isSpace) {
      lineTokens.pop();
    }
    let cursorX = x;
    for (const tok of lineTokens) {
      doc.setFont('helvetica', tok.style);
      doc.setTextColor(...tok.color);
      doc.text(tok.text, cursorX, y);
      cursorX += doc.getTextWidth(tok.text);
    }
    lineTokens = [];
    lineWidth = 0;
  };

  for (const tok of tokens) {
    if (lineTokens.length === 0 && tok.isSpace) continue;

    doc.setFont('helvetica', tok.style);
    const w = doc.getTextWidth(tok.text);

    if (lineTokens.length > 0 && lineWidth + w > maxWidth && !tok.isSpace) {
      flushLine();
      y += lineHeight;
    }

    if (lineTokens.length === 0 && tok.isSpace) continue;

    lineTokens.push(tok);
    lineWidth += w;
  }

  if (lineTokens.length > 0) {
    flushLine();
  }

  return y + lineHeight;
}

export async function downloadCvPdf(data: CvData): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: atsText(`CV - ${data.fullName} - ${data.headline}`),
    subject: 'Curriculum Vitae - Developpeur Data & BI - Recherche de stage',
    author: atsText(data.fullName),
    keywords:
      'Data Engineering, Business Intelligence, Python, SQL, R, Microsoft Fabric, Power BI, PySpark, DAX, BUT Sciences des Donnees',
  });

  const MARGIN_X = 13.5;
  const CONTENT_W = 210 - MARGIN_X * 2;
  let y = 12;

  // 1. HEADER (Circular photo on left + Identity, domains, clickable links, summary)
  const photoDataUrl = await loadCircularPhotoDataUrl(data.photoUrl);
  const PHOTO_SIZE = 24;
  const PHOTO_GAP = 5.5;
  const headerX = photoDataUrl ? MARGIN_X + PHOTO_SIZE + PHOTO_GAP : MARGIN_X;
  const headerW = photoDataUrl
    ? CONTENT_W - PHOTO_SIZE - PHOTO_GAP
    : CONTENT_W;

  if (photoDataUrl) {
    doc.addImage(photoDataUrl, 'PNG', MARGIN_X, y - 1, PHOTO_SIZE, PHOTO_SIZE);
  }

  // Full name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(...INK_PRIMARY);
  doc.text(atsText(data.fullName), headerX, y + 4.2);

  let hy = y + 8.7;

  // Headline + domains in reference blue
  const headlineFull = atsText(
    `${data.headline} · ${data.domains.join(' · ')}`
  );
  hy = drawRichParagraph(
    doc,
    [{ text: headlineFull, style: 'bold', color: ACCENT_BLUE }],
    headerX,
    hy,
    headerW,
    8.7,
    3.85
  );

  // Single-line clickable contact bar (100% real PDF URI links, plain text)
  hy += 0.5;
  const contactItems = [
    { label: data.phone, href: data.phoneHref, accent: false },
    { label: data.email, href: `mailto:${data.email}`, accent: true },
    { label: data.portfolioLabel, href: data.portfolioHref, accent: true },
    { label: data.linkedinLabel, href: data.linkedinHref, accent: true },
    { label: data.githubLabel, href: data.githubHref, accent: true },
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  let cx = headerX;

  contactItems.forEach((item, index) => {
    const label = atsText(item.label);
    const labelW = doc.getTextWidth(label);

    if (index > 0) {
      const sep = ' | ';
      const sepW = doc.getTextWidth(sep);
      if (cx + sepW + labelW > headerX + headerW) {
        hy += 3.7;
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

  hy += 4.5;

  // 3-line summary
  hy = drawRichParagraph(
    doc,
    [{ text: data.summary, style: 'normal', color: INK_BODY }],
    headerX,
    hy,
    headerW,
    8.35,
    3.85
  );

  y = Math.max(hy, y + PHOTO_SIZE + 1.5);

  // Helper for uppercase blue section headers + 1px hairline
  const drawSectionHeader = (title: string) => {
    y += 3.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...ACCENT_BLUE);
    doc.text(atsText(title), MARGIN_X, y);
    doc.setDrawColor(...ACCENT_BLUE);
    doc.setLineWidth(0.32);
    doc.line(MARGIN_X, y + 1.1, MARGIN_X + CONTENT_W, y + 1.1);
    y += 4.8;
  };

  // Helper for bulleted labeled lines
  const drawBulletRow = (label: string, items: string) => {
    doc.setFillColor(...INK_PRIMARY);
    doc.circle(MARGIN_X + 1.4, y - 0.95, 0.48, 'F');
    y = drawRichParagraph(
      doc,
      [
        { text: `${label} : `, style: 'bold', color: INK_PRIMARY },
        { text: items, style: 'normal', color: INK_BODY },
      ],
      MARGIN_X + 4.1,
      y,
      CONTENT_W - 4.1,
      8.3,
      3.75
    );
    y += 0.55;
  };

  // 2. COMPÉTENCES
  drawSectionHeader('COMPÉTENCES');
  for (const group of data.skills) {
    drawBulletRow(group.label, group.items);
  }

  // 3. PROJETS
  drawSectionHeader('PROJETS');
  for (const project of data.projects) {
    y = drawRichParagraph(
      doc,
      [
        { text: project.title, style: 'bold', color: INK_PRIMARY },
        { text: ` (${project.year})`, style: 'normal', color: INK_LIGHT },
      ],
      MARGIN_X,
      y,
      CONTENT_W,
      8.5,
      3.6
    );
    y = drawRichParagraph(
      doc,
      [{ text: project.description, style: 'normal', color: INK_BODY }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.25,
      3.72
    );
    y = drawRichParagraph(
      doc,
      [{ text: `Outils : ${project.tools}`, style: 'italic', color: INK_MUTED }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.05,
      3.55
    );
    y += 1.65;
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
      8.5,
      3.6
    );
    y = drawRichParagraph(
      doc,
      [{ text: edu.details, style: 'normal', color: INK_MUTED }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.2,
      3.65
    );
    y += 1.3;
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
      8.5,
      3.6
    );
    y = drawRichParagraph(
      doc,
      [{ text: exp.details, style: 'normal', color: INK_MUTED }],
      MARGIN_X + 2.5,
      y,
      CONTENT_W - 2.5,
      8.2,
      3.65
    );
    y += 1.3;
  }

  // 6. DISTINCTIONS & CENTRES D'INTÉRÊT
  drawSectionHeader("DISTINCTIONS & CENTRES D'INTÉRÊT");
  drawBulletRow('Distinctions', data.distinctions);
  drawBulletRow("Centres d'intérêt", data.interests);

  doc.save('CV_Irariana_RAKOTOVAO.pdf');
}
