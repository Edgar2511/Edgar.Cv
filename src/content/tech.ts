import { experience } from './experience'
import type { ExperienceEntry, Project } from './types'

const mentions = (texts: string[], tech: string) => {
  const needle = tech.toLowerCase()
  return texts.some((t) => t.toLowerCase().includes(needle))
}

/** A role uses a technology if it is tagged or named in the role's own description. */
export const jobUses = (job: ExperienceEntry, tech: string) =>
  job.tech.includes(tech) || mentions([job.summary, ...job.bullets], tech)

export const projectUses = (project: Project, tech: string) =>
  project.tech.includes(tech) ||
  mentions([project.overview, ...project.contribution, ...project.implementation], tech)

/**
 * Technologies offered as filters over the experience timeline. Curated for what recruiters scan for,
 * and kept only when at least one role actually uses the technology, so a filter never matches nothing.
 */
const CANDIDATES = [
  'React',
  'TypeScript',
  'Next.js',
  'Redux Toolkit',
  'RTK Query',
  'Styled Components',
  'Tailwind CSS',
  'Storybook',
  'Jest',
  'Cypress',
  'i18next',
  'Firebase',
  'Node.js',
]

export const lensTechnologies = CANDIDATES.filter((t) => experience.some((job) => jobUses(job, t)))
