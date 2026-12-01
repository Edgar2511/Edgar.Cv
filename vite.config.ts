import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site is served from a sub-path on GitHub Pages (/Edgar.Cv/) and from the domain root on Netlify.
// SITE_BASE overrides the default; netlify.toml and `npm run build:netlify` set it to "/".
const base = process.env.SITE_BASE ?? '/Edgar.Cv/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
