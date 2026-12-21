export type Locale = 'es' | 'en';

export interface SiteConfig {
  name: string;
  author: string;
  description: string;
  defaultLocale: Locale;
  links: {
    email: string;
    github: string;
  };
}
