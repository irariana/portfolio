import { useState } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { CV_VARIANTS, type CvVariantId } from '../data/cvData';
import type { NavigateFn } from '../types';
import { downloadCvPdf } from '../utils/generateCvPdf';
import { soundEngine } from '../utils/sound';

interface CvViewProps {
  onNavigate: NavigateFn;
}

const VARIANT_ORDER: CvVariantId[] = ['data-engineering', 'data-bi'];

export function CvView({ onNavigate }: CvViewProps) {
  const [variant, setVariant] = useState<CvVariantId>('data-engineering');
  const [downloading, setDownloading] = useState(false);

  const activeVariant = CV_VARIANTS[variant];
  const cvData = activeVariant.data;

  const handleDownloadPdf = async () => {
    if (downloading) return;
    soundEngine.playClick();
    setDownloading(true);
    try {
      await downloadCvPdf(cvData, activeVariant.filename);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="cv-page-shell min-h-screen w-full bg-[var(--bg-canvas)] px-3 py-6 sm:px-6 sm:py-8 print:min-h-0 print:bg-white print:p-0">
      {/* Minimal non-printable action toolbar */}
      <div className="mx-auto mb-5 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-3 shadow-sm print:hidden">
        <button
          type="button"
          onMouseEnter={() => soundEngine.playHover('ui')}
          onClick={(e) => {
            soundEngine.playClick();
            onNavigate({ view: 'home' }, { x: e.clientX, y: e.clientY });
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour au bureau
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Version du CV"
            className="inline-flex items-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-0.5"
          >
            {VARIANT_ORDER.map((id) => {
              const selected = id === variant;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onMouseEnter={() => soundEngine.playHover('ui')}
                  onClick={() => {
                    if (id !== variant) {
                      soundEngine.playClick();
                      setVariant(id);
                    }
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {CV_VARIANTS[id].label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={downloading}
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            {downloading ? 'Téléchargement...' : 'Télécharger en PDF'}
          </button>
        </div>
      </div>

      {/* Pure White A4 Single-Column ATS Resume Sheet */}
      <div className="mx-auto w-full max-w-[210mm] overflow-x-auto print:m-0 print:max-w-none print:overflow-visible">
        <article
          aria-label={`CV A4 ${activeVariant.label} d'Irariana Rakotovao`}
          className="cv-a4-sheet mx-auto bg-white text-[#111827] shadow-[0_18px_48px_-18px_rgba(0,0,0,0.28)] ring-1 ring-black/8 print:shadow-none print:ring-0"
        >
          {/* 1. HEADER */}
          <header className="flex items-start gap-[5.5mm]">
            <div className="shrink-0 pt-[0.5mm]">
              <img
                src={cvData.photoUrl}
                alt={`Photo de ${cvData.fullName}`}
                referrerPolicy="no-referrer"
                className="h-[24mm] w-[24mm] rounded-full object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="m-0 text-[16.5pt] font-bold leading-[1.12] tracking-[-0.015em] text-[#111827]">
                {cvData.fullName}
              </h1>

              <p className="mt-[1.1mm] text-[9pt] font-semibold leading-[1.3] text-[#0B6FA4]">
                {cvData.headline}
                <span className="font-medium text-[#0B6FA4]">
                  {' '}
                  • {cvData.domains.join(' • ')}
                </span>
              </p>

              {/* Single-line clickable contact bar (ATS plain text, no icon replacements) */}
              <p className="mt-[1.2mm] text-[8.1pt] leading-[1.35] text-[#1F2937]">
                <a
                  href={cvData.phoneHref}
                  className="text-[#1F2937] no-underline hover:underline"
                >
                  {cvData.phone}
                </a>
                <span className="mx-[1.4mm] text-[#9CA3AF]">|</span>
                <a
                  href={`mailto:${cvData.email}`}
                  className="text-[#0B6FA4] underline decoration-[#0B6FA4]/45 underline-offset-2"
                >
                  {cvData.email}
                </a>
                <span className="mx-[1.4mm] text-[#9CA3AF]">|</span>
                <a
                  href={cvData.portfolioHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B6FA4] underline decoration-[#0B6FA4]/45 underline-offset-2"
                >
                  {cvData.portfolioLabel}
                </a>
                <span className="mx-[1.4mm] text-[#9CA3AF]">|</span>
                <a
                  href={cvData.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B6FA4] underline decoration-[#0B6FA4]/45 underline-offset-2"
                >
                  {cvData.linkedinLabel}
                </a>
                <span className="mx-[1.4mm] text-[#9CA3AF]">|</span>
                <a
                  href={cvData.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B6FA4] underline decoration-[#0B6FA4]/45 underline-offset-2"
                >
                  {cvData.githubLabel}
                </a>
              </p>

              <p className="mt-[1.8mm] text-[8.45pt] leading-[1.36] text-[#1F2937]">
                {cvData.summary}
              </p>
            </div>
          </header>

          {/* 2. COMPÉTENCES */}
          <section className="cv-section mt-[3.8mm]">
            <h2 className="cv-section-title">COMPÉTENCES</h2>
            <ul className="mt-[1.5mm] list-disc space-y-[0.95mm] pl-[4.2mm] text-[8.35pt] leading-[1.33] text-[#1F2937] marker:text-[#111827]">
              {cvData.skills.map((group) => (
                <li key={group.label}>
                  <strong className="font-semibold text-[#111827]">
                    {group.label} :
                  </strong>{' '}
                  {group.items}
                </li>
              ))}
            </ul>
          </section>

          {/* 3. PROJETS */}
          <section className="cv-section mt-[3.6mm]">
            <h2 className="cv-section-title">PROJETS</h2>
            <div className="mt-[1.7mm] space-y-[2.4mm]">
              {cvData.projects.map((project) => (
                <div key={project.slug} className="cv-entry">
                  <h3 className="m-0 text-[8.55pt] font-bold leading-[1.28] tracking-[0.01em] text-[#111827]">
                    <a
                      href={project.url}
                      onClick={(e) => {
                        if (
                          e.metaKey ||
                          e.ctrlKey ||
                          e.shiftKey ||
                          e.altKey ||
                          e.button !== 0
                        ) {
                          return;
                        }
                        e.preventDefault();
                        soundEngine.playClick();
                        onNavigate(
                          { view: 'project-detail', slug: project.slug },
                          { x: e.clientX, y: e.clientY }
                        );
                      }}
                      className="text-[#111827] underline decoration-[#CBD5E1] underline-offset-[2.5px] transition-colors hover:text-[#0B6FA4] hover:decoration-[#0B6FA4]"
                    >
                      {project.title}
                    </a>{' '}
                    <span className="font-normal text-[#4B5563]">
                      ({project.year})
                    </span>
                  </h3>
                  <p className="mt-[0.45mm] pl-[2.5mm] text-[8.3pt] leading-[1.33] text-[#1F2937]">
                    {project.description}
                  </p>
                  <p className="mt-[0.35mm] pl-[2.5mm] text-[8.1pt] italic leading-[1.3] text-[#374151]">
                    Outils : {project.tools}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. FORMATION */}
          <section className="cv-section mt-[3.6mm]">
            <h2 className="cv-section-title">FORMATION</h2>
            <div className="mt-[1.7mm] space-y-[2mm]">
              {cvData.education.map((edu) => (
                <div key={edu.degree} className="cv-entry">
                  <p className="m-0 text-[8.55pt] leading-[1.3] text-[#1F2937]">
                    <strong className="font-bold text-[#111827]">
                      {edu.degree}
                    </strong>{' '}
                    <span className="text-[#6B7280]">|</span> {edu.institution}{' '}
                    <span className="text-[#6B7280]">|</span>{' '}
                    <span className="italic">{edu.location}</span> ({edu.period})
                  </p>
                  <p className="mt-[0.35mm] pl-[2.5mm] text-[8.25pt] leading-[1.33] text-[#374151]">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. EXPÉRIENCES */}
          <section className="cv-section mt-[3.6mm]">
            <h2 className="cv-section-title">EXPÉRIENCES</h2>
            <div className="mt-[1.7mm] space-y-[2mm]">
              {cvData.experiences.map((exp) => (
                <div key={exp.role} className="cv-entry">
                  <p className="m-0 text-[8.55pt] leading-[1.3] text-[#1F2937]">
                    <strong className="font-bold text-[#111827]">
                      {exp.role}
                    </strong>{' '}
                    <span className="text-[#6B7280]">|</span> {exp.organization}{' '}
                    <span className="text-[#6B7280]">|</span>{' '}
                    <span className="italic">{exp.location}</span> ({exp.period})
                  </p>
                  <p className="mt-[0.35mm] pl-[2.5mm] text-[8.25pt] leading-[1.33] text-[#374151]">
                    {exp.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. DISTINCTIONS & CENTRES D'INTÉRÊT */}
          <section className="cv-section mt-[3.6mm]">
            <h2 className="cv-section-title">
              DISTINCTIONS &amp; CENTRES D’INTÉRÊT
            </h2>
            <ul className="mt-[1.5mm] list-disc space-y-[0.95mm] pl-[4.2mm] text-[8.3pt] leading-[1.33] text-[#1F2937] marker:text-[#111827]">
              <li>
                <strong className="font-semibold text-[#111827]">
                  Distinctions :
                </strong>{' '}
                {cvData.distinctions}
              </li>
              <li>
                <strong className="font-semibold text-[#111827]">
                  Centres d’intérêt :
                </strong>{' '}
                {cvData.interests}
              </li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
