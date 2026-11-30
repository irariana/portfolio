export interface CvSkillGroup {
  label: string;
  items: string;
}

export interface CvProjectEntry {
  slug: string;
  url: string;
  title: string;
  year: string;
  description: string;
  tools: string;
}

export interface CvEducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface CvExperienceEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  details: string;
}

export interface CvData {
  fullName: string;
  photoUrl: string;
  headline: string;
  domains: string[];
  phone: string;
  phoneHref: string;
  email: string;
  portfolioLabel: string;
  portfolioHref: string;
  linkedinLabel: string;
  linkedinHref: string;
  githubLabel: string;
  githubHref: string;
  summary: string;
  skills: CvSkillGroup[];
  projects: CvProjectEntry[];
  education: CvEducationEntry[];
  experiences: CvExperienceEntry[];
  distinctions: string;
  interests: string;
}

export const CV_DATA: CvData = {
  fullName: 'Irariana RAKOTOVAO',
  photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/PDP_CV_d5b1f08c.png`,
  headline:
    'Développeur Data & BI · Recherche de stage (10 à 12 semaines dès avril 2027)',
  domains: [
    'Data Engineering',
    'Business Intelligence',
    'Analyse statistique',
  ],
  phone: '+33 7 43 68 77 70',
  phoneHref: 'tel:+33743687770',
  email: 'irariana.rakotovao@gmail.com',
  portfolioLabel: 'irariana.github.io/portfolio',
  portfolioHref: 'https://irariana.github.io/portfolio/',
  linkedinLabel: 'LinkedIn',
  linkedinHref: 'https://www.linkedin.com/in/irariana-rakotovao/',
  githubLabel: 'GitHub',
  githubHref: 'https://github.com/irariana',
  summary:
    'Étudiant en 2e année de BUT Sciences des Données à l’IUT de Sophia Antipolis, orienté développement, ingénierie de données et Business Intelligence. Conception de pipelines automatisés sous Microsoft Fabric, modélisation décisionnelle Power BI et développement d’applications analytiques en Python et R. Recherche un stage pour appliquer ces compétences sur des projets concrets.',
  skills: [
    {
      label: 'Programmation & Data Engineering',
      items:
        'Python (Pandas, PySpark, requests, Streamlit), SQL, R (R Markdown), TypeScript, React, Node.js, HTML/CSS, API REST, pipelines ETL',
    },
    {
      label: 'BI, Modélisation & Bases de données',
      items:
        'Microsoft Fabric (Lakehouse, Dataflow Gen2, Data Warehouse), Power BI, DAX, schéma en étoile, architecture Médaillon, SQLite (DB Browser)',
    },
    {
      label: 'Statistiques, Analyse & Outils',
      items:
        'Tests statistiques, régressions linéaires, contrôle de variables confondantes, audit qualité des données, Git/GitHub',
    },
    {
      label: 'Langues',
      items:
        'Malagasy (langue maternelle), français (C2, DALF), anglais (professionnel), espagnol (bases)',
    },
  ],
  projects: [
    {
      slug: 'analyse-crypto-temps-reel',
      url: 'https://irariana.github.io/portfolio/#/projets/analyse-crypto-temps-reel',
      title: 'ANALYSE CRYPTO EN TEMPS RÉEL | PIPELINE MÉDAILLON & BI',
      year: '2026',
      description:
        'Automatisation de la collecte continue des cotations BTC, ETH et SOL via l’API REST Binance afin de remplacer les exports manuels. Structuration d’un pipeline Médaillon sous Microsoft Fabric (Lakehouse, Dataflow Gen2, Data Warehouse) connecté à un tableau de bord Power BI en direct avec mesures DAX.',
      tools: 'Python (requests), API REST Binance, Microsoft Fabric, Power BI, DAX',
    },
    {
      slug: 'demographie-population-france',
      url: 'https://irariana.github.io/portfolio/#/projets/demographie-population-france',
      title: 'DÉMOGRAPHIE & POPULATION EN FRANCE | CHAÎNE DÉCISIONNELLE',
      year: '2026',
      description:
        "Audit qualité et nettoyage de 193 928 lignes issues de 3 fichiers CSV bruts (correction d'anomalies, doublons et encodages) par pipeline ETL PySpark. Modélisation en étoile sous Fabric Data Warehouse (table de faits, dimensions) alimentant un rapport Power BI de 4 vues sur 48 ans (1975-2023).",
      tools: 'Microsoft Fabric, PySpark, Power BI, DAX, modélisation en étoile',
    },
    {
      slug: 'analyse-carburant',
      url: 'https://irariana.github.io/portfolio/#/projets/analyse-carburant',
      title: 'ANALYSE DU MARCHÉ DES CARBURANTS EN FRANCE',
      year: '2026',
      description:
        'Portage d’un tableau de bord Power BI vers une application web Python autonome sur les données ouvertes de prix à la pompe (6 carburants). Traitement Pandas avec isolation des prix aberrants, filtres géographiques, Top 5 local et cartographie interactive déployée sur Streamlit Cloud.',
      tools: 'Python, Pandas, Streamlit, Streamlit Community Cloud',
    },
    {
      slug: 'meteo-streaming',
      url: 'https://irariana.github.io/portfolio/#/projets/meteo-streaming',
      title: 'ÉTUDE STATISTIQUE | MÉTÉO & STREAMING EN FRANCE',
      year: '2025',
      description:
        "Évaluation quantitative sur 105 semaines (2022-2023) de l’effet de la météo sur les recherches Netflix en croisant Open-Meteo et Google Trends. Formulation d'hypothèses, tests de corrélation (Spearman, Pearson) et régressions linéaires, publiés en HTML et PDF.",
      tools: 'R, R Markdown, Open-Meteo, Google Trends, GitHub Pages',
    },
  ],
  education: [
    {
      degree: 'BUT Sciences des Données (2e année)',
      institution: 'IUT de Sophia Antipolis',
      location: 'Sophia Antipolis',
      period: '2025 - En cours',
      details:
        'Programmation (Python, SQL, R), modélisation de bases de données, statistiques appliquées, Business Intelligence et gestion de projets data.',
    },
    {
      degree: 'Baccalauréat Général',
      institution: 'Lycée Français de Tananarive',
      location: 'Antananarivo',
      period: '2025',
      details: 'Spécialités Mathématiques et Physique-Chimie.',
    },
  ],
  experiences: [
    {
      role: 'Bénévole en soutien scolaire',
      organization: 'Centre d’éducation local',
      location: 'Madagascar',
      period: '2022 - 2024',
      details:
        'Accompagnement aux devoirs dans plusieurs matières et organisation d’activités pédagogiques auprès d’élèves en situation de précarité.',
    },
    {
      role: 'Stagiaire d’observation',
      organization: 'BNI Madagascar, Agence 67ha Nord',
      location: 'Antananarivo',
      period: '2022',
      details:
        'Observation du fonctionnement quotidien d’une agence bancaire et découverte de la gestion de la relation client.',
    },
  ],
  distinctions:
    'Finaliste du Rallye Mathématiques de Madagascar (19e édition, 2023, catégorie C) ; Diplôme DALF niveau C2 (Alliance Française, 2025).',
  interests:
    'Football, musique, jeux vidéo et suivi des nouvelles technologies (intérêt particulier pour les projets data dans le sport et les médias).',
};

export type CvVariantId = 'data-engineering' | 'data-bi';

export interface CvVariantConfig {
  label: string;
  filename: string;
  data: CvData;
}

const CV_DATA_ENGINEERING: CvData = {
  ...CV_DATA,
  headline:
    'Data Engineer Junior · Recherche de stage (10 à 12 semaines dès avril 2027)',
  domains: [
    'Pipelines ETL',
    'Microsoft Fabric',
    'Python & PySpark',
    'Modélisation SQL',
  ],
  summary:
    'Étudiant en 2e année de BUT Sciences des Données à l’IUT de Sophia Antipolis, orienté ingénierie des données, automatisation ETL et architecture décisionnelle. Conception de pipelines Médaillon et PySpark sous Microsoft Fabric, collecte API REST en Python et structuration en schéma en étoile. Recherche un stage pour contribuer à des pipelines data concrets.',
};

export const CV_VARIANTS: Record<CvVariantId, CvVariantConfig> = {
  'data-engineering': {
    label: 'Data Engineering',
    filename: 'CV_Irariana_RAKOTOVAO_Data_Engineering.pdf',
    data: CV_DATA_ENGINEERING,
  },
  'data-bi': {
    label: 'Data & BI',
    filename: 'CV_Irariana_RAKOTOVAO_Data_BI.pdf',
    data: CV_DATA,
  },
};

