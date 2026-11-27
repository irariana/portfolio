import type { ComponentType } from 'react';
import type { ProjectItem } from '../../types';
import { AnalyseCarburantPage } from './AnalyseCarburantPage';

export interface CustomProjectPageProps {
  project: ProjectItem;
  onBack: () => void;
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
};
