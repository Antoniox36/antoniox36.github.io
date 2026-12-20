import type { Locale } from './site';

export type LocalizedText = Record<Locale, string>;

export type ProjectId = 'prevex' | 'atenea' | 'airecentinela' | 'dexnova';

export interface Project {
  id: ProjectId;
  name: string;
  number: string;
  category: LocalizedText;
  description: LocalizedText;
  technologies: readonly string[];
  repository: string | null;
  accent: string;
}
