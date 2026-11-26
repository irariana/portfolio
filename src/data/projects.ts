import { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'observatoire-flux',
    title: 'Observatoire des Flux',
    category: 'Analyse',
    year: '2026',
    bentoSize: 'wide',
    summary: 'Tableau de bord de suivi temporel et détection d’anomalies sur séries opérationnelles.',
    previewVariant: 'analytics-flow',
    accent: 'blue',
  },
  {
    slug: 'atelier-requetes-sql',
    title: 'Atelier Requêtes & Schémas',
    category: 'Développement',
    year: '2026',
    bentoSize: 'tall',
    summary: 'Outil web d’exploration de modèles relationnels et profilage de requêtes analytiques.',
    previewVariant: 'sql-studio',
    accent: 'teal',
  },
  {
    slug: 'cartographie-territoires',
    title: 'Cartographie & Maillage',
    category: 'Analyse',
    year: '2025',
    bentoSize: 'standard',
    summary: 'Agrégation spatiale et comparaison d’indicateurs par bassin d’activité.',
    previewVariant: 'geo-api',
    accent: 'coral',
  },
  {
    slug: 'simulateur-scenarios',
    title: 'Simulateur de Scénarios',
    category: 'Prototype',
    year: '2025',
    bentoSize: 'standard',
    summary: 'Modélisation interactive d’hypothèses budgétaires et courbes de sensibilité.',
    previewVariant: 'budget-sim',
    accent: 'blue',
  },
  {
    slug: 'indexation-documentaire',
    title: 'Moteur d’Indexation',
    category: 'Développement',
    year: '2025',
    bentoSize: 'wide',
    summary: 'Pipeline de normalisation, recherche plein texte et audit de corpus métier.',
    previewVariant: 'doc-index',
    accent: 'coral',
  },
  {
    slug: 'kit-interfaces-analytiques',
    title: 'Système Ligne Claire',
    category: 'Prototype',
    year: '2024',
    bentoSize: 'standard',
    summary: 'Bibliothèque de composants sobres conçus pour la lecture de données denses.',
    previewVariant: 'design-system',
    accent: 'teal',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
