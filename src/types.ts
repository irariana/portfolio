export type ThemeMode = 'light' | 'dark';

export type ProjectCategory =
  | 'Développement'
  | 'Analyse'
  | 'Data & BI'
  | 'Prototype';

export type BentoSize = 'wide' | 'tall' | 'standard' | 'full';

export type PreviewVariant =
  | 'fuel-analytics'
  | 'analytics-flow'
  | 'sql-studio'
  | 'geo-api'
  | 'budget-sim'
  | 'doc-index'
  | 'design-system';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  bentoSize: BentoSize;
  summary: string;
  previewVariant: PreviewVariant;
  accent: 'blue' | 'coral' | 'teal';
  liveUrl?: string;
  coverImage?: string;
  coverAlt?: string;
  coverFit?: 'cover' | 'contain';
  coverBg?: string;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'projects' }
  | { view: 'project-detail'; slug: string }
  | { view: 'about' }
  | { view: 'cv' };

export interface TransitionOrigin {
  x: number;
  y: number;
}

export type NavigateFn = (route: AppRoute, origin?: TransitionOrigin) => void;

export type HotspotId =
  | 'laptop'
  | 'notepad'
  | 'binders'
  | 'openbook'
  | 'window'
  | 'plant'
  | 'mug'
  | 'lamp'
  | 'clock';

export interface SceneHotspotMeta {
  id: HotspotId;
  label: string;
  screenHeading: string;
  screenMessage: string;
  screenActionHint: string;
  shortcutKey: string;
}
