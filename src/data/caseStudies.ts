import type { StructuredCaseStudy } from '../components/ProjectCaseStudyLayout';

const ASSET = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/* ============================================================================
 * 1. ANALYSE CARBURANT
 * ========================================================================== */

export interface AnalyseCarburantData extends StructuredCaseStudy {
  embedUrl: string;
  liveUrl: string;
}

export const ANALYSE_CARBURANT_STUDY: AnalyseCarburantData = {
  metaTag: 'Projet universitaire',
  year: '2026',
  hook: 'Portage en `Python` et `Streamlit` d’un tableau de bord initialement conçu sous `Power BI` pour comparer les prix des carburants en France, cartographier les stations et repérer les meilleurs tarifs.',
  stack: [
    { icon: 'python', label: 'Python' },
    { icon: 'streamlit', label: 'Streamlit' },
    { icon: 'pandas', label: 'Pandas' },
    { icon: 'powerbi', label: 'Réf. Power BI' },
  ],
  visual: {
    src: ASSET('assets/aistudio/image_cdf98b08.png'),
    alt: "Capture d'écran du tableau de bord Analyse du marché des carburants montrant les filtres, le top 5 des stations, les indicateurs et la carte interactive",
    caption:
      'Vue principale du tableau de bord Streamlit : filtres carburant et zone, Top 5 des stations les moins chères, indicateurs min/moyen/max et carte interactive.',
    fit: 'cover',
    bgColor: '#2A1F5D',
    lightboxBg: 'dark',
  },
  embedUrl: 'https://analysecarburant.streamlit.app/?embed=true',
  liveUrl: 'https://analysecarburant.streamlit.app',
  overview: {
    sections: [
      {
        title: 'Portage de Power BI vers Python',
        body: 'Le même tableau de bord ayant déjà été réalisé sur `Power BI`, l’objectif était de recréer l’interface et ses analyses directement en `Python` en une semaine, sans dépendre d’un outil BI propriétaire.',
      },
      {
        title: 'Rendre les relevés ouverts lisibles',
        body: 'Les données ouvertes de prix à la pompe sont brutes et hétérogènes. L’application regroupe filtres géographiques, `Top 5` local, indicateurs clés et carte des stations sur une même vue.',
      },
    ],
  },
  method: {
    sections: [
      {
        title: 'Filtrage et exclusion des anomalies',
        body: 'Les relevés sont nettoyés et typés avec `Pandas` sur `6` carburants (`Gazole`, `SP95`, `SP98`, `E10`, `E85`, `GPLc`). Une option dédiée isole les prix aberrants afin de ne pas biaiser les moyennes.',
      },
      {
        title: 'Interface Streamlit et cartographie',
        body: 'La barre latérale `Streamlit` filtre par carburant, région, département et commune. Les résultats mettent à jour simultanément les indicateurs `min / moyen / max` et la carte colorée par niveau tarifaire.',
      },
      {
        title: 'Classement local et mise en ligne',
        body: 'Le tableau `Top 5` fait ressortir immédiatement les stations les plus avantageuses sur la zone choisie, et l’ensemble est publié en continu sur `Streamlit Community Cloud`.',
      },
    ],
  },
  takeaway: {
    summary:
      'Ce projet m’a surtout appris à sortir de l’environnement `Power BI` pour appliquer directement en `Python` les étapes nécessaires à la création d’un tableau de bord.',
    points: [
      {
        kind: 'acquis',
        label: 'Acquis 01',
        text: 'Reprendre par le code le nettoyage, le filtrage et l’exclusion des anomalies avec `Pandas`, sans passer par les réglages visuels de `Power BI`.',
      },
      {
        kind: 'acquis',
        label: 'Acquis 02',
        text: 'Assembler les filtres dynamiques, la cartographie et les indicateurs clés sous `Streamlit` jusqu’au déploiement en ligne.',
      },
      {
        kind: 'limite',
        label: 'Limite',
        text: 'Produire un tableau de bord en `Python` demande davantage d’ajustements de mise en page qu’un outil BI dédié, et `Streamlit Cloud` met l’application en veille après inactivité.',
      },
    ],
  },
  links: [
    {
      label: 'Ouvrir l’application Streamlit',
      href: 'https://analysecarburant.streamlit.app',
      description:
        'Accès direct en plein écran à l’application interactive (filtres, carte, Top 5 et indicateurs clés).',
      primary: true,
      icon: 'external',
    },
  ],
};

/* ============================================================================
 * 2. MÉTÉO & STREAMING
 * ========================================================================== */

export interface ChartProof {
  id: string;
  tabLabel: string;
  src: string;
  alt: string;
  caption: string;
}

export interface MeteoStreamingData extends StructuredCaseStudy {
  reportUrl: string;
  charts: ChartProof[];
}

export const METEO_STREAMING_STUDY: MeteoStreamingData = {
  metaTag: 'Projet universitaire',
  year: '2025',
  hook: 'Étude statistique en `R` croisant `Open-Meteo` et `Google Trends` sur deux ans en France pour vérifier si la météo influence réellement les recherches Netflix.',
  stack: [
    { icon: 'r', label: 'R' },
    { icon: 'rmarkdown', label: 'R Markdown' },
    { icon: 'openmeteo', label: 'Open-Meteo' },
    { icon: 'googletrends', label: 'Google Trends' },
    { icon: 'github', label: 'GitHub Pages' },
  ],
  visual: {
    src: ASSET('assets/projects/meteo-streaming/courbe-miroir.png'),
    alt: "Graphique R montrant l'évolution comparée de l'indice Netflix et de l'ensoleillement en France (2022-2023)",
    caption:
      'Sortie R originale : évolution hebdomadaire comparée de l’indice Google Trends Netflix et de l’ensoleillement moyen sur 5 villes françaises.',
    fit: 'contain',
    bgColor: '#FFFFFF',
    lightboxBg: 'white',
  },
  reportUrl: 'https://irariana.github.io/analyse_meteo_streaming/',
  overview: {
    sections: [
      {
        title: 'Tester une intuition face aux données',
        body: 'L’idée que la pluie pousse mécaniquement vers le streaming est fréquente, mais rarement mesurée. L’étude sépare l’effet des précipitations, de l’ensoleillement, de la température et des vacances scolaires.',
      },
      {
        title: 'Cadre de l’étude sur 105 semaines',
        body: 'Les tests montrent que la pluie seule n’est pas significative (`Spearman = +0,108`, `p = 0,274`), contrairement au manque de soleil (`-0,455`, `p < 0,001`) et aux congés (`+4,1 pts`, `R² = 28 %`).',
      },
    ],
  },
  method: {
    sections: [
      {
        title: 'Protocole statistique et hypothèses',
        body: 'Avant l’exploration, `6` hypothèses ont été formulées à partir de deux références (`Eisinga et al. 2011`, `Zong et al. 2017`) afin d’encadrer les tests de corrélation et d’éviter le tri de résultats a posteriori.',
      },
      {
        title: 'Agrégation Open-Meteo et Google Trends',
        body: 'Les relevés journaliers `Open-Meteo` de `5` villes (`Paris`, `Lille`, `Strasbourg`, `Lyon`, `Marseille`) ont été agrégés en blocs stricts de `7` jours pour coïncider avec le calendrier `Google Trends` et les vacances.',
      },
      {
        title: 'Régressions linéaires et rapport R Markdown',
        body: 'Des tests `Spearman` / `Pearson`, un contrôle de décalage (`Lag 0` à `Lag 2`, effet maximal à `Lag 0`) et `3` régressions progressives sont compilés depuis un unique fichier `analyse.Rmd` vers le web et le `PDF`.',
      },
    ],
  },
  charts: [
    {
      id: 'courbe',
      tabLabel: 'Courbe miroir',
      src: ASSET('assets/projects/meteo-streaming/courbe-miroir.png'),
      alt: "Évolution comparée de l'indice Netflix et de l'ensoleillement en France entre 2022 et 2023",
      caption:
        'Quand l’ensoleillement diminue en hiver, l’indice Netflix évolue en miroir avant de redescendre au printemps.',
    },
    {
      id: 'nuages',
      tabLabel: 'Soleil, Température, Pluie',
      src: ASSET('assets/projects/meteo-streaming/nuages-meteo.png'),
      alt: 'Nuages de points comparant Netflix à l’ensoleillement, la température et les précipitations',
      caption:
        'Pente négative nette pour l’ensoleillement, plus modérée pour la température et droite presque plate pour les précipitations seules.',
    },
    {
      id: 'modele',
      tabLabel: 'Réel vs Prédit',
      src: ASSET('assets/projects/meteo-streaming/reel-vs-predit.png'),
      alt: 'Comparaison entre valeurs réelles et valeurs prédites par le modèle linéaire final C',
      caption:
        'Le modèle météo + vacances explique 28 % de la variance de Netflix (17,6 % pour YouTube) ; les 72 % restants relèvent surtout des sorties de séries.',
    },
  ],
  takeaway: {
    summary:
      'Ce projet m’a surtout appris à mener une enquête avec rigueur scientifique et à appliquer concrètement les notions de mathématiques et de `R` étudiées en cours.',
    points: [
      {
        kind: 'acquis',
        label: 'Acquis 01',
        text: 'Poser des hypothèses avant l’exploration et contrôler les variables confondantes (saisons, vacances) afin de ne pas surinterpréter une corrélation.',
      },
      {
        kind: 'acquis',
        label: 'Acquis 02',
        text: 'Mettre en pratique les outils statistiques (`Spearman`, `p-value`, régressions linéaires) dans `R` et produire un rapport `R Markdown` vérifiable.',
      },
      {
        kind: 'limite',
        label: 'Limite',
        text: '`Google Trends` reflète un intérêt de recherche relatif plutôt que le temps réel de visionnage, et la météo nationale est approchée à partir de 5 grandes villes.',
      },
    ],
  },
  links: [
    {
      label: 'Lire le rapport interactif',
      href: 'https://irariana.github.io/analyse_meteo_streaming/',
      description:
        'Publication HTML générée par `R Markdown` sur `GitHub Pages` avec code `R` dépliable et résultats complets.',
      primary: true,
      icon: 'external',
    },
    {
      label: 'Consulter le rapport PDF',
      href: 'https://github.com/irariana/analyse_meteo_streaming/blob/main/rapport_meteo_streaming.pdf',
      description:
        'Version mise en page de l’étude statistique et de l’ensemble des graphiques.',
      icon: 'pdf',
    },
    {
      label: 'Voir le code R sur GitHub',
      href: 'https://github.com/irariana/analyse_meteo_streaming',
      description:
        'Dépôt contenant le fichier `analyse.Rmd`, les scripts d’agrégation et les sorties.',
      icon: 'github',
    },
  ],
};

/* ============================================================================
 * 3. SPORTSHIELD
 * ========================================================================== */

export interface SportShieldRole {
  id: 'admin' | 'coach' | 'doctor' | 'athlete' | 'analyst';
  label: string;
  scope: string;
  summary: string;
}

export interface SportShieldData extends StructuredCaseStudy {
  rolesMatrix: SportShieldRole[];
}

export const SPORTSHIELD_STUDY: SportShieldData = {
  metaTag: 'Projet universitaire',
  year: '2026',
  hook: 'Prototype de plateforme fédérale de sprint conçu avec une base `SQLite` sous `DB Browser` et `Google AI Studio` pour relier suivi de performance, cloisonnement par rôle et secret médical.',
  stack: [
    { icon: 'sqlite', label: 'SQLite' },
    { icon: 'dbbrowser', label: 'DB Browser' },
    { icon: 'aistudio', label: 'Google AI Studio' },
  ],
  visual: {
    src: ASSET('assets/aistudio/image_daf66ba7.png'),
    alt: "Capture d'écran de l'espace Entraîneur SportShield montrant les sprinteurs suivis, leurs chronos, vitesse maximale, charge et statut médical simplifié",
    caption:
      'Vue Entraîneur du prototype : dernier chrono, vitesse max, charge 7j/28j, score de forme /100 et consigne médicale simplifiée sans jamais exposer le dossier clinique.',
    fit: 'cover',
    bgColor: '#F8FAFC',
    lightboxBg: 'white',
  },
  overview: {
    sections: [
      {
        title: 'Données dispersées et secret médical',
        body: 'Dans beaucoup de clubs, les chronos, le ressenti et les infos médicales circulent entre tableurs et messageries. L’entraîneur doit savoir si un sprinteur peut forcer en séance, mais le médecin ne peut pas partager le dossier clinique.',
      },
      {
        title: 'Un outil unique et cloisonné par métier',
        body: 'Imaginé dans un cours d’entrepreneuriat, le prototype réunit le suivi de sprint dans une plateforme où chaque rôle ne voit que ses données utiles : consigne terrain simple côté coach, secret médical intact et contrôle du sportif sur ses partages (`GPS`, santé).',
      },
    ],
  },
  method: {
    sections: [
      {
        title: 'Modèle relationnel SQLite v7',
        body: 'Avant le prototypage UI sur `Google AI Studio`, la base a été modélisée sur `DB Browser for SQLite` (clés étrangères, déclencheurs `SQL` et export/import au format `.sqlite`).',
      },
      {
        title: 'Interface, graphiques et itérations',
        body: 'L’interface a été réalisée sur `Google AI Studio` par itérations de prompts et d’arrangements visuels afin de restituer les données de sprint, de charge et de forme sous forme de graphiques clairs pour chaque métier.',
      },
      {
        title: 'Cloisonnement par rôle métier',
        body: 'Les 5 interfaces appliquent le moindre privilège : dossier clinique réservé au médecin affecté, données pseudonymisées pour l’analyste et accord du représentant légal obligatoire pour les mineurs.',
      },
    ],
  },
  rolesMatrix: [
    {
      id: 'admin',
      label: 'Administrateur',
      scope: 'Organisation',
      summary:
        'Gère les groupes, les affectations staff et le parc de capteurs, sans aucun accès aux chronos ni aux dossiers médicaux.',
    },
    {
      id: 'coach',
      label: 'Entraîneur',
      scope: 'Performance',
      summary:
        'Suit les chronos, la charge et la forme du groupe sur graphiques, avec uniquement une consigne médicale simple côté piste.',
    },
    {
      id: 'doctor',
      label: 'Médecin',
      scope: 'Secret médical',
      summary:
        'Tient le dossier clinique des sportifs affectés et publie en un clic un statut de disponibilité clair pour l’entraîneur.',
    },
    {
      id: 'athlete',
      label: 'Sportif',
      scope: 'Vie privée',
      summary:
        'Consulte ses performances, saisit son ressenti matinal et contrôle directement ses partages sensibles (coupure GPS, consentements).',
    },
    {
      id: 'analyst',
      label: 'Analyste',
      scope: 'Biomécanique',
      summary:
        'Contrôle la fiabilité des capteurs et compare les cohortes sur des données pseudonymisées, sans accès nominatif ni médical.',
    },
  ],
  takeaway: {
    summary:
      'Ce projet m’a surtout fait comprendre ce qui est nécessaire pour créer un `MVP` : partir d’un problème concret, conceptualiser l’idée, la traduire en maquette fonctionnelle puis la pitcher.',
    points: [
      {
        kind: 'acquis',
        label: 'Acquis 01',
        text: 'Transformer un problème terrain en concept produit structuré, en modélisant d’abord les données sur `SQLite` avant de construire l’interface.',
      },
      {
        kind: 'acquis',
        label: 'Acquis 02',
        text: 'Développer une maquette interactive sur `Google AI Studio` et préparer le pitch ainsi que les supports pour défendre le projet concrètement.',
      },
      {
        kind: 'limite',
        label: 'Limite',
        text: 'Le livrable reste au stade de `MVP` local dans le navigateur sur base `.sqlite`, sans serveur ni déploiement fédéral en production.',
      },
    ],
  },
  links: [
    {
      label: 'Tester le prototype en ligne',
      href: 'https://sportshield.ai.studio',
      description:
        'Accès aux comptes de démonstration (5 rôles) pour parcourir les différents espaces du prototype.',
      primary: true,
      icon: 'external',
    },
    {
      label: 'Consulter le guide de test (PDF, 10 pages)',
      href: ASSET('assets/aistudio/SportShield_Guide_de_test_add9cd2c.pdf'),
      description:
        'Scénario guidé étape par étape pour explorer les profils de démonstration sur `sportshield.ai.studio`.',
      icon: 'pdf',
    },
  ],
};

/* ============================================================================
 * 4. ANALYSE CRYPTO EN TEMPS RÉEL
 * ========================================================================== */

export interface MedallionStage {
  id: 'bronze' | 'silver-gold' | 'bi';
  label: string;
  tools: string;
  summary: string;
}

export interface AnalyseCryptoData extends StructuredCaseStudy {
  medallionStages: MedallionStage[];
}

export const ANALYSE_CRYPTO_STUDY: AnalyseCryptoData = {
  metaTag: 'Data & BI',
  year: '2026',
  hook: 'Pipeline de données sous `Microsoft Fabric` alimenté en `Python` depuis Binance et connecté à un tableau de bord `Power BI` pour suivre BTC, ETH et SOL en temps réel.',
  stack: [
    { icon: 'python', label: 'Python' },
    { icon: 'binance', label: 'Binance API' },
    { icon: 'fabric', label: 'Microsoft Fabric' },
    { icon: 'powerbi', label: 'Power BI' },
    { icon: 'dax', label: 'DAX' },
  ],
  visual: {
    src: ASSET('assets/aistudio/image_e11d905c.png'),
    alt: "Tableau de bord Power BI Analyse Crypto en temps réel affichant la courbe de prix BTCUSDT, l'horodatage de mise à jour, les cartes KPI 24h et la comparaison des volumes",
    caption:
      'Tableau de bord Power BI en thème sombre : courbe horaire, horodatage du dernier relevé, sélecteur BTC/ETH/SOL, KPI 24h et comparaison fixe des volumes.',
    fit: 'cover',
    bgColor: '#1D1D1D',
    lightboxBg: 'dark',
  },
  overview: {
    sections: [
      {
        title: 'Suivre trois paires majeures en continu',
        body: 'Les cotations crypto évoluent en permanence et les exports manuels deviennent vite obsolètes. L’objectif était d’alimenter automatiquement un tableau de bord `Power BI` affichant prix, variation `24h` et volume sur `BTCUSDT`, `ETHUSDT` et `SOLUSDT`.',
      },
      {
        title: 'Structurer un flux d’API pour la BI',
        body: 'L’architecture `Médaillon` dans `Microsoft Fabric` sépare le stockage brut des transformations analytiques afin de livrer une table finale `gold_crypto` propre et directement exploitable par le modèle sémantique.',
      },
    ],
  },
  method: {
    sections: [
      {
        title: 'Pipeline Médaillon sous Microsoft Fabric',
        body: 'Un script `Python` (`requests`) collecte les relevés depuis l’`API REST Binance` vers un `Lakehouse` (`Bronze`). `Dataflow Gen2` nettoie et type les colonnes pour charger la table `gold_crypto` dans le `Data Warehouse`.',
      },
      {
        title: 'Modèle sémantique et actualisation',
        body: 'La table `gold_crypto` alimente directement le modèle sémantique `Microsoft Fabric` afin d’actualiser les indicateurs sans rechargement manuel, avec un horodatage de dernière mise à jour et des mesures `DAX` calculées à la volée.',
      },
      {
        title: 'Interactions visuelles Power BI',
        body: 'Le rapport relie l’horodatage de mise à jour, le sélecteur de paire, la courbe de prix et les cartes KPI colorées. Le graphique comparatif des volumes reste volontairement indépendant du filtre d’actif pour préserver le contexte.',
      },
    ],
  },
  medallionStages: [
    {
      id: 'bronze',
      label: '01 · Bronze',
      tools: 'Python · Lakehouse',
      summary:
        'Collecte automatisée des cotations BTC, ETH et SOL depuis l’API Binance et stockage brut horodaté.',
    },
    {
      id: 'silver-gold',
      label: '02 · Silver -> Gold',
      tools: 'Dataflow Gen2 · Warehouse',
      summary:
        'Nettoyage, typage des champs et alimentation de la table analytique gold_crypto.',
    },
    {
      id: 'bi',
      label: '03 · Modèle & BI',
      tools: 'Modèle sémantique · Power BI',
      summary:
        'Connexion directe au modèle sémantique pour afficher courbe de prix, KPI 24h et volumes comparés.',
    },
  ],
  takeaway: {
    summary:
      'Ce projet m’a appris à automatiser la collecte de données par `API` et à construire un suivi en temps réel sous une architecture propre avec `Microsoft Fabric`.',
    points: [
      {
        kind: 'acquis',
        label: 'Acquis 01',
        text: 'Mettre en place un script `Python` pour interroger l’`API REST Binance` en continu et archiver automatiquement les relevés horodatés.',
      },
      {
        kind: 'acquis',
        label: 'Acquis 02',
        text: 'Structurer le flux temps réel en couches séparées (`Lakehouse`, `Dataflow Gen2`, `Data Warehouse`) pour alimenter `Power BI` sur une base propre et facile à maintenir.',
      },
      {
        kind: 'limite',
        label: 'Piste d’évolution',
        text: 'Ajouter une historisation longue durée et des seuils d’alerte permettrait d’analyser la volatilité sur plusieurs semaines au-delà du suivi en direct.',
      },
    ],
  },
  links: [
    {
      label: 'Consulter le rapport en ligne',
      href: 'https://irariana.github.io/dashboards/#/rapport/analyse-crypto-temps-reel',
      description:
        'Présentation et accès au tableau de bord `Power BI` sur `BTCUSDT`, `ETHUSDT` et `SOLUSDT`.',
      primary: true,
      icon: 'external',
    },
  ],
};

/* ============================================================================
 * 5. DÉMOGRAPHIE & POPULATION EN FRANCE
 * ========================================================================== */

export interface DataAnomalySummary {
  index: string;
  label: string;
  detail: string;
}

export interface StarTableSummary {
  name: string;
  role: string;
}

export interface DemographieFranceData extends StructuredCaseStudy {
  embedUrl: string;
  liveUrl: string;
  anomalies: DataAnomalySummary[];
  starTables: {
    fact: StarTableSummary;
    dimensions: StarTableSummary[];
  };
}

export const DEMOGRAPHIE_FRANCE_STUDY: DemographieFranceData = {
  metaTag: 'Examen pratique (4h30)',
  year: '2026',
  hook: 'Chaîne décisionnelle construite en 4h30 sous `Microsoft Fabric`, `PySpark` et `Power BI` pour nettoyer les données et analyser 48 ans de démographie française.',
  stack: [
    { icon: 'fabric', label: 'Microsoft Fabric' },
    { icon: 'pyspark', label: 'PySpark' },
    { icon: 'powerbi', label: 'Power BI' },
    { icon: 'dax', label: 'DAX' },
  ],
  visual: {
    src: ASSET('assets/projects/demographie-france/dashboard-preview.png'),
    alt: "Tableau de bord Power BI Démographie France (1975-2023) affichant la population totale, la variation annuelle YoY, la structure démographique, la pyramide des âges et le Top 3 régions",
    caption:
      'Vue globale du rapport Power BI (4 pages : Vue globale, Croissance, Comparer, Détails) alimenté par le Data Warehouse Fabric WH_Population.',
    fit: 'cover',
    bgColor: '#F4F7FC',
    lightboxBg: 'white',
  },
  embedUrl:
    'https://app.powerbi.com/view?r=eyJrIjoiZjdiN2M3OTMtOTFlYS00NjZjLTgwNmEtZTFkOGU5MmNlNzY2IiwidCI6ImJjMjA0NDdkLTg5NTItNGFjZC04M2U0LTVkNjhiNWVjZTQ2ZiIsImMiOjh9',
  liveUrl:
    'https://irariana.github.io/dashboards/#/rapport/demographie-population-france',
  overview: {
    sections: [
      {
        title: 'Chaîne décisionnelle en 4h30 d’examen',
        body: 'À partir de `3` fichiers `CSV` bruts (`193 928` lignes, encodages `ISO-8859-1` et `UTF-8`), il fallait bâtir l’ensemble de la chaîne sous `Microsoft Fabric` : stockage `Lakehouse`, nettoyage `PySpark`, modèle en étoile `Data Warehouse` et rapport `Power BI` de `4` vues.',
      },
      {
        title: 'Constats démographiques 1975-2023',
        body: 'La population atteint `68,04 M` en `2023` (`+29,4 %` depuis `1975`), avec un vieillissement marqué (indice passé de `41,7` à `90,3`) et `39,2 %` des habitants concentrés dans le `Top 3` des régions.',
      },
    ],
  },
  method: {
    sections: [
      {
        title: 'Audit qualité sur 5 anomalies',
        body: 'Le profilage initial a révélé une région absente (`Bretagne 53`), un département triplé (`Lot 46`), deux erreurs de libellés (`Femmmes`, `25 à 28 ans`) et une valeur aberrante de `80,3 M` en `2014` dans l’Indre.',
      },
      {
        title: 'Modélisation en étoile dans Fabric',
        body: 'Le Data Warehouse `WH_Population` sépare `Fact_Population` et `4` dimensions typées (`Dim_Geographie`, `Dim_Temps`, `Dim_Genre`, `Dim_Tranche_Age`) avec un identifiant d’ordre extrait par expression régulière pour trier les tranches d’âge.',
      },
      {
        title: 'Notebook PySpark et pipeline ETL',
        body: 'Le notebook `NB_ETL_Population.py`, orchestré par le pipeline `PL_ETL_Population`, lit `LH_Population`, applique les corrections puis charge les `5` tables cibles.',
      },
    ],
  },
  anomalies: [
    {
      index: '01',
      label: 'Région manquante',
      detail: 'Bretagne (53) réintégrée au référentiel.',
    },
    {
      index: '02',
      label: 'Doublon département',
      detail: 'Lot (46) dédoublonné avant jointure.',
    },
    {
      index: '03',
      label: 'Libellé genre',
      detail: '"Femmmes" normalisé en "Femmes".',
    },
    {
      index: '04',
      label: 'Tranche d’âge',
      detail: '"25 à 28 ans" corrigé en "25 à 29 ans" et trié.',
    },
    {
      index: '05',
      label: 'Valeur aberrante',
      detail: '80,3 M en 2014 ramené au niveau réel (7 902).',
    },
  ],
  starTables: {
    fact: {
      name: 'Fact_Population',
      role: '193 928 lignes · effectifs par année, territoire, âge et genre',
    },
    dimensions: [
      { name: 'Dim_Geographie', role: 'Départements et régions' },
      { name: 'Dim_Temps', role: 'Années et décennies (1975-2023)' },
      { name: 'Dim_Genre', role: 'Hommes / Femmes' },
      { name: 'Dim_Tranche_Age', role: 'Tranches ordonnées numériquement' },
    ],
  },
  takeaway: {
    summary:
      'Cet exercice en temps limité (4h30) m’a surtout appris concrètement l’enchaînement des étapes nécessaires pour passer de fichiers bruts à un tableau de bord `Power BI` cohérent.',
    points: [
      {
        kind: 'acquis',
        label: 'Acquis 01',
        text: 'Respecter l’ordre des étapes (audit des données, nettoyage `PySpark`, puis schéma en étoile) fait gagner du temps sur toute la suite de la construction.',
      },
      {
        kind: 'acquis',
        label: 'Acquis 02',
        text: 'Savoir arbitrer sous contrainte de temps : sécuriser d’abord la fiabilité du modèle et des mesures `DAX` avant de passer à la mise en forme des visuels.',
      },
      {
        kind: 'limite',
        label: 'Limite',
        text: 'En 4h30, l’objectif restait de livrer une chaîne fonctionnelle de bout en bout, sans marge pour automatiser les contrôles qualité ou approfondir les analyses croisées.',
      },
    ],
  },
  links: [
    {
      label: 'Ouvrir le rapport Power BI',
      href: 'https://irariana.github.io/dashboards/#/rapport/demographie-population-france',
      description:
        'Accès direct au tableau de bord publié (`4` pages : Vue globale, Croissance, Comparer, Détails).',
      primary: true,
      icon: 'external',
    },
  ],
};

/* ============================================================================
 * 6. RECOMMANDATION MUSICALE (KNN)
 * ========================================================================== */

export interface SpotifyKnnData extends StructuredCaseStudy {
  knnSteps: Array<{
    index: string;
    label: string;
    detail: string;
  }>;
}

export const SPOTIFY_KNN_STUDY: SpotifyKnnData = {
  metaTag: 'Article Data Science & Démo',
  year: '2026',
  hook: 'Prototype de recommandation musicale basé sur les données audio : nettoyage de `32 503` titres `Spotify`, modèle `KNN` (`scikit-learn`, distance cosinus) et démo statique en `JSON` sur `GitHub Pages`.',
  stack: [
    { icon: 'python', label: 'Python' },
    { icon: 'pandas', label: 'Pandas' },
    { icon: 'scikitlearn', label: 'scikit-learn' },
    { icon: 'javascript', label: 'Vanilla JS' },
    { icon: 'htmlcss', label: 'HTML / CSS' },
    { icon: 'github', label: 'GitHub Pages' },
  ],
  visual: {
    src: ASSET('assets/aistudio/image_fcfcc6bf.png'),
    alt: "Capture d'écran de l'application Recommandation musicale (KNN) affichant le Top 5 des morceaux similaires à Uptown Funk! avec leurs pourcentages de similarité",
    caption:
      'Interface web statique (HTML/CSS/Vanilla JS) : recherche sur Uptown Funk! et restitution instantanée du Top 5 calculé par NearestNeighbors(metric="cosine").',
    fit: 'contain',
    bgColor: '#FFFFFF',
    lightboxBg: 'white',
  },
  overview: {
    sections: [
      {
        title: 'Du concept au modèle sur données réelles',
        body: 'Conçu pour illustrer un article LinkedIn sur la Data Science, ce prototype met en pratique le filtrage par contenu sur `27 087` titres nettoyés (`Billboard Hot 100 & Spotify`). Chaque morceau est représenté par `9` variables audio normalisées (`StandardScaler`), puis comparé par `KNN` avec similarité cosinus pour extraire un `Top 5`.',
      },
      {
        title: 'Pré-calcul Python et démo sans serveur',
        body: 'Pour garantir un chargement instantané sans backend, les `5` plus proches voisins de chaque titre sont pré-calculés en `Python` et exportés dans un fichier `tracks_knn.json`. Une interface légère en `Vanilla JS` charge ce JSON côté client, trie la recherche par popularité et affiche les scores en direct sur `GitHub Pages`.',
      },
    ],
  },
  method: {
    sections: [
      {
        title: 'Audit et nettoyage',
        body: 'Filtrage du CSV brut (`32 503` lignes) : retrait des titres sans données audio, des colonnes synthétiques biaisées, des doublons et des anomalies pour conserver `27 087` titres uniques.',
      },
      {
        title: 'Normalisation et KNN cosinus',
        body: 'Standardisation des `9` variables audio (`danceability`, `energy`, `valence`, `tempo`, `loudness`...) via `StandardScaler`, puis calcul des `6` voisins par `NearestNeighbors(metric="cosine")` (hors titre source) converti en pourcentage de similarité.',
      },
      {
        title: 'Interface web statique',
        body: 'Export des recommandations pré-calculées en `JSON` pour alimenter une petite interface simple (`HTML`, `CSS`, `JavaScript`) permettant de rechercher un morceau et d’interagir directement avec le modèle.',
      },
    ],
  },
  knnSteps: [
    {
      index: '01',
      label: 'Profil audio chiffré',
      detail:
        'Chaque chanson est décrite par 9 mesures audio (tempo, énergie, positivité, aspect dansant, acoustique, volume...).',
    },
    {
      index: '02',
      label: 'Mise à la même échelle',
      detail:
        'Toutes les variables sont normalisées pour qu’un tempo en BPM ou un volume en dB n’écrase pas les critères compris entre 0 et 1.',
    },
    {
      index: '03',
      label: 'Similarité cosinus',
      detail:
        'L’algorithme compare l’orientation des profils audio : plus deux morceaux partagent la même signature globale, plus leur pourcentage de similarité est proche de 100 %.',
    },
    {
      index: '04',
      label: 'Choix des K voisins (Top 5)',
      detail:
        'Pour une chanson choisie, le modèle retourne directement les 5 titres qui lui sont les plus similaires.',
    },
  ],
  takeaway: {
    summary:
      'Ce projet m’a surtout appris à appliquer des concepts mathématiques sur des données réelles pour faire un premier pas concret dans le Machine Learning.',
    points: [
      {
        kind: 'acquis',
        label: 'Acquis 01',
        text: 'Utiliser le filtrage par contenu pour approcher la réalité et générer des recommandations à partir de mesures audio chiffrées.',
      },
      {
        kind: 'acquis',
        label: 'Acquis 02',
        text: 'Découvrir et mettre en pratique la similarité cosinus et l’algorithme `KNN` avec `scikit-learn`, une première approche qui m’a vraiment donné envie d’approfondir le Machine Learning.',
      },
      {
        kind: 'limite',
        label: 'Limite',
        text: 'Deux morceaux peuvent partager un profil mathématique proche tout en venant d’univers musicaux différents, car le modèle ne tient pas compte des habitudes d’écoute.',
      },
    ],
  },
  links: [
    {
      label: 'Tester la démo interactive',
      href: 'https://irariana.github.io/spotify_recommendations_knn/',
      description:
        'Application web statique sur `GitHub Pages` : recherche instantanée parmi `27 087` titres et affichage du `Top 5` par similarité cosinus.',
      primary: true,
      icon: 'external',
    },
    {
      label: 'Voir le dépôt GitHub',
      href: 'https://github.com/irariana/spotify_recommendations_knn',
      description:
        'Notebook `Python` d’audit, entraînement `scikit-learn`, export `tracks_knn.json` et interface `Vanilla JS` (`index.html`, `script.js`).',
      icon: 'github',
    },
  ],
};
