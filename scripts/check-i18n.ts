/**
 * Build-time guard for the translations. English is the source of truth; Russian and Armenian must have the
 * same structure, the same numbers and the same technology names, so a translation can never silently drop a
 * claim, change a figure, or leave a gap.
 *
 *   tsx scripts/check-i18n.ts   (runs automatically as part of `npm run build`)
 */
import { experience } from '../src/content/experience'
import { education, languages, skills } from '../src/content/skills'
import { playground } from '../src/content/playground'
import { projects } from '../src/content/projects'
import { profile } from '../src/content/profile'
import { allTranslations } from '../src/content/translations/localize'
import { ui } from '../src/i18n/ui'

const problems: string[] = []
const fail = (msg: string) => problems.push(msg)

// Names that stay in Latin script in every language.
const KEEP = [
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'Redux Toolkit', 'RTK Query', 'Firebase', 'Storybook', 'Jest', 'Cypress',
  'i18next', 'Node.js', 'Express', 'Zustand', 'Socket.IO', 'Tailwind CSS', 'styled-components', 'Framer Motion', 'Yandex Maps',
  'Telegram API', 'Prettier', 'ESLint', 'JSDoc', 'Atomic Design', 'LightTracker', 'SecureChat', 'Telcell', 'Dinely', 'Vite',
  'dnd-kit', 'Recharts', 'react-hook-form', 'zod', 'axios', 'Radix', 'Rollup', 'localStorage', 'REST', 'PWA', 'SEO', 'SSR',
  'Kanban', 'Firestore', 'Realtime Database', 'Cloud Functions', 'Hosting', 'Nx', 'npm', 'QR', 'ThemeSINE', 'CarVilla', 'Unsplash',
]
// Skill items that are technology names, not descriptions: identical in every language.
const TECH_ITEMS = new Set([
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML', 'CSS', 'Redux Toolkit', 'RTK Query', 'Zustand', 'Tailwind CSS',
  'Styled Components', 'SCSS', 'Framer Motion', 'Jest', 'Cypress', 'React Testing Library', 'Git', 'Storybook', 'Webpack',
  'Vite', 'ESLint', 'Prettier', 'npm', 'Firebase', 'Node.js', 'Atomic Design',
])
const digits = (s: string) => (s.match(/\d+/g) ?? []).join('|')

function same(label: string, en: string, tr: string) {
  if (!tr || !tr.trim()) return fail(`${label}: empty translation`)
  if (digits(en) !== digits(tr)) fail(`${label}: numbers differ (en "${digits(en)}" vs "${digits(tr)}")`)
  for (const k of KEEP) if (en.includes(k) && !tr.includes(k)) fail(`${label}: "${k}" is missing`)
}
function sameList(label: string, en: readonly string[], tr: readonly string[]) {
  if (en.length !== tr.length) return fail(`${label}: ${tr.length} items, English has ${en.length}`)
  en.forEach((e, i) => same(`${label}[${i}]`, e, tr[i]))
}

for (const [lang, t] of Object.entries(allTranslations)) {
  if (!t) continue
  const p = (s: string) => `${lang} ${s}`
  same(p('profile.intro'), profile.intro, t.profile.intro)
  sameList(p('profile.summary'), profile.summary, t.profile.summary)
  if (t.focus.length !== 6) fail(p(`focus: expected 6 items, got ${t.focus.length}`))

  for (const job of experience) {
    const tj = t.experience[job.id]
    if (!tj) { fail(p(`experience "${job.id}" missing`)); continue }
    same(p(`${job.id}.summary`), job.summary, tj.summary)
    same(p(`${job.id}.period`), job.period, tj.period)
    sameList(p(`${job.id}.bullets`), job.bullets, tj.bullets)
  }
  for (const pr of projects) {
    const tp = t.projects[pr.slug]
    if (!tp) { fail(p(`project "${pr.slug}" missing`)); continue }
    const k = (f: string) => p(`${pr.slug}.${f}`)
    same(k('tagline'), pr.tagline, tp.tagline)
    same(k('period'), pr.period, tp.period)
    same(k('overview'), pr.overview, tp.overview)
    same(k('problem'), pr.problem, tp.problem)
    same(k('availability'), pr.availability, tp.availability)
    sameList(k('contribution'), pr.contribution, tp.contribution)
    sameList(k('features'), pr.features, tp.features)
    sameList(k('implementation'), pr.implementation, tp.implementation)
    if (tp.links.length !== pr.links.length) fail(k(`links: ${tp.links.length} vs ${pr.links.length}`))
    if (tp.images.length !== pr.images.length) fail(k(`images: ${tp.images.length} vs ${pr.images.length}`))
    if (pr.demo) same(k('demoNote'), pr.demo.note, tp.demoNote ?? '')
    pr.images.forEach((img, i) => {
      same(k(`images[${i}].alt`), img.alt, tp.images[i]?.alt ?? '')
      if (img.caption) same(k(`images[${i}].caption`), img.caption, tp.images[i]?.caption ?? '')
    })
  }
  for (const item of playground) {
    const tp = t.playground[item.slug]
    if (!tp) { fail(p(`playground "${item.slug}" missing`)); continue }
    const k = (f: string) => p(`playground.${item.slug}.${f}`)
    same(k('description'), item.description, tp.description)
    same(k('imageAlt'), item.imageAlt, tp.imageAlt)
    if (item.note) same(k('note'), item.note, tp.note ?? '')
    else if (tp.note) fail(k('note: translated but English has none'))
    if (item.credit) same(k('credit'), item.credit, tp.credit ?? '')
    else if (tp.credit) fail(k('credit: translated but English has none'))
  }
  if (t.skills.length !== skills.length) fail(p(`skills: ${t.skills.length} groups vs ${skills.length}`))
  skills.forEach((g, i) => {
    const tg = t.skills[i]
    if (!tg) return
    if (!tg.label.trim()) fail(p(`skills[${i}].label is empty`))
    if (tg.items.length !== g.items.length) return fail(p(`skills[${i}]: ${tg.items.length} items, English has ${g.items.length}`))
    g.items.forEach((item, j) => {
      if (TECH_ITEMS.has(item) && tg.items[j] !== item) fail(p(`skills[${i}][${j}]: "${item}" must stay unchanged, got "${tg.items[j]}"`))
      if (!tg.items[j]?.trim()) fail(p(`skills[${i}][${j}] is empty`))
    })
  })
  if (t.education.length !== education.length) fail(p('education length differs'))
  if (t.languages.length !== languages.length) fail(p('languages length differs'))
}

// Every UI language must define every key (the type guarantees it); also catch empty strings.
const walk = (o: unknown, path: string, lang: string) => {
  if (typeof o === 'string') { if (!o.trim()) fail(`ui ${lang}.${path} is empty`) }
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, `${path}.${k}`, lang)
}
for (const [lang, dict] of Object.entries(ui)) walk(dict, '', lang)

if (problems.length) {
  console.error(`i18n check failed (${problems.length}):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(`i18n check passed: ${Object.keys(allTranslations).join(', ')} match the English source.`)
