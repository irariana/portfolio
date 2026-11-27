import { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'analyse-carburant',
    title: 'Analyse Carburant',
    category: 'Analyse',
    year: '2025',
    bentoSize: 'wide',
    summary:
      'Application interactive pour suivre les prix des carburants, explorer les stations sur carte, repérer les meilleurs tarifs et estimer un budget trajet.',
    previewVariant: 'fuel-analytics',
    accent: 'coral',
    liveUrl: 'https://analysecarburant.streamlit.app',
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/image_cdf98b08.png`,
    coverAlt: "Capture d'écran du tableau de bord Analyse du marché des carburants",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
