import { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'analyse-carburant',
    title: 'Analyse Carburant',
    category: 'Analyse',
    year: '2026',
    bentoSize: 'wide',
    summary:
      'Application interactive pour suivre les prix des carburants, explorer les stations sur carte et repérer les meilleurs tarifs locaux.',
    previewVariant: 'fuel-analytics',
    accent: 'coral',
    liveUrl: 'https://analysecarburant.streamlit.app',
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/image_cdf98b08.png`,
    coverAlt: "Capture d'écran du tableau de bord Analyse du marché des carburants",
    coverFit: 'cover',
    coverBg: '#2A1F5D',
  },
  {
    slug: 'meteo-streaming',
    title: 'Météo & Streaming',
    category: 'Analyse',
    year: '2025',
    bentoSize: 'standard',
    summary:
      'Étude statistique en R sur 105 semaines en France : non, la pluie seule ne fait pas lancer Netflix, c’est le manque de soleil qui mène la danse.',
    previewVariant: 'analytics-flow',
    accent: 'blue',
    liveUrl: 'https://irariana.github.io/analyse_meteo_streaming/',
    coverImage: `${import.meta.env.BASE_URL}assets/projects/meteo-streaming/courbe-miroir.png`,
    coverAlt:
      "Graphique R montrant l'évolution comparée de l'indice Netflix et de l'ensoleillement en France (2022-2023)",
    coverFit: 'contain',
    coverBg: '#FFFFFF',
  },
  {
    slug: 'sportshield',
    title: 'SportShield',
    category: 'Prototype',
    year: '2026',
    bentoSize: 'standard',
    summary:
      'Prototype de plateforme fédérale de sprint : passerelle sécurisée médecin-entraîneur, chronos par tronçon, coupure GPS et base SQLite conçue sur DB Browser.',
    previewVariant: 'doc-index',
    accent: 'blue',
    liveUrl: 'https://sportshield.ai.studio',
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/image_daf66ba7.png`,
    coverAlt:
      "Capture d'écran du tableau de bord Entraîneur SportShield affichant les chronos, la vitesse max, la charge et le statut simplifié des sprinteurs",
    coverFit: 'cover',
    coverBg: '#F8FAFC',
  },
  {
    slug: 'analyse-crypto-temps-reel',
    title: 'Analyse Crypto en temps réel',
    category: 'Data & BI',
    year: '2026',
    bentoSize: 'wide',
    summary:
      'Pipeline Data Engineering Médaillon sous Microsoft Fabric (Binance API, Lakehouse, Dataflow Gen2, Warehouse) et tableau de bord Power BI temps réel sur BTC, ETH et SOL.',
    previewVariant: 'sql-studio',
    accent: 'teal',
    liveUrl:
      'https://irariana.github.io/dashboards/#/rapport/analyse-crypto-temps-reel',
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/image_e11d905c.png`,
    coverAlt:
      "Capture d'écran du tableau de bord Power BI Analyse Crypto en temps réel affichant la courbe BTCUSDT, les KPI 24h et la comparaison des volumes",
    coverFit: 'cover',
    coverBg: '#1D1D1D',
  },
  {
    slug: 'demographie-population-france',
    title: 'Démographie & Population en France',
    category: 'Data & BI',
    year: '2026',
    bentoSize: 'wide',
    summary:
      'Examen BI en 4h30 sous Microsoft Fabric et Power BI : audit qualité sur 193 928 lignes, schéma en étoile, pipeline ETL PySpark et analyse de 48 ans de démographie française (1975-2023).',
    previewVariant: 'analytics-flow',
    accent: 'blue',
    liveUrl:
      'https://irariana.github.io/dashboards/#/rapport/demographie-population-france',
    coverImage: `${import.meta.env.BASE_URL}assets/projects/demographie-france/dashboard-preview.png`,
    coverAlt:
      "Capture d'écran du tableau de bord Power BI Démographie France affichant l'évolution 1975-2023, la variation annuelle, la structure démographique et la pyramide des âges",
    coverFit: 'cover',
    coverBg: '#F4F7FC',
  },
  {
    slug: 'recommandation-musicale-knn',
    title: 'Recommandation Musicale (KNN)',
    category: 'Prototype',
    year: '2026',
    bentoSize: 'standard',
    summary:
      'Moteur de recommandation musicale par similarité cosinus (Python, scikit-learn) sur 27 087 titres Spotify, pré-calculé en JSON pour une démo statique instantanée.',
    previewVariant: 'analytics-flow',
    accent: 'teal',
    liveUrl: 'https://irariana.github.io/spotify_recommendations_knn/',
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/image_fcfcc6bf.png`,
    coverAlt:
      "Capture d'écran de la démo Recommandation musicale (KNN) affichant les 5 morceaux similaires à Uptown Funk! avec leurs scores de similarité",
    coverFit: 'contain',
    coverBg: '#FFFFFF',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getPreviousProject(currentSlug: string): ProjectItem | undefined {
  if (PROJECTS.length <= 1) return undefined;
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[PROJECTS.length - 1];
  return PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
}

export function getNextProject(currentSlug: string): ProjectItem | undefined {
  if (PROJECTS.length <= 1) return undefined;
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
