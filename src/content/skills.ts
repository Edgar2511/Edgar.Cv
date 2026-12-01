import type { EducationEntry, LanguageEntry, SkillGroup } from './types'

/** Only technologies supported by the CV or project source code. */
export const skills: SkillGroup[] = [
  { label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML', 'CSS', 'Responsive web design'] },
  { label: 'State management', items: ['Redux Toolkit', 'RTK Query', 'Zustand'] },
  { label: 'UI and styling', items: ['Tailwind CSS', 'Styled Components', 'SCSS', 'Framer Motion'] },
  {
    label: 'Architecture',
    items: ['Reusable components', 'UI architecture', 'Design systems', 'Atomic Design', 'Component architecture', 'Frontend performance', 'SSR and SEO', 'Localization (i18next)'],
  },
  { label: 'Testing', items: ['Jest', 'Cypress', 'React Testing Library'] },
  { label: 'Tools', items: ['Git', 'Storybook', 'Webpack', 'Vite', 'ESLint', 'Prettier', 'npm'] },
  { label: 'Additional experience', items: ['REST APIs', 'Firebase', 'Node.js', 'AI-assisted development'] },
]

export const education: EducationEntry[] = [
  {
    institution: 'Yerevan State University (YSU)',
    degree: "Bachelor's Degree",
    faculty: 'Faculty of Informatics and Applied Mathematics',
    period: '2017 – 2024',
  },
]

export const languages: LanguageEntry[] = [
  { name: 'Armenian', level: 'Native' },
  { name: 'Russian', level: 'C1, fluent' },
  { name: 'English', level: 'B1, intermediate' },
]
