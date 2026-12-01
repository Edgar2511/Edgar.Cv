import type { PlaygroundKind, ProjectKind } from '../content/types'
import type { Lang } from './lang'

/** Every piece of interface text. Product names, technologies and the person's name are not translated. */
export interface UiStrings {
  skip: string
  language: string
  homeAria: (name: string) => string
  theme: { toLight: string; toDark: string }
  menu: { open: string; close: string }
  nav: { work: string; playground: string; experience: string; skills: string; contact: string; cv: string; primary: string; mobile: string }
  opensInNewTab: string
  hero: { download: string; seeWork: string; contact: string; profiles: string }
  about: { title: string; focus: string }
  work: { title: string; sub: string; tryIt: string; fullScreen: string; also: string; kind: Record<ProjectKind, string> }
  experience: {
    title: string
    hint: string
    filter: string
    status: (n: number, total: number, tech: string) => string
    related: string
  }
  skills: { title: string; education: string; languages: string }
  contact: { title: string; lead: string; copy: string; copied: string; failed: string; copiedStatus: string; failedStatus: string }
  project: {
    back: string
    glance: string
    kind: string
    period: string
    stack: string
    availability: string
    links: string
    kindProject: Record<ProjectKind, string>
    what: string
    problem: string
    mine: string
    try: string
    functionality: string
    built: string
    more: string
    next: string
    liveDemo: string
  }
  demo: { launch: string; desktop: string; phone: string; previewSize: string; fullScreen: string; frameTitle: (name: string) => string }
  cv: { title: string; download: string; print: string; note: string }
  playground: { title: string; lead: string; groups: Record<PlaygroundKind, { title: string; sub: string }>; open: string; source: string; back: string; workLead: string; kind: Record<PlaygroundKind, string> }
  notFound: { title: string; text: string; back: string }
  footer: { copyright: (year: number, name: string) => string; fonts: string }
  titles: { home: string; cv: string; notFound: string; playground: string; project: (name: string) => string }
}

const en: UiStrings = {
  skip: 'Skip to content',
  language: 'Language',
  homeAria: (name) => `${name}, home`,
  theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  menu: { open: 'Open menu', close: 'Close menu' },
  nav: { work: 'Work', playground: 'Playground', experience: 'Experience', skills: 'Skills', contact: 'Contact', cv: 'CV', primary: 'Primary', mobile: 'Mobile' },
  opensInNewTab: '(opens in a new tab)',
  hero: { download: 'Download CV', seeWork: 'See the work', contact: 'Contact', profiles: 'Profiles' },
  about: { title: 'About', focus: 'Areas of focus' },
  work: {
    title: 'Work you can use, not just read about',
    sub: 'The two internal tools below run in your browser with fictional data. Open one, click around, break it, reset it.',
    tryIt: 'Try it live',
    fullScreen: 'Open full screen',
    also: 'Also shipped',
    kind: { Freelance: 'Freelance', Professional: 'Professional' },
  },
  experience: {
    title: 'Experience',
    hint: 'Pick a technology to see where I have used it.',
    filter: 'Filter roles by technology',
    status: (n, total, tech) => `${n} of ${total} roles use ${tech}.`,
    related: 'Related:',
  },
  skills: { title: 'Skills', education: 'Education', languages: 'Languages' },
  contact: {
    title: "Let's talk about your frontend.",
    lead: 'I am open to frontend roles. Email is the fastest way to reach me.',
    copy: 'Copy email',
    copied: 'Copied',
    failed: 'Copy failed. Select the address above',
    copiedStatus: 'Email address copied to the clipboard',
    failedStatus: 'Could not copy automatically. Select the address and copy it.',
  },
  project: {
    back: 'Work',
    glance: 'At a glance',
    kind: 'Kind',
    period: 'Period',
    stack: 'Stack',
    availability: 'Availability',
    links: 'Links',
    kindProject: { Freelance: 'Freelance project', Professional: 'Professional project' },
    what: 'What it does',
    problem: 'The problem',
    mine: 'My part',
    try: 'What you can try',
    functionality: 'Main functionality',
    built: 'How it is built',
    more: 'More screens',
    next: 'Next project',
    liveDemo: 'Live demo',
  },
  demo: {
    launch: 'Launch the live demo',
    desktop: 'Desktop',
    phone: 'Phone',
    previewSize: 'Preview size',
    fullScreen: 'Full screen',
    frameTitle: (name) => `${name} live demo`,
  },
  cv: {
    title: 'Curriculum vitae',
    download: 'Download PDF',
    print: 'Print',
    note: 'The CV is in English so that recruiters and applicant-tracking systems can read it reliably.',
  },
  playground: {
    title: 'JavaScript Playground',
    lead: 'Smaller standalone projects, separate from my client work. Every one has a working live demo you can open and try.',
    groups: {
      vanilla: { title: 'Early learning projects, 2023', sub: 'Built while following an online JavaScript course, in plain HTML, CSS and JavaScript with no dependencies. They show where I started and are not recent commercial work.' },
      app: { title: 'Front-end project with mock data', sub: 'A React and TypeScript project from 2025. All data is mock data created in the browser; there is no backend.' },
    },
    open: 'Live demo',
    source: 'Source on GitHub',
    back: 'Back to the portfolio',
    workLead: 'Smaller standalone projects: early learning exercises from 2023 and a front-end project with mock data.',
    kind: { vanilla: 'Early learning project, vanilla JavaScript', app: 'Front-end project, mock data' },
  },
  notFound: { title: 'That page does not exist.', text: 'The address may be mistyped, or the page was moved.', back: 'Back to the portfolio' },
  footer: { copyright: (year, name) => `© ${year} ${name}.`, fonts: 'Set in Bricolage Grotesque and Instrument Sans.' },
  titles: {
    playground: 'JavaScript Playground — Edgar Voskanayan',
    home: 'Edgar Voskanayan — Frontend Developer (React, TypeScript, Next.js)',
    cv: 'CV — Edgar Voskanayan',
    notFound: 'Page not found — Edgar Voskanayan',
    project: (name) => `${name} — Edgar Voskanayan`,
  },
}

const ru: UiStrings = {
  skip: 'Перейти к содержимому',
  language: 'Язык',
  homeAria: (name) => `${name}, на главную`,
  theme: { toLight: 'Включить светлую тему', toDark: 'Включить тёмную тему' },
  menu: { open: 'Открыть меню', close: 'Закрыть меню' },
  nav: { work: 'Работы', playground: 'Песочница', experience: 'Опыт', skills: 'Навыки', contact: 'Контакты', cv: 'Резюме', primary: 'Основная навигация', mobile: 'Мобильная навигация' },
  opensInNewTab: '(откроется в новой вкладке)',
  hero: { download: 'Скачать резюме', seeWork: 'Смотреть работы', contact: 'Связаться', profiles: 'Профили' },
  about: { title: 'Обо мне', focus: 'Направления работы' },
  work: {
    title: 'Работы, которые можно попробовать, а не только прочитать',
    sub: 'Два внутренних инструмента ниже работают прямо в вашем браузере на вымышленных данных. Откройте любой, понажимайте, сломайте и сбросьте.',
    tryIt: 'Попробовать',
    fullScreen: 'Открыть на весь экран',
    also: 'Также сделано',
    kind: { Freelance: 'Фриланс', Professional: 'Рабочий проект' },
  },
  experience: {
    title: 'Опыт',
    hint: 'Выберите технологию, чтобы увидеть, где я её использовал.',
    filter: 'Фильтр ролей по технологии',
    status: (n, total, tech) => `${tech}: ${n} из ${total} мест работы.`,
    related: 'Связанные проекты:',
  },
  skills: { title: 'Навыки', education: 'Образование', languages: 'Языки' },
  contact: {
    title: 'Давайте обсудим ваш фронтенд.',
    lead: 'Открыт к предложениям по frontend-разработке. Быстрее всего связаться по почте.',
    copy: 'Скопировать почту',
    copied: 'Скопировано',
    failed: 'Не удалось скопировать. Выделите адрес выше',
    copiedStatus: 'Адрес почты скопирован в буфер обмена',
    failedStatus: 'Не удалось скопировать автоматически. Выделите адрес и скопируйте его.',
  },
  project: {
    back: 'Работы',
    glance: 'Коротко',
    kind: 'Тип',
    period: 'Период',
    stack: 'Стек',
    availability: 'Доступность',
    links: 'Ссылки',
    kindProject: { Freelance: 'Фриланс-проект', Professional: 'Рабочий проект' },
    what: 'Что это',
    problem: 'Какую задачу решает',
    mine: 'Моя часть',
    try: 'Что можно попробовать',
    functionality: 'Основные возможности',
    built: 'Как это устроено',
    more: 'Ещё экраны',
    next: 'Следующий проект',
    liveDemo: 'Живая демонстрация',
  },
  demo: {
    launch: 'Запустить живую демо-версию',
    desktop: 'Компьютер',
    phone: 'Телефон',
    previewSize: 'Размер предпросмотра',
    fullScreen: 'На весь экран',
    frameTitle: (name) => `${name}: живая демо-версия`,
  },
  cv: {
    title: 'Резюме',
    download: 'Скачать PDF',
    print: 'Печать',
    note: 'Резюме на английском, чтобы его надёжно читали рекрутеры и системы подбора персонала.',
  },
  playground: {
    title: 'Песочница JavaScript',
    lead: 'Небольшие самостоятельные проекты, не связанные с клиентской работой. У каждого есть рабочая живая демо-версия, которую можно открыть и попробовать.',
    groups: {
      vanilla: { title: 'Ранние учебные проекты, 2023', sub: 'Сделаны во время онлайн-курса по JavaScript на обычных HTML, CSS и JavaScript, без зависимостей. Они показывают, с чего я начинал, и не являются недавней коммерческой работой.' },
      app: { title: 'Фронтенд-проект на демонстрационных данных', sub: 'Проект на React и TypeScript, 2025 год. Все данные демонстрационные и создаются в браузере; бэкенда нет.' },
    },
    open: 'Живое демо',
    source: 'Исходный код на GitHub',
    back: 'Назад к портфолио',
    workLead: 'Небольшие самостоятельные проекты: ранние учебные упражнения 2023 года и фронтенд-проект на демонстрационных данных.',
    kind: { vanilla: 'Ранний учебный проект, чистый JavaScript', app: 'Фронтенд-проект, демонстрационные данные' },
  },
  notFound: { title: 'Такой страницы нет.', text: 'Возможно, адрес набран с ошибкой или страница перемещена.', back: 'Вернуться к портфолио' },
  footer: { copyright: (year, name) => `© ${year} ${name}.`, fonts: 'Набрано шрифтами Bricolage Grotesque и Instrument Sans.' },
  titles: {
    playground: 'Песочница JavaScript — Edgar Voskanayan',
    home: 'Edgar Voskanayan — Frontend-разработчик (React, TypeScript, Next.js)',
    cv: 'Резюме — Edgar Voskanayan',
    notFound: 'Страница не найдена — Edgar Voskanayan',
    project: (name) => `${name} — Edgar Voskanayan`,
  },
}

const hy: UiStrings = {
  skip: 'Անցնել բովանդակությանը',
  language: 'Լեզու',
  homeAria: (name) => `${name}, գլխավոր էջ`,
  theme: { toLight: 'Միացնել բաց թեման', toDark: 'Միացնել մուգ թեման' },
  menu: { open: 'Բացել մենյուն', close: 'Փակել մենյուն' },
  nav: { work: 'Աշխատանքներ', playground: 'Փորձարկումներ', experience: 'Փորձ', skills: 'Հմտություններ', contact: 'Կապ', cv: 'Ռեզյումե', primary: 'Հիմնական նավիգացիա', mobile: 'Բջջային նավիգացիա' },
  opensInNewTab: '(կբացվի նոր ներդիրում)',
  hero: { download: 'Ներբեռնել ռեզյումեն', seeWork: 'Տեսնել աշխատանքները', contact: 'Կապ', profiles: 'Պրոֆիլներ' },
  about: { title: 'Իմ մասին', focus: 'Ուղղություններ' },
  work: {
    title: 'Աշխատանքներ, որոնք կարելի է փորձել, ոչ միայն կարդալ',
    sub: 'Ստորև երկու ներքին գործիքներն աշխատում են անմիջապես ձեր բրաուզերում՝ հորինված տվյալներով։ Բացեք որևէ մեկը, փորձարկեք ազատ, փչացրեք, ապա վերականգնեք սկզբնական վիճակը։',
    tryIt: 'Փորձել կենդանի',
    fullScreen: 'Բացել ամբողջ էկրանով',
    also: 'Նաև արված է',
    kind: { Freelance: 'Ֆրիլանս', Professional: 'Աշխատանքային' },
  },
  experience: {
    title: 'Փորձ',
    hint: 'Ընտրեք տեխնոլոգիա՝ տեսնելու, թե որտեղ եմ այն օգտագործել։',
    filter: 'Դերերի զտում ըստ տեխնոլոգիայի',
    status: (n, total, tech) => `${tech}՝ ${total}-ից ${n} աշխատավայրում։`,
    related: 'Առնչվող նախագծեր՝',
  },
  skills: { title: 'Հմտություններ', education: 'Կրթություն', languages: 'Լեզուներ' },
  contact: {
    title: 'Եկեք քննարկենք ձեր frontend-ը։',
    lead: 'Բաց եմ frontend պաշտոնների առաջարկների համար։ Ամենաարագ կապվել կարելի է էլ. փոստով։',
    copy: 'Պատճենել էլ. փոստը',
    copied: 'Պատճենվեց',
    failed: 'Չհաջողվեց պատճենել։ Նշեք վերևի հասցեն',
    copiedStatus: 'Էլ. փոստի հասցեն պատճենվեց clipboard-ում',
    failedStatus: 'Չհաջողվեց ավտոմատ պատճենել։ Նշեք հասցեն և պատճենեք ձեռքով։',
  },
  project: {
    back: 'Աշխատանքներ',
    glance: 'Հակիրճ',
    kind: 'Տեսակ',
    period: 'Ժամանակահատված',
    stack: 'Տեխնոլոգիաներ',
    availability: 'Հասանելիություն',
    links: 'Հղումներ',
    kindProject: { Freelance: 'Ֆրիլանս նախագիծ', Professional: 'Աշխատանքային նախագիծ' },
    what: 'Ինչ է սա',
    problem: 'Ինչ խնդիր է լուծում',
    mine: 'Իմ մասնակցությունը',
    try: 'Ինչ կարելի է փորձել',
    functionality: 'Հիմնական հնարավորությունները',
    built: 'Ինչպես է կառուցված',
    more: 'Այլ էկրաններ',
    next: 'Հաջորդ նախագիծ',
    liveDemo: 'Կենդանի դեմո',
  },
  demo: {
    launch: 'Գործարկել կենդանի դեմոն',
    desktop: 'Համակարգիչ',
    phone: 'Հեռախոս',
    previewSize: 'Նախադիտման չափ',
    fullScreen: 'Ամբողջ էկրանով',
    frameTitle: (name) => `${name}՝ կենդանի դեմո`,
  },
  cv: {
    title: 'Ռեզյումե',
    download: 'Ներբեռնել PDF',
    print: 'Տպել',
    note: 'Ռեզյումեն անգլերեն է, որպեսզի ռեկրուտերները և թեկնածուների հետևման համակարգերը կարողանան այն հուսալիորեն կարդալ։',
  },
  playground: {
    title: 'JavaScript-ի փորձարկումներ',
    lead: 'Փոքր ինքնուրույն նախագծեր, որոնք կապ չունեն հաճախորդների համար արված աշխատանքի հետ։ Յուրաքանչյուրն ունի աշխատող կենդանի դեմո, որը կարող եք բացել և փորձել։',
    groups: {
      vanilla: { title: 'Վաղ ուսումնական նախագծեր, 2023', sub: 'Ստեղծվել են JavaScript-ի առցանց դասընթացի ընթացքում՝ սովորական HTML-ով, CSS-ով և JavaScript-ով, առանց կախվածությունների։ Դրանք ցույց են տալիս, թե որտեղից եմ սկսել, և վերջին շրջանի առևտրային աշխատանք չեն։' },
      app: { title: 'Frontend նախագիծ ցուցադրական տվյալներով', sub: 'React և TypeScript նախագիծ, 2025 թ.։ Բոլոր տվյալները ցուցադրական են և ստեղծվում են դիտարկիչում. backend չկա։' },
    },
    open: 'Կենդանի դեմո',
    source: 'Սկզբնական կոդը GitHub-ում',
    back: 'Վերադառնալ պորտֆոլիո',
    workLead: 'Փոքր ինքնուրույն նախագծեր՝ 2023 թվականի վաղ ուսումնական վարժանքներ և frontend նախագիծ ցուցադրական տվյալներով։',
    kind: { vanilla: 'Վաղ ուսումնական նախագիծ, մաքուր JavaScript', app: 'Frontend նախագիծ, ցուցադրական տվյալներ' },
  },
  notFound: { title: 'Այդպիսի էջ գոյություն չունի։', text: 'Հնարավոր է՝ հասցեն սխալ է գրված, կամ էջը տեղափոխվել է։', back: 'Վերադառնալ պորտֆոլիո' },
  footer: { copyright: (year, name) => `© ${year} ${name}։`, fonts: 'Տառատեսակներ՝ Bricolage Grotesque և Instrument Sans։' },
  titles: {
    playground: 'JavaScript-ի փորձարկումներ — Edgar Voskanayan',
    home: 'Edgar Voskanayan — Frontend ծրագրավորող (React, TypeScript, Next.js)',
    cv: 'Ռեզյումե — Edgar Voskanayan',
    notFound: 'Էջը չի գտնվել — Edgar Voskanayan',
    project: (name) => `${name} — Edgar Voskanayan`,
  },
}

export const ui: Record<Lang, UiStrings> = { en, ru, hy }
