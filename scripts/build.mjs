// Builds the static site. No dependencies: needs Node 18 or later.
//
//   node scripts/build.mjs            -> public/   (the site to deploy, clean URLs)
//   node scripts/build.mjs --preview  -> preview/  (same pages with relative links and
//                                        inlined CSS, fonts and images, for viewing as
//                                        plain files or in a private preview)
//
// Pages live in src/pages/*.mjs. Shared layout and parts live in src/layout.mjs.

import { readdir, readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import config from '../site.config.mjs'
import { renderPage } from '../src/layout.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const preview = process.argv.includes('--preview')
const outDir = join(root, preview ? 'preview' : 'public')

// Load every page module.
const pageDir = join(root, 'src', 'pages')
const files = (await readdir(pageDir)).filter(f => f.endsWith('.mjs')).sort()
const pages = []
for (const f of files) {
  const mod = await import(pathToFileURL(join(pageDir, f)).href)
  pages.push(mod.default)
}

// Where a page's file goes: '/' -> index.html, '/features/' -> features/index.html, '/404' -> 404.html
const fileFor = p => (p.path === '/404' ? '404.html' : join(p.path.replace(/^\//, ''), 'index.html'))

// Turning on visit counts needs the counting service allowed by the security headers in
// netlify.toml, or browsers would block it silently. Stop here if it isn't.
const vc = config.tracking && config.tracking.visitCounts
if (vc) {
  const toml = await readFile(join(root, 'netlify.toml'), 'utf8')
  const origin = new URL(vc.apiOrigin || vc.scriptUrl).origin
  for (const d of ['script-src', 'connect-src']) {
    const m = toml.match(new RegExp(d + ' ([^;"]*)'))
    if (!m || !m[1].includes(origin)) {
      console.error(`tracking.visitCounts is set, but netlify.toml doesn't list ${origin} in ${d}. Add it there, then build again.`)
      process.exit(1)
    }
  }
}

let inline = null
if (preview) {
  const css = await readFile(join(root, 'src', 'styles.css'), 'utf8')
  const font = async n => (await readFile(join(root, 'public', 'assets', 'fonts', n))).toString('base64')
  const img = async n => 'data:image/png;base64,' + (await readFile(join(root, 'public', 'assets', n))).toString('base64')
  inline = {
    css: css
      .replace('/assets/fonts/inter-latin.woff2', 'data:font/woff2;base64,' + (await font('inter-latin.woff2')))
      .replace('/assets/fonts/sora-latin.woff2', 'data:font/woff2;base64,' + (await font('sora-latin.woff2'))),
    icon: await img('icon-192.png'),
    js: (await readFile(join(root, 'src', 'campaign-links.js'), 'utf8')).replace(/<\/script/gi, '<\\/script'),
  }
  await rm(outDir, { recursive: true, force: true })
} else {
  // public/ also holds hand-made files (icons, fonts, favicon): only replace generated ones.
  await cp(join(root, 'src', 'styles.css'), join(outDir, 'assets', 'styles.css'))
  await cp(join(root, 'src', 'campaign-links.js'), join(outDir, 'assets', 'campaign-links.js'))
}

for (const page of pages) {
  const file = fileFor(page)
  const fromDir = dirname(file)
  // Link builder: clean absolute paths for the real site, relative file paths for preview.
  const url = target => {
    if (/^(https?:|mailto:|#)/.test(target)) return target
    const [path, hash = ''] = target.split('#')
    if (!preview) return target
    const t = path === '/' ? 'index.html' : join(path.replace(/^\//, ''), 'index.html')
    let r = relative(fromDir, t) || 'index.html'
    return r + (hash ? '#' + hash : '')
  }
  const html = renderPage(page, { config, url, preview, inline })
  const dest = join(outDir, file)
  await mkdir(dirname(dest), { recursive: true })
  await writeFile(dest, html)
}

if (!preview) {
  // sitemap.xml: every page except 404, home first.
  const today = new Date()
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const urls = pages
    .filter(p => p.path !== '/404' && !p.noindex)
    .sort((a, b) => (b.priority ?? 0.5) - (a.priority ?? 0.5))
    .map(p => `  <url>\n    <loc>${config.siteUrl}${p.path}</loc>\n    <lastmod>${ymd}</lastmod>\n    <priority>${(p.priority ?? 0.5).toFixed(1)}</priority>\n  </url>`)
    .join('\n')
  await writeFile(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`)
}

console.log(`Built ${pages.length} pages into ${relative(root, outDir)}/`)
