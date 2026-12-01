import type { PlaygroundItem } from './types'

const GH = 'https://github.com/Edgar2511/'

/**
 * Five early learning projects (2023), built while following an online JavaScript course, and one front-end
 * project on mock data. Carvilla (React rebuild of a ThemeSINE template) is deliberately not hosted: its licence
 * could not be verified.
 * The hosted copies live in public/playground/<slug>/ (see scripts/sync-playground.sh); the source of truth
 * is the GitHub repository named in `github`.
 */
export const playground: PlaygroundItem[] = [
  {
    slug: 'chats-manager',
    name: 'Chats Manager',
    kind: 'app',
    year: '2025',
    description:
      'A support-ticket dashboard: a statistics card with period filters and a ticket list with status tabs, sorting and pagination. All data is mock data created in the browser.',
    tech: ['React', 'TypeScript', 'Effector', 'Tailwind CSS', 'Recharts'],
    demoHref: 'playground/chats-manager/',
    github: `${GH}chats-manager`,
    image: 'playground/chats-manager.jpg',
    imageAlt: 'A statistics card with a donut chart above a list of tickets with status labels.',
  },
  {
    slug: 'aim-training',
    name: 'Aim Training',
    kind: 'vanilla',
    year: '2023',
    description: 'A click game: choose 10, 20 or 30 seconds and click as many circles as you can before the timer ends.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    note: 'Reload the page to play again.',
    demoHref: 'playground/aim-training/',
    github: `${GH}AIM_TRAINING`,
    image: 'playground/aim-training.jpg',
    imageAlt: 'The game board with one blue circle and a timer reading Left 00:29.',
  },
  {
    slug: 'slider',
    name: 'Slider',
    kind: 'vanilla',
    year: '2023',
    description: 'A vertical full-screen slider: two buttons move the coloured title panels and the photos in opposite directions.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    credit: 'Photos from Unsplash.',
    demoHref: 'playground/slider/',
    github: `${GH}slider`,
    image: 'playground/slider.jpg',
    imageAlt: 'A slider with a coloured title panel on the left and a photograph on the right.',
  },
  {
    slug: 'cards',
    name: 'Cards',
    kind: 'vanilla',
    year: '2023',
    description: 'An expanding image gallery: click a card and it grows while the others shrink, driven by one CSS flex transition and a class toggle.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    credit: 'Photos from Unsplash.',
    demoHref: 'playground/cards/',
    github: `${GH}projects`,
    image: 'playground/cards.jpg',
    imageAlt: 'A gallery of five car photographs with the third card expanded.',
  },
  {
    slug: 'drag-n-drop',
    name: 'Drag & Drop',
    kind: 'vanilla',
    year: '2023',
    description: 'Move a card between three columns with the native HTML5 drag-and-drop events.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    note: 'Best with a mouse: native drag and drop does not work with touch on most phones.',
    demoHref: 'playground/drag-n-drop/',
    github: `${GH}drag-n-drop`,
    image: 'playground/drag-n-drop.jpg',
    imageAlt: 'A board with the columns Start, In progress and Ready; the card sits in the second column.',
  },
  {
    slug: 'desk',
    name: 'Desk',
    kind: 'vanilla',
    year: '2023',
    description: '500 squares that light up in a random colour on hover and fade out when the pointer leaves.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    note: 'Best with a mouse: it reacts to hover only.',
    demoHref: 'playground/desk/',
    github: `${GH}desk`,
    image: 'playground/desk.jpg',
    imageAlt: 'A grid of dark squares with some glowing in colour along the pointer path.',
  },
]
