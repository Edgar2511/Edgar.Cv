/**
 * Post-build: GitHub Pages cannot rewrite URLs, so a deep link such as /Edgar.Cv/cv would be answered
 * with HTTP 404 (and only then redirected by 404.html). This copies the built index.html into a
 * folder per known route so those URLs return a real 200. Unknown paths still use 404.html.
 *
 *   tsx scripts/spa-routes.ts   (runs automatically as part of `npm run build`)
 */
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { projects } from '../src/content/projects'

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const index = resolve(dist, 'index.html')
if (!existsSync(index)) throw new Error('dist/index.html not found: run vite build first')

const routes = ['cv', 'playground', ...projects.map((p) => `projects/${p.slug}`)]
for (const route of routes) {
  const dir = resolve(dist, route)
  mkdirSync(dir, { recursive: true })
  copyFileSync(index, resolve(dir, 'index.html'))
}
console.log(`spa-routes: wrote index.html for ${routes.length} routes`)

// public/404.html is the GitHub Pages deep-link redirect (it assumes the site lives at /Edgar.Cv/).
// On a root-hosted site (Netlify) it would send visitors to the wrong place, so it is not shipped;
// netlify.toml handles unknown paths instead.
if ((process.env.SITE_BASE ?? '/Edgar.Cv/') === '/') {
  rmSync(resolve(dist, '404.html'), { force: true })
  console.log('spa-routes: root base, removed GitHub Pages 404.html')
}
