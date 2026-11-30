import type { ComponentType } from 'react';
import type { ProjectItem, TransitionOrigin } from '../../types';
import { AnalyseCarburantPage } from './AnalyseCarburantPage';
import { AnalyseCryptoPage } from './AnalyseCryptoPage';
import { DemographieFrancePage } from './DemographieFrancePage';
import { MeteoStreamingPage } from './MeteoStreamingPage';
import { SportShieldPage } from './SportShieldPage';
import { SpotifyKnnPage } from './SpotifyKnnPage';

export interface CustomProjectPageProps {
  project: ProjectItem;
  onBack: () => void;
  onNavigateProject?: (slug: string, origin?: TransitionOrigin) => void;
}

/**
 * Registre extensible des pages projet personnalisées.
 * Chaque nouveau projet ajouté peut disposer ici de sa propre mise en page dédiée.
 */
export const CUSTOM_PROJECT_PAGES: Record<
  string,
  ComponentType<CustomProjectPageProps>
> = {
  'analyse-carburant': AnalyseCarburantPage,
  'meteo-streaming': MeteoStreamingPage,
  sportshield: SportShieldPage,
  'analyse-crypto-temps-reel': AnalyseCryptoPage,
  'demographie-population-france': DemographieFrancePage,
  'recommandation-musicale-knn': SpotifyKnnPage,
};
