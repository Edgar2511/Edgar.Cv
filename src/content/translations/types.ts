/** Translated text for one language. Anything not listed here (names, technologies, URLs) is shared. */
export interface ExperienceTranslation {
  company: string
  role: string
  period: string
  summary: string
  bullets: string[]
}

export interface ProjectTranslation {
  tagline: string
  period: string
  overview: string
  problem: string
  contribution: string[]
  features: string[]
  implementation: string[]
  availability: string
  demoNote?: string
  /** Labels of `links`, in the same order. */
  links: string[]
  /** Alt text and caption of `images`, in the same order. */
  images: { alt: string; caption?: string }[]
}

/** Translated text of one playground item; name, tech, year and URLs are shared. */
export interface PlaygroundTranslation {
  description: string
  note?: string
  credit?: string
  imageAlt: string
}

export interface ContentTranslation {
  profile: { title: string; where: string; location: string; intro: string; summary: string[] }
  focus: string[]
  experience: Record<string, ExperienceTranslation>
  projects: Record<string, ProjectTranslation>
  playground: Record<string, PlaygroundTranslation>
  /** Same order as `skills`. */
  skills: { label: string; items: string[] }[]
  /** Same order as `education`. */
  education: { institution: string; degree: string; faculty: string; period: string }[]
  /** Same order as `languages`. */
  languages: { name: string; level: string }[]
}
