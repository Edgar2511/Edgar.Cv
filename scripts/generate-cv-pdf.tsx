/**
 * Renders <CvDocument/> to public/Edgar_Voskanayan_CV.pdf with Puppeteer.
 * The PDF has real, selectable text and is built from the same content files
 * as the website's /cv page.
 *
 *   npm run pdf
 *
 * Set CHROME_PATH to use a specific Chrome/Chromium binary.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'
import puppeteer from 'puppeteer'
import { CvDocument } from '../src/cv/CvDocument'
import { profile } from '../src/content/profile'
import { pdfOnly } from '../src/content/pdf-only'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'public', profile.cvFile)
const css = readFileSync(resolve(root, 'src/cv/cv.css'), 'utf8')

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${profile.name} — CV</title>
<style>
  html, body { margin: 0; padding: 0; background: #fff; }
  ${css}
</style>
</head>
<body>${renderToStaticMarkup(<CvDocument phone={pdfOnly.phone} />)}</body>
</html>`

const macChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const executablePath =
  process.env.CHROME_PATH ?? (existsSync(macChrome) ? macChrome : undefined)

const browser = await puppeteer.launch({ headless: true, executablePath })
try {
  const page = await browser.newPage()
  await page.setContent(html, { waitUntil: 'load' })
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
  })
  console.log(`Wrote ${out}`)
} finally {
  await browser.close()
}
