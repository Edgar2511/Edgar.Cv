import type { ExperienceEntry } from './types'

/** Reverse-chronological, as used on the site and in the CV. */
export const experience: ExperienceEntry[] = [
  {
    id: 'freelance-internal-tools',
    company: 'Freelance — internal tools for a private client',
    role: 'Frontend Developer',
    period: 'Jan 2026 – Present',
    summary:
      'Frontend development of internal business applications. The products are private and were built for internal use, not sold as public SaaS.',
    bullets: [
      'Built the frontend of LightTracker, a Jira-style project management application: Kanban board with drag and drop, backlog and sprints, task details with comments, attachments and change history, time tracking, analytics and team management.',
      'Implemented authentication screens, project member roles (editor / viewer) and password management flows against a REST API.',
      'Contributed features to an internal team chat application (React, Zustand, Socket.IO): image preview and fullscreen viewer, threads inbox improvements, chat archive, ticket creation settings, PWA support and mobile fixes.',
      'Made back-end changes in Node.js and Express where features needed API work.',
      'Use AI-assisted development and multi-agent workflows in daily front-end and back-end integration work.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'React Router', 'dnd-kit', 'Node.js', 'REST API'],
    projectSlugs: ['lighttracker', 'securechat'],
  },
  {
    id: 'dinely',
    company: 'Dinely',
    role: 'Frontend Developer',
    period: 'Feb 2025 – Dec 2025',
    summary:
      'QR-code restaurant ordering platform: guests scan a code, open the menu and order without installing an app.',
    bullets: [
      'Worked on the frontend of the restaurant administration and seller dashboards: menu, product and order management.',
      'Contributed to the shared UI library integration and authentication fixes in the admin application.',
      'Worked with backend and design teams to deliver responsive interfaces.',
    ],
    tech: ['React', 'TypeScript', 'RTK Query', 'Styled Components', 'i18next', 'Atomic Design'],
    projectSlugs: ['dinely'],
  },
  {
    id: 'telcell-market',
    company: 'Telcell Market',
    role: 'Frontend Developer',
    period: 'Jan 2023 – Dec 2024',
    summary:
      'Armenian marketplace platform made of three applications: buyer, seller dashboard and admin dashboard.',
    bullets: [
      'Developed frontend functionality across the buyer, seller and admin applications.',
      'Created and maintained a shared npm UI library and utilities used across the platforms, following Atomic Design and documented with Storybook and JSDoc.',
      'Wrote tests with Jest and Cypress.',
      'Implemented light and dark themes with styled-components and a multilingual interface with i18next.',
      'Integrated third-party services including Yandex Maps and Firebase.',
      'Built animated landing pages with parallax effects using Framer Motion.',
      'Optimized the buyer application for SEO with Next.js server-side rendering, improving performance by 80–90%.',
      'Configured Prettier and ESLint and took part in regular code reviews.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Styled Components', 'SCSS', 'Storybook', 'Jest', 'Cypress', 'i18next'],
    projectSlugs: ['telcell-market', 'tcm-ui-kit'],
  },
  {
    id: 'ra-services',
    company: 'RA Services',
    role: 'Frontend Developer',
    period: 'Aug 2021 – Dec 2022',
    summary: 'Logistics web application for ordering flight tickets online.',
    bullets: [
      'Developed the web application using Firebase as the backend: Firestore, Realtime Database, Cloud Functions and Hosting.',
      'Implemented authorization for online ticket ordering and integrated the Telegram API.',
      'Built email notifications for flight-related information.',
    ],
    tech: ['React', 'TypeScript', 'Redux', 'Firebase', 'Styled Components', 'Telegram API'],
  },
]
