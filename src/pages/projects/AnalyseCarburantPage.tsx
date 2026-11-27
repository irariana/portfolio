import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ExternalLink,
  Maximize2,
  Minimize2,
  RefreshCw,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';
import type { CustomProjectPageProps } from './registry';

const LIVE_URL = 'https://analysecarburant.streamlit.app';
const EMBED_URL = `${LIVE_URL}/?embed=true`;

const SUMMARY_FACTS = [
  { label: 'Rôle', value: 'Analyse & Développement' },
  { label: 'Domaine', value: 'Données ouvertes & Mobilité' },
  { label: 'Format', value: 'Dashboard interactif' },
  { label: 'Plateforme', value: 'Streamlit Cloud' },
] as const;

const FEATURES = [
  {
    index: '01',
    title: 'Évolution et comparaison des prix',
    description:
      'Suivi temporel et mise en parallèle des principaux carburants (Gazole, SP95, SP98, E10, E85, GPLc) pour observer les dynamiques tarifaires et les écarts sur la durée.',
  },
  {
    index: '02',
    title: 'Carte interactive des stations-service',
    description:
      'Repérage géographique immédiat des points de distribution sur carte afin de visualiser la répartition des tarifs autour de soi ou le long d’un axe.',
  },
  {
    index: '03',
    title: 'Filtres par territoire et carburant',
    description:
      'Sélection rapide par département, commune et type de carburant pour isoler sans friction le périmètre géographique réellement utile.',
  },
  {
    index: '04',
    title: 'Indicateurs statistiques et meilleurs tarifs',
    description:
      'Synthèse des moyennes, écarts et extrema locaux pour identifier d’un coup d’œil les stations les plus avantageuses du secteur.',
  },
  {
    index: '05',
    title: 'Budget trajet et suivi de consommation',
    description:
      'Estimation concrète du coût d’un déplacement selon la distance, la consommation du véhicule et le tarif du carburant sélectionné.',
  },
] as const;

const STACK_LAYERS = [
  {
    layer: 'Langage & Traitement',
    tools: 'Python, nettoyage et agrégation de données tabulaires',
  },
  {
    layer: 'Interface interactive',
    tools: 'Streamlit, filtres dynamiques et mise en page analytique',
  },
  {
    layer: 'Visualisation & Carte',
    tools: 'Graphiques comparatifs interactifs et cartographie des stations',
  },
  {
    layer: 'Mise en ligne',
    tools: 'Hébergement continu sur Streamlit Community Cloud',
  },
] as const;

const LEARNINGS = [
  'Structurer des données ouvertes hétérogènes (horodatages, stations incomplètes, carburants absents) afin de garantir des statistiques fiables.',
  'Équilibrer la richesse des indicateurs avec des filtres simples pour permettre une lecture utile dès les premières secondes.',
  'Relier analyse macro (tendances et écarts de prix) et usage concret du quotidien (carte locale et estimation du coût de trajet).',
] as const;

export function AnalyseCarburantPage({
  project,
  onBack,
}: CustomProjectPageProps) {
  const [expandedFrame, setExpandedFrame] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const handleReloadPreview = () => {
    soundEngine.playClick();
    setIframeLoaded(false);
    setIframeKey((prev) => prev + 1);
  };

  const handleScrollToPreview = () => {
    soundEngine.playClick();
    const target = document.getElementById('apercu-streamlit');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="flex flex-1 flex-col px-5 py-7 sm:px-9 sm:py-10">
      {/* Editorial Hero */}
      <header className="pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>Application interactive</span>
        </div>

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-balance text-[var(--ink-primary)] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              Une application data interactive conçue pour suivre l’évolution
              des prix des carburants, explorer les stations sur carte et
              traduire ces écarts en budget concret de déplacement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playHover('ui')}
              onClick={() => soundEngine.playClick()}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
            >
              Ouvrir en plein écran
              <ExternalLink className="h-4 w-4" />
            </a>

            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover('ui')}
              onClick={handleScrollToPreview}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer whitespace-nowrap shrink-0"
            >
              Aperçu intégré
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-width 4-column synthesis strip */}
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[var(--border-soft)] py-5 md:grid-cols-4">
          {SUMMARY_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Primary Focal Anchor: Live Embedded Streamlit App */}
      <section
        id="apercu-streamlit"
        aria-labelledby="preview-section-heading"
        className="scroll-mt-6 pb-12"
      >
        <div className="overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)]">
          {/* App frame toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] px-4 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <h2
                id="preview-section-heading"
                className="font-mono-tech truncate text-xs text-[var(--ink-secondary)]"
              >
                analysecarburant.streamlit.app
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => {
                  soundEngine.playClick();
                  setExpandedFrame((prev) => !prev);
                }}
                aria-label={
                  expandedFrame
                    ? 'Revenir à la hauteur standard'
                    : 'Agrandir la hauteur de l’aperçu'
                }
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
              >
                {expandedFrame ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Standard</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Grand format</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={handleReloadPreview}
                aria-label="Recharger l’aperçu intégré"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Recharger</span>
              </button>

              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] cursor-pointer whitespace-nowrap"
              >
                Plein écran
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded iframe viewport with warm loading skeleton */}
          <div
            className={`relative w-full bg-[var(--bg-canvas)] transition-[height] duration-300 ${
              expandedFrame ? 'h-[760px]' : 'h-[560px]'
            }`}
          >
            {!iframeLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 bg-[var(--bg-canvas)]">
                <div className="space-y-3">
                  <div className="h-5 w-48 animate-pulse rounded-md bg-[var(--bg-subtle)]" />
                  <div className="h-3 w-72 max-w-full animate-pulse rounded-md bg-[var(--bg-subtle)]" />
                </div>

                <div className="my-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="animate-pulse rounded-xl bg-[var(--bg-subtle)] sm:col-span-2" />
                  <div className="animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
                  <span>Chargement de l’application Streamlit...</span>
                  <a
                    href={LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-blue)] underline-offset-4 hover:underline"
                  >
                    Ouvrir directement dans un onglet
                  </a>
                </div>
              </div>
            )}

            <iframe
              key={iframeKey}
              src={EMBED_URL}
              title="Aperçu interactif de Analyse Carburant"
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
              className="h-full w-full border-0"
              allow="clipboard-read; clipboard-write"
            />
          </div>
        </div>

        <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
          Si l’application sort de veille sur Streamlit Cloud, l’affichage peut
          prendre quelques secondes. Le bouton Plein écran reste accessible à
          tout moment.
        </p>
      </section>

      {/* 01. Context & Problem */}
      <section
        aria-labelledby="context-heading"
        className="grid grid-cols-1 gap-6 border-t border-[var(--border-soft)] py-10 md:grid-cols-12 md:gap-8"
      >
        <div className="md:col-span-4">
          <h2
            id="context-heading"
            className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)]"
          >
            01. Contexte
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Transformer un flux brut de tarifs en outil lisible pour décider où
            et quand faire le plein.
          </p>
        </div>

        <div className="space-y-4 text-[15px] leading-relaxed text-[var(--ink-secondary)] md:col-span-8 max-w-[65ch]">
          <p>
            Les prix à la pompe varient fortement d’une semaine à l’autre et
            d’une commune à sa voisine, mais les données disponibles restent
            souvent dispersées ou peu pratiques pour comparer rapidement
            plusieurs carburants sur un même territoire.
          </p>
          <p>
            <strong className="font-semibold text-[var(--ink-primary)]">
              Analyse Carburant
            </strong>{' '}
            réunit dans une interface unique l’observation des tendances, la
            cartographie des stations, les indicateurs statistiques locaux et un
            module d’estimation de budget trajet. L’objectif est double :
            offrir une lecture analytique rigoureuse tout en restant utile au
            quotidien.
          </p>
        </div>
      </section>

      {/* 02. Core Features */}
      <section
        aria-labelledby="features-heading"
        className="border-t border-[var(--border-soft)] py-10"
      >
        <div className="max-w-xl">
          <h2
            id="features-heading"
            className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)]"
          >
            02. Fonctionnalités principales
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Cinq axes conçus pour passer sans friction d’une vue globale du
            marché à un choix concret de station ou de trajet.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-[var(--border-soft)] pt-4"
            >
              <span className="font-mono-tech text-xs tabular-nums text-[var(--accent-coral)]">
                {feature.index}
              </span>
              <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-[var(--ink-primary)]">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 03. Technical Approach & 04. Learnings */}
      <section className="grid grid-cols-1 gap-10 border-t border-[var(--border-soft)] py-10 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)]">
            03. Approche technique
          </h2>
          <dl className="mt-5 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
            {STACK_LAYERS.map((item) => (
              <div
                key={item.layer}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <dt className="font-mono-tech text-xs text-[var(--ink-muted)] shrink-0">
                  {item.layer}
                </dt>
                <dd className="text-sm text-[var(--ink-primary)] sm:text-right">
                  {item.tools}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)]">
            04. Enseignements
          </h2>
          <ol className="mt-5 space-y-4">
            {LEARNINGS.map((point, idx) => (
              <li
                key={idx}
                className="flex items-baseline gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
              >
                <span className="font-mono-tech text-xs tabular-nums text-[var(--ink-muted)] shrink-0">
                  0{idx + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-6 text-sm">
        <button
          type="button"
          onMouseEnter={() => soundEngine.playHover('ui')}
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          Retour aux projets
        </button>

        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => soundEngine.playHover('ui')}
          onClick={() => soundEngine.playClick()}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-blue)]"
        >
          analysecarburant.streamlit.app
          <ExternalLink className="h-4 w-4 shrink-0" />
        </a>
      </footer>
    </article>
  );
}
