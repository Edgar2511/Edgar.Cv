import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'lighttracker',
    name: 'LightTracker',
    kind: 'Freelance',
    tagline: 'Internal Jira-style project management app: Kanban board, backlog, sprints, time tracking.',
    period: '2026',
    overview:
      'A project management application for internal team use. Projects are organised into sprints and a backlog, and tasks move across a seven-column Kanban board.',
    problem:
      'Teams need one place to plan sprints, break work into tasks, track progress and log time, with access controlled per project.',
    contribution: [
      'Main frontend developer: the project frontend history starts with the authentication UI and carries through backlog, board, time registration and membership features.',
      'Built the Kanban board, backlog tree, sprint views and task details with comments, attachments and change history.',
      'Implemented project member roles (editor / viewer), password change and admin password reset flows.',
      'Made a small number of back-end changes in the Node.js API.',
    ],
    features: [
      'Kanban board with drag and drop between seven status columns',
      'Backlog and sprints, including closing a sprint and carrying over unfinished tasks',
      'Task details: description, subtasks, assignee, priority, tags, estimates, comments, attachments and history',
      'Time tracking and project analytics charts',
      'Search and filters by text, assignee, priority, status, sprint and tags',
      'Team management, notifications and role-based access',
    ],
    implementation: [
      'React 19 and TypeScript on Vite, with Tailwind CSS and Radix-based components.',
      'Server state and session handled through React Context; every API request goes through one typed axios module.',
      'Drag and drop with dnd-kit, charts with Recharts, forms with react-hook-form and zod.',
      'The portfolio demo replaces the network layer with a browser-side mock API (axios adapter) backed by localStorage; the production request code is unchanged.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'dnd-kit', 'Recharts', 'react-hook-form', 'zod', 'axios'],
    links: [],
    demo: {
      href: 'demos/tracker/',
      note: 'Runs entirely in your browser with fictional sample data. Changes are saved locally and can be reset.',
    },
    images: [
      {
        src: 'projects/lighttracker-board.jpg',
        alt: 'LightTracker Kanban board with columns from "To do" to "Ready for testing", task cards with priority icons, tags and assignee avatars',
        caption: 'Kanban board of the active sprint. Screenshot of the demo build; all data is fictional and the interface is in Russian, as in the original.',
      },
      {
        src: 'projects/lighttracker-task.jpg',
        alt: 'LightTracker task details dialog showing description, subtasks, status, assignee, estimate, logged time and priority',
        caption: 'Task details: status, assignee, estimate and logged time, subtasks, comments and change history.',
      },
      {
        src: 'projects/lighttracker-analytics.jpg',
        alt: 'LightTracker project analytics page with summary tiles and bar charts of time per status and per specialization',
        caption: 'Project analytics (admin): estimate versus actual, time per status and per specialization.',
      },
    ],
    availability:
      'Private internal application. The original back end is not available, so this is a demonstration build with mock data.',
  },
  {
    slug: 'securechat',
    name: 'SecureChat',
    kind: 'Freelance',
    tagline: 'Internal team chat with channels, threads, reactions and a mobile layout.',
    period: '2026',
    overview:
      'An internal team messenger with channels, direct messages, threads, reactions, pinned messages, search, ticket chats and a full mobile interface. Messages are end-to-end encrypted in the original product.',
    problem:
      'Teams need conversations, tickets and tasks in one place, with private channels and a layout that works on a phone.',
    contribution: [
      'Contributor on a team project: roughly 28 commits and 11k added lines, mostly in the frontend.',
      'Added image preview with a fullscreen viewer, reply-quote scroll-to-original, threads inbox improvements and the chat archive section.',
      'Added channel avatars, ticket creation settings and PWA support with a service worker.',
      'Fixed timestamp handling, pinned message navigation and mobile layout issues, and made some back-end changes in services and routes.',
    ],
    features: [
      'Channels and direct messages with unread indicators',
      'Threads, replies, reactions and pinned messages',
      'Global and in-channel search',
      'Saved messages, drafts and ticket chats',
      'Responsive desktop and mobile interfaces',
    ],
    implementation: [
      'React 18, TypeScript and Vite with Zustand stores and Tailwind CSS.',
      'REST client with in-memory access token and cookie refresh; Socket.IO for real-time events.',
      'The portfolio demo substitutes seeded plaintext messages and a local fake socket for the encrypted server round-trip. No network connection is made.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'Socket.IO', 'Tailwind CSS', 'PWA'],
    links: [],
    demo: {
      href: 'demos/chat/',
      note: 'Portfolio demonstration with fictional conversations. Messages are stored in your browser only.',
    },
    images: [
      {
        src: 'projects/securechat-desktop.jpg',
        alt: 'SecureChat desktop view of the engineering channel with a thread panel open on the right, reactions and unread divider',
        caption: 'Desktop: channels and direct messages with unread badges, reactions, pinned messages and a thread panel. Demo build with fictional conversations; interface in Russian, as in the original.',
      },
      {
        src: 'projects/securechat-mobile.jpg',
        alt: 'SecureChat mobile layout of the engineering channel with a pinned message bar, a mention and the message composer',
        caption: 'Mobile: a separate layout with its own navigation, not a scaled-down desktop view.',
        layout: 'tall',
      },
    ],
    availability:
      'Private internal application. Features that need a server (calls, push notifications, uploads, admin) are disabled in the demo.',
  },
  {
    slug: 'telcell-market',
    name: 'Telcell Market',
    kind: 'Professional',
    tagline: 'Armenian marketplace with buyer, seller and admin applications.',
    period: 'Jan 2023 – Dec 2024',
    overview:
      'An online marketplace for Armenia made of three applications: a buyer storefront, a seller dashboard and an admin dashboard, with shared UI, localization and theming.',
    problem:
      'Shoppers, sellers and operators each need their own tools. Building them on a shared component library keeps the three applications consistent and maintainable.',
    contribution: [
      'Developed frontend functionality across the buyer, seller and admin applications.',
      'Created shared UI components and utilities and used them in all three applications.',
      'Implemented themes and multilingual interfaces, and integrated third-party services including Yandex Maps and Firebase.',
      'Worked on server-side rendering and SEO for the buyer application, improving performance by 80–90%.',
      'Built animated landing pages with Framer Motion, and wrote tests with Jest and Cypress.',
    ],
    features: [
      'Buyer storefront: catalog, product pages, cart, checkout, personal area',
      'Seller dashboard: products, orders, shops, warehouse and reviews',
      'Admin dashboard: categories, brands, sellers, banners, commissions and delivery settings',
      'Light and dark themes; Armenian, Russian and English interfaces',
    ],
    implementation: [
      'Next.js App Router with server-rendered metadata, sitemap and robots generation for the buyer site.',
      'Redux Toolkit for state; styled-components for theming; i18next for localization.',
      'An Nx monorepo for the seller and admin applications sharing a UI library.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Styled Components', 'SCSS', 'i18next', 'Jest', 'Cypress'],
    links: [
      { label: 'Telcell Business landing page', href: 'https://telcell.am/hy/business' },
      { label: 'Telcell corporate governance page', href: 'https://telcell.am/hy/corporate-management' },
    ],
    images: [],
    availability:
      'The original marketplace is no longer operating, so there is no live demo. Source code is company-owned and not published.',
  },
  {
    slug: 'tcm-ui-kit',
    name: 'TCM UI Kit',
    kind: 'Professional',
    tagline: 'Shared React component library used across the marketplace applications.',
    period: 'Jan 2023 – Dec 2024',
    overview:
      'A shared npm package of React components and utilities used by the buyer, seller and admin applications, documented in Storybook.',
    problem:
      'Three applications share one visual language. A shared library avoids duplicating components and keeps the interfaces consistent.',
    contribution: [
      'Contributed components and fixes to the shared library, such as a product share modal, address selection logic and a modal page-scroll lock.',
      'Followed Atomic Design and documented components with Storybook and JSDoc.',
      'Consumed the library across all three marketplace applications.',
    ],
    features: [
      'Buttons, inputs, phone and code inputs, pickers, modals, sliders and tooltips',
      'Light and dark theming through a provider',
      'Roughly one hundred documented Storybook stories',
    ],
    implementation: [
      'React and TypeScript, built with Rollup and published to npm with one entry point per component category.',
      'Storybook 7 with autodocs; styled-components for theming.',
    ],
    tech: ['React', 'TypeScript', 'Storybook', 'Styled Components', 'Rollup', 'npm'],
    links: [{ label: 'tcm-ui-kit on npm', href: 'https://www.npmjs.com/package/tcm-ui-kit' }],
    images: [],
    availability:
      'The company-internal kit is private; a public package is listed on npm. Storybook is not hosted publicly.',
  },
  {
    slug: 'dinely',
    name: 'Dinely',
    kind: 'Professional',
    tagline: 'QR-code restaurant ordering: scan, browse the menu and order without an app.',
    period: 'Feb 2025 – Dec 2025',
    overview:
      'A restaurant ordering platform. Guests scan a QR code, open the restaurant menu in the browser, browse products and place orders without installing an application.',
    problem:
      'Restaurants and cafes need a simple way to take orders and manage menus without apps or extra staff.',
    contribution: [
      'Frontend developer on the restaurant administration and seller dashboards.',
      'Contributed to UI library integration and authentication fixes in the admin application.',
      'Worked with the backend and design teams on responsive interfaces.',
    ],
    features: [
      'Restaurant administration and seller dashboards',
      'Menu, product and order management',
      'QR codes for restaurant tables',
      'Responsive interfaces; localized in several languages',
    ],
    implementation: [
      'React and TypeScript with RTK Query for API access and styled-components for styling.',
      'Atomic Design component structure and i18next localization.',
    ],
    tech: ['React', 'TypeScript', 'RTK Query', 'Styled Components', 'i18next', 'Atomic Design'],
    links: [{ label: 'dinely.co', href: 'https://dinely.co' }],
    images: [],
    availability:
      'The public landing page is live at dinely.co. The admin application requires the product back end and is not hosted as a demo.',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
