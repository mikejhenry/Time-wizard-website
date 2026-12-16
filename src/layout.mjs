// Shared layout and building blocks for every page.

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// Simple line icons (24x24, stroke uses currentColor).
const P = {
  week: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4v4H7z"/>',
  today: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11l2-8H6.2"/>',
  board: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M5 7h2M11 7h2M11 11h2M17 7h2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 14h5"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  devices: '<rect x="2" y="4" width="15" height="11" rx="1.5"/><path d="M6 19h7M9.5 15v4"/><rect x="17" y="9" width="5" height="11" rx="1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  widget: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/>',
  import: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 6 4.5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
}
export const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`

// Feature cards: [{icon, title, text}]
export const cards = items => `<div class="cols">${items.map(i => `<div class="card">${i.icon ? `<div class="ic">${icon(i.icon)}</div>` : ''}<h3>${i.title}</h3><p>${i.text}</p></div>`).join('')}</div>`

export const ticks = items => `<ul class="ticks">${items.map(t => `<li>${t}</li>`).join('')}</ul>`

export const steps = items => `<ol class="steps">${items.map(s => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol>`

// FAQ list. Each answer is HTML. Also returns schema.org data via faqSchema().
export const faq = (items, url = x => x) => `<div class="faq">${items.map(f => `<details><summary>${f.q}</summary><p>${f.a.replace(/href="(\/[^"]*)"/g, (_, p) => `href="${url(p)}"`)}</p></details>`).join('')}</div>`
export const faqSchema = items => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(f => ({ '@type': 'Question', name: f.q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
})

// A drawing of the app's Week view. Blocks: {d: day index, s: start hour, e: end hour, t: title, sub, c: colour 1-6, isNew}
export function weekMock({ days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], today = 1, from = 7, to = 19, blocks = [], chat = null, label = 'Example week' } = {}) {
  const hh = 26
  const hours = []
  for (let h = from; h < to; h++) hours.push(h)
  const fmt = h => (h === 12 ? '12p' : h > 12 ? `${h - 12}p` : `${h}a`)
  const time = h => {
    const hr = Math.floor(h), m = Math.round((h - hr) * 60)
    const ap = hr >= 12 ? 'pm' : 'am'
    const h12 = hr % 12 || 12
    return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${ap}`
  }
  const col = d => blocks.filter(b => b.d === d).map(b => {
    const top = (b.s - from) * hh, height = Math.max((b.e - b.s) * hh - 2, 16)
    return `<div class="blk c${b.c || 1}${b.isNew ? ' new' : ''}" style="top:${top}px;height:${height}px">${esc(b.t)}${height > 30 ? `<small>${b.sub ? esc(b.sub) : time(b.s)}</small>` : ''}</div>`
  }).join('')
  return `<figure class="mock" style="margin:0">
  <div class="app" role="img" aria-label="${esc(label)}: the Time Wizard Week view with colour-coded time blocks">
    <div class="app-bar"><b>Time Wizard</b><div class="tabs"><span>Today</span><span>Daily</span><span class="on">Week</span><span>Notes</span><span>Boards</span></div></div>
    <div class="grid" style="--days:${days.length};--hh:${hh}px">
      <div class="dh"></div>${days.map((d, i) => `<div class="dh${i === today ? ' today' : ''}">${d}</div>`).join('')}
      <div class="hours">${hours.map(h => `<div class="hr">${fmt(h)}</div>`).join('')}</div>
      ${days.map((_, i) => `<div class="col">${hours.map(() => '<div class="hr"></div>').join('')}${col(i)}</div>`).join('')}
    </div>
  </div>
  ${chat ? `<div class="chat" aria-label="Example request to Claude"><div class="who">You, to Claude</div><div class="you">${esc(chat.ask)}</div><div class="ok">${esc(chat.done)}</div></div>` : ''}
  <figcaption class="mock-note">${esc(label)}, drawn to show the app's Week view.</figcaption>
</figure>`
}

// Download button: a real link when the config has one, otherwise a clearly marked placeholder.
export function downloadButton(href, label, { style = 'primary' } = {}) {
  if (href) return `<a class="btn ${style}" href="${esc(href)}">${label}</a>`
  // PLACEHOLDER: no public download link yet. Set it in site.config.mjs.
  return `<span class="btn" aria-disabled="true" data-placeholder="download-link">${label}: link coming soon</span>`
}

export function ctaBand({ config, url }, { title = 'Plan next week in time blocks', text = 'Free to start on the web, on any computer or phone browser. No credit card, and an email address is optional.' } = {}) {
  return `<section class="band cta-band"><div class="wrap center">
  <h2>${title}</h2>
  <p class="lede" style="color:#e3e1ff">${text}</p>
  <div class="ctas" style="justify-content:center"><a class="btn primary" href="${config.webAppUrl}/signup">Start free on the web</a><a class="btn ghost" href="${url('/download/')}">Get the app</a></div>
</div></section>`
}

const NAV = [
  ['/features/', 'Features'],
  ['/claude/', 'Works with Claude'],
  ['/#who', "Who it's for", 'hide-sm'],
  ['/pricing/', 'Pricing', 'hide-sm'],
  ['/support/', 'Support', 'hide-sm'],
]

const FOOT = [
  ['Product', [['/features/', 'Features'], ['/claude/', 'Works with Claude'], ['/download/', 'Download'], ['/pricing/', 'Pricing']]],
  ["Who it's for", [['/for/adhd/', 'Adults with ADHD'], ['/for/professionals/', 'Professionals'], ['/for/students/', 'Students'], ['/for/freelancers/', 'Freelancers'], ['/for/parents/', 'Busy parents'], ['/for/', 'Everyone else']]],
  ['Help', [['/support/', 'Support and FAQ'], ['/privacy/', 'Privacy'], ['/guides/how-to-time-block/', 'How to time block'], ['@app', 'Open the web app']]],
]

// Measurement (README.md, section Measurement). All of it is off until set in site.config.mjs.
export const visitCounts = config => (config.tracking && config.tracking.visitCounts) || null

function verifyTags(config) {
  const t = config.tracking || {}
  return (t.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(t.googleSiteVerification)}">\n` : '') +
    (t.bingSiteVerification ? `<meta name="msvalidate.01" content="${esc(t.bingSiteVerification)}">\n` : '')
}

function measurementScripts({ config, preview, inline }) {
  const t = config.tracking || {}
  const vc = visitCounts(config)
  const attrs = ` data-app-hosts="${esc(new URL(config.webAppUrl).hostname)}"${t.appStoreProviderToken ? ` data-pt="${esc(t.appStoreProviderToken)}"` : ''}${vc ? ' data-goals="on"' : ''}`
  const links = preview ? `<script${attrs}>${inline.js}</script>` : `<script src="/assets/campaign-links.js"${attrs}></script>`
  const counts = vc && !preview ? `\n<script defer data-domain="${esc(vc.plausibleDomain)}" src="${esc(vc.scriptUrl)}"></script>` : ''
  return links + counts
}

export function renderPage(page, ctx) {
  const { config, url, preview, inline } = ctx
  const canonical = config.siteUrl + (page.path === '/404' ? '/404' : page.path)
  const title = page.path === '/' ? page.title : `${page.title} | ${config.appName}`
  const icon192 = preview ? inline.icon : '/assets/icon-192.png'
  const schemas = [].concat(page.schema ? page.schema(ctx) : [])
  const navLink = ([href, label, cls]) => `<a${cls ? ` class="${cls}"` : ''} href="${url(href)}"${href === page.path ? ' aria-current="page"' : ''}>${label}</a>`
  const footLink = ([href, label]) => `<li><a href="${href === '@app' ? config.webAppUrl : url(href)}">${label}</a></li>`
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${preview ? `<meta name="claude:search" content="Preview of the Time Wizard marketing website: ${esc(page.title)}. A product landing page for a time-blocking planner app, with a dark indigo header, a drawing of the weekly time-block grid, feature sections, FAQs and download links.">\n` : ''}<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${config.appName}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${config.siteUrl}/assets/icon-512.png">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#140d38">
<link rel="icon" type="image/png" href="${preview ? inline.icon : '/favicon.png'}">
${preview ? '' : '<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">\n<link rel="preload" href="/assets/fonts/sora-latin.woff2" as="font" type="font/woff2" crossorigin>\n'}${preview ? `<style>${inline.css}</style>` : '<link rel="stylesheet" href="/assets/styles.css">'}
${verifyTags(config)}${schemas.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="brand" href="${url('/')}"><img src="${icon192}" alt="" width="36" height="36">${config.appName}</a>
  <nav class="nav" aria-label="Main">${NAV.map(navLink).join('')}<a class="btn primary" href="${config.webAppUrl}/signup">Start free</a></nav>
</div></header>
<main id="main">
${page.body(ctx)}
</main>
<footer class="band foot"><div class="wrap">
  <div class="about"><a class="brand" href="${url('/')}"><img src="${icon192}" alt="" width="36" height="36">${config.appName}</a><p style="margin-top:12px">A time-blocking planner for your week, your tasks and your routines, on the web, Android and iPhone.</p><p>Questions? <a href="mailto:${config.supportEmail}">${config.supportEmail}</a></p></div>
  ${FOOT.map(([h, links]) => `<div><h2>${h}</h2><ul>${links.map(footLink).join('')}</ul></div>`).join('')}
  <p class="legal">&copy; ${new Date().getFullYear()} ${config.appName}. Claude is a trademark of Anthropic, PBC. ${config.appName} is an independent app that works with Claude; it is not made, endorsed or sponsored by Anthropic.</p>
</div></footer>
${measurementScripts(ctx)}
</body>
</html>
`
}
