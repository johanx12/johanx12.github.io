/** Contract shared by Claude (data/logic) and OpenCode (UI). See CONTRACT.md. */
export type Lang = 'es' | 'en';
export type Localized<T = string> = Record<Lang, T>;
/** null = pending: anything null is hidden automatically, never replaced by fake data. */
export type Maybe<T> = T | null;

export type SectionId =
  | 'home' | 'about' | 'services' | 'technologies' | 'projects' | 'experience' | 'contact';

export interface Image {
  src: string;            // path under public/ (e.g. "images/hero.avif") or imported asset
  alt: Localized;
  width: number;
  height: number;
}

export interface Profile {
  name: string;
  title: Localized;
  headline: string;              // "I BUILD WHAT I IMAGINE." (brand line, kept in English)
  description: Localized;
  about: Localized<string[]>;    // paragraphs
  photo: Maybe<Image>;
  country: Localized;
  languages: { name: Localized; level: Localized }[];
  availability: Maybe<Localized>;
  brand: { name: string; tagline: string };
  manifesto: { lines: string[]; explanation: Localized };
}

export type LinkKind = 'github' | 'linkedin' | 'email' | 'brand';
export interface SocialLink { kind: LinkKind; label: string; href: Maybe<string> }

export interface FocusArea { id: string; icon: string; title: Localized; summary: Localized }

export interface Service {
  id: string;
  icon: string;                  // lucide icon name, kebab-case
  title: Localized;
  description: Localized;
  confirmed: boolean;            // unconfirmed services are not rendered
}

export type TechCategory = 'language' | 'framework' | 'database' | 'tooling' | 'ai';
/** No percentages: only honest, verifiable levels. 'pending' is never rendered. */
export type TechLevel = 'daily' | 'practical' | 'learning' | 'pending';
export interface Technology { id: string; name: string; category: TechCategory; level: TechLevel }

export type ProjectStatus = 'in-development' | 'experimental' | 'released' | 'archived';
/** Only 'public' projects ever reach the build output. */
export type ProjectVisibility = 'public' | 'private' | 'pending-approval';
export interface Project {
  slug: string;                  // kebab-case, unique, used in /{lang}/projects/{slug}/
  name: string;
  description: Localized;
  problem: Maybe<Localized>;
  solution: Maybe<Localized>;
  technologies: string[];        // Technology ids
  status: ProjectStatus;
  image: Maybe<Image>;
  gallery: Image[];
  repository: Maybe<string>;
  demo: Maybe<string>;
  caseStudy: Maybe<Localized<string[]>>;
  date: Maybe<string>;           // ISO yyyy-mm or yyyy-mm-dd
  visibility: ProjectVisibility;
  featured: boolean;
}

export type TimelineKind = 'education' | 'experience';
export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: Localized;
  organization: Localized;
  description: Localized;
  start: Maybe<string>;          // never invented: null hides the date
  end: Maybe<string>;
  order: number;
}

export interface ProcessStep { id: string; order: number; icon: string; title: Localized; description: Localized }

export interface SeoConfig {
  siteName: string;
  title: Localized;
  description: Localized;
  ogImage: Maybe<string>;        // path under public/
  locale: Localized;             // es-CO / en
}
