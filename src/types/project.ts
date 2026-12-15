import type { Locale } from './site';

export type LocalizedText = Record<Locale, string>;

export type ProjectId = 'prevex' | 'atenea' | 'airecentinela';

export interface Project {
  id: ProjectId;
  name: string;
  number: string;
  category: LocalizedText;
  description: LocalizedText;
  technologies: readonly string[];
  repository: string;
  accent: string;
}
