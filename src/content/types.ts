export interface ExternalLink {
  label: string
  href: string
}

export interface ExperienceEntry {
  id: string
  company: string
  role: string
  /** Display dates, e.g. "Jan 2023 – Dec 2024" */
  period: string
  /** One-line context shown above the bullets */
  summary: string
  bullets: string[]
  tech: string[]
  projectSlugs?: string[]
}

export type ProjectKind = 'Professional' | 'Freelance'

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
  /** Portrait phone screenshot: shown at a narrow width instead of full width. */
  layout?: 'tall'
}

export interface Project {
  slug: string
  name: string
  kind: ProjectKind
  /** Short card line */
  tagline: string
  period: string
  /** What the product does */
  overview: string
  /** The problem it solves */
  problem: string
  /** My contribution, written to match what source history supports */
  contribution: string[]
  features: string[]
  implementation: string[]
  tech: string[]
  links: ExternalLink[]
  /** Path under BASE_URL of an interactive demo build */
  demo?: { href: string; note: string }
  images: ProjectImage[]
  /** Shown on the page when the original product is not publicly reachable */
  availability: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface EducationEntry {
  institution: string
  degree: string
  faculty: string
  period: string
}

export interface LanguageEntry {
  name: string
  level: string
}

export type PlaygroundKind = 'vanilla' | 'app'

/** An early learning project hosted under public/playground/<slug>/ and listed on the /playground page. */
export interface PlaygroundItem {
  slug: string
  name: string
  kind: PlaygroundKind
  year: string
  description: string
  tech: string[]
  /** Short usage caveat, e.g. "Best with a mouse". */
  note?: string
  /** Attribution for third-party material. */
  credit?: string
  /** Path to the hosted demo, relative to the site base. */
  demoHref: string
  github: string
  image: string
  imageAlt: string
}
