import { education, languages, skills } from '../skills'
import { experience } from '../experience'
import { profile } from '../profile'
import { playground } from '../playground'
import { projects } from '../projects'
import type { Lang } from '../../i18n/lang'
import type { EducationEntry, ExperienceEntry, LanguageEntry, PlaygroundItem, Project, SkillGroup } from '../types'
import { hy } from './hy'
import { ru } from './ru'
import type { ContentTranslation } from './types'

const FOCUS_EN = [
  'Production frontend development',
  'Complex business applications',
  'Reusable component architecture',
  'UI libraries and design systems',
  'Marketplace development',
  'Responsive, maintainable interfaces',
]

export interface LocalizedContent {
  profile: { name: string; title: string; where: string; location: string; intro: string; summary: readonly string[]; stackLine: string; email: string; linkedin: string; github: string; cvFile: string }
  focus: string[]
  experience: ExperienceEntry[]
  projects: Project[]
  playground: PlaygroundItem[]
  skills: SkillGroup[]
  education: EducationEntry[]
  languages: LanguageEntry[]
}

const translations: Partial<Record<Lang, ContentTranslation>> = { ru, hy }

const english: LocalizedContent = {
  profile: {
    name: profile.name,
    title: profile.title,
    where: `${profile.title} in ${profile.location}`,
    location: profile.location,
    intro: profile.intro,
    summary: profile.summary,
    stackLine: profile.stackLine,
    email: profile.email,
    linkedin: profile.linkedin,
    github: profile.github,
    cvFile: profile.cvFile,
  },
  focus: FOCUS_EN,
  experience,
  projects,
  playground,
  skills,
  education,
  languages,
}

const cache = new Map<Lang, LocalizedContent>()

/** The portfolio content in one language. English is the source; other languages overlay it. */
export function getContent(lang: Lang): LocalizedContent {
  const hit = cache.get(lang)
  if (hit) return hit
  const t = translations[lang]
  if (!t) return english

  const localized: LocalizedContent = {
    profile: { ...english.profile, ...t.profile },
    focus: t.focus,
    experience: experience.map((job) => ({ ...job, ...t.experience[job.id] })),
    projects: projects.map((p) => {
      const pt = t.projects[p.slug]
      return {
        ...p,
        tagline: pt.tagline,
        period: pt.period,
        overview: pt.overview,
        problem: pt.problem,
        contribution: pt.contribution,
        features: pt.features,
        implementation: pt.implementation,
        availability: pt.availability,
        links: p.links.map((l, i) => ({ ...l, label: pt.links[i] ?? l.label })),
        images: p.images.map((img, i) => ({ ...img, alt: pt.images[i]?.alt ?? img.alt, caption: pt.images[i]?.caption ?? img.caption })),
        demo: p.demo ? { ...p.demo, note: pt.demoNote ?? p.demo.note } : undefined,
      }
    }),
    playground: playground.map((item) => ({ ...item, ...t.playground[item.slug] })),
    skills: skills.map((_, i) => ({ label: t.skills[i].label, items: t.skills[i].items })),
    education: education.map((e, i) => ({ ...e, ...t.education[i] })),
    languages: languages.map((l, i) => ({ ...l, ...t.languages[i] })),
  }
  cache.set(lang, localized)
  return localized
}

export const allTranslations = translations
