import type { Locale } from '../types/site';
import type { ProjectId } from '../types/project';

export function getProjectsUrl(locale: Locale): string {
  return locale === 'es' ? '/proyectos/' : '/en/projects/';
}

export function getProjectUrl(locale: Locale, id: ProjectId): string {
  return `${getProjectsUrl(locale)}${id}/`;
}

export function getHomeUrl(locale: Locale): string {
  return locale === 'es' ? '/' : '/en/';
}
