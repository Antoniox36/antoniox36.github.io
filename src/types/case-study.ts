import type { LocalizedText } from './project';

export interface ProjectFeature {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ArchitectureLayer {
  name: string;
  description: LocalizedText;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface CaseStudy {
  overview: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  features: readonly ProjectFeature[];
  architecture: readonly ArchitectureLayer[];
  metrics: readonly ProjectMetric[];
}
