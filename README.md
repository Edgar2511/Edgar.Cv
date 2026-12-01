# Edgar Voskanayan: portfolio and CV

Personal portfolio, an ATS-friendly CV (web page and PDF) and interactive demos of two private projects.
React 19, TypeScript, Vite, React Router. Live at https://edgar-voskanayan-portfolio.netlify.app (Netlify, free plan).
It can still be built for GitHub Pages (`/Edgar.Cv/`): the base path is set by `SITE_BASE`.

## Design

One idea: the work should be usable on the page. The two project demos run inline in a browser frame, with a
Desktop / Phone toggle (the phone size makes the chat switch to its own mobile layout).

- Palette (5 values, `src/styles/tokens.css`): cobalt `#2230f5`, signal `#ff4f1f`, ink `#111111`, paper `#f5f6f8`, slate `#5a5e66`.
  Signal is for marks and large type only (it does not reach 4.5:1 on paper). The hero stays cobalt in both themes.
- Type: Bricolage Grotesque (display, variable weight and width), Instrument Sans (text), Geist Mono (dates and stacks). All self-hosted.
- Motion: one orchestrated moment (the hero name rises and widens on load). Everything else responds to a user action.
  `prefers-reduced-motion` disables it. No animation library.
- The technology filter in Experience matches a role by its tags or by its own description, so it cannot understate experience.
- Checked with axe-core (WCAG 2.2 AA) in both themes at desktop and phone width: no violations.

## Languages

Armenian (`hy`), Russian (`ru`) and English (`en`), chosen from the menu left of the theme toggle. A saved choice wins, otherwise the
browser's language is used, otherwise English. The choice is stored in `localStorage` and sets `<html lang>`.

- Interface text: `src/i18n/ui.ts` (one typed dictionary per language; a missing key is a type error).
- Content: English is the source in `src/content/*.ts`. `src/content/translations/{ru,hy}.ts` overlay it. Names, technologies and URLs are shared.
- `npm run check:i18n` (also part of `npm run build`) fails the build if a translation has a different structure, **different numbers**
  or a **missing technology name** compared with the English, so a translation cannot silently change a claim.
- The CV (`/cv` document and the PDF) always stays English: it is what recruiters and applicant-tracking systems parse. The page around it is translated.
- Fonts: Bricolage Grotesque and Instrument Sans cover Latin only, so Onest (Cyrillic) and Noto Sans Armenian are bundled as per-character
  fallbacks; the browser downloads them only on pages that use those scripts.
- To add a language: add it to `Lang` and `LANGS` (`src/i18n/lang.ts`), a dictionary in `ui.ts`, a `ContentTranslation` file, register it in `localize.ts`.

## Commands

Use Node 20.19+ or 22.12+.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type-check, build, and write a real `index.html` for each known route (`scripts/spa-routes.ts`). Base path `/Edgar.Cv/` (GitHub Pages) unless `SITE_BASE` is set |
| `npm run build:netlify` | Same build with `SITE_BASE=/` for the Netlify root domain |
| `npm run lint` | ESLint |
| `npm run check:i18n` | Verify the Russian and Armenian translations against the English source |
| `npm run pdf` | Regenerate `public/Edgar_Voskanayan_CV.pdf` from the content files (needs Chrome; set `CHROME_PATH` if it is not auto-detected) |
| `npm run demos` | Rebuild the two project demos into `public/demos/` (see below) |
| `npm run playground` | Re-copy the JavaScript Playground demos into `public/playground/` from local clones of the GitHub repos (see below) |

## Where the content lives

All text is in `src/content/` (typed in `types.ts`): `profile.ts`, `experience.ts`, `projects.ts`, `skills.ts`.
The website, the `/cv` page and the PDF all render from these files, so they cannot drift apart.
The phone number lives in `src/content/pdf-only.ts`, which only the PDF script imports, so it is in the PDF but not in the website bundle.

After editing content, run `npm run pdf`, then `npm run build`.

## CV

- `src/cv/CvDocument.tsx` is a single-column, text-only layout (no tables, icons or images) with standard headings.
- `/cv` shows it in the browser and can be printed. `scripts/generate-cv-pdf.tsx` renders the same component to a PDF with selectable text.
- Check a new PDF for page count and extracted text before publishing.

## Project demos

LightTracker and SecureChat come from private repositories whose back ends are not available. Their demos are
frontend builds that answer every API call from an in-browser mock with **fictional data** saved in `localStorage`.

- Source: local clones at `~/portfolio-demos/tracker` and `~/portfolio-demos/chat/frontend`, branch `portfolio-demo`
  (their `origin` remote is removed on purpose so nothing can be pushed to the original repositories).
- Switch: `VITE_DATA_SOURCE=demo`. Without it, those apps use their real API exactly as before; a normal build contains no demo code.
- LightTracker swaps the axios adapter (`src/lib/api/demo/`). SecureChat wraps `fetch` for `/api/*` and installs a fake socket (`src/demo/`).
  Messages still go through the real encrypt step; the mock key server decrypts them with a throw-away key pair generated in the browser.
- Demo sign-in has no passwords. Calls, uploads, push notifications and admin tools are switched off.
- `npm run demos` builds both, copies **only the built output** to `public/demos/`, and scans it for private hosts,
  tokens and keys, failing if it finds any. `public/demos/` is committed so the site deploys without the private sources.

## JavaScript Playground

`/playground` lists five early learning projects (2023), built while following an online JavaScript course: Cards, Drag & Drop,
Slider, Desk and Aim Training, plus Chats Manager, a front-end project on mock data. The 2023 ones are marked as learning projects on the page. A React rebuild of a ThemeSINE template (Carvilla) is deliberately not hosted because its licence could not be verified.

- The sources are the public repositories `projects`, `drag-n-drop`, `slider`, `desk`, `AIM_TRAINING` and `chats-manager` on GitHub.
- `npm run playground` copies the five static demos (only `index.html`, scripts, styles and images) and builds Chats Manager with
  `vite build --base=./` into `public/playground/<slug>/`, then scans the result for private hosts, secrets and
  local dev-server URLs. Clones are read from `~/portfolio-github/repos` (override with `PLAYGROUND_SRC`).
- The screenshots in `public/playground/*.jpg` are real captures of the running demos.

## Deploying to Netlify

Configuration is in `netlify.toml` (publish `dist/`, redirects, security and cache headers). The demos come from private
sources that are not in this repo, so deploy the **prebuilt** `dist/` instead of a remote build:

```bash
npm run lint && npm run build:netlify          # add `npm run demos` first if the demos changed
npx netlify-cli@27.19.0 login                  # once; approve in the browser
npx netlify-cli@27.19.0 deploy --dir dist --site edgar-voskanayan-portfolio           # draft preview URL
npx netlify-cli@27.19.0 deploy --dir dist --site edgar-voskanayan-portfolio --prod    # publish
```

Notes:
- `public/404.html` is the GitHub Pages deep-link redirect; `scripts/spa-routes.ts` removes it from root-based builds.
  Known routes (`/cv`, `/projects/*`, `/demos/*`) are real files; other paths get the app's "Page not found" screen with a 404 status.
- Change the PDF or any text in `src/content/`, run `npm run pdf`, then rebuild and redeploy.
- Netlify keeps the site on the free plan; no domain or paid add-on is configured.

## Deploying to GitHub Pages (alternative)

Run `npm run build` (base `/Edgar.Cv/`) and publish the contents of `dist/` to the `gh-pages` branch.
`public/404.html` and the script in `index.html` restore deep links there.

Before publishing anywhere, check: `npm run lint`, the build, `/`, `/cv`, `/projects/*` and both demos from the built output,
the PDF download, and that no real hosts, tokens or `.env` values are in `dist/`.
