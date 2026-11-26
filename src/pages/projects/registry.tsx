import type { ComponentType } from 'react';
import type { ProjectItem } from '../../types';

export interface CustomProjectPageProps {
  project: ProjectItem;
  onBack: () => void;
}

/**
 * Registre extensible des pages projet personnalisées.
 *
 * Pour ajouter une page sur mesure à un projet plus tard :
 * 1. Créez un composant dédié (ex: src/pages/projects/ObservatoireFluxPage.tsx)
 * 2. Importez-le ici et associez-le au slug correspondant :
 *
 *   'observatoire-flux': ObservatoireFluxPage,
 *
 * Tant qu'un slug n'est pas enregistré dans ce dictionnaire, la vue détail
 * affiche automatiquement une page vierge propre prête à être complétée.
 */
export const CUSTOM_PROJECT_PAGES: Record<string, ComponentType<CustomProjectPageProps>> = {};
