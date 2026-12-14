// Template for a page aimed at one audience. Each audience page keeps the same order as the
// home page (hero, problem, how it helps, example week, FAQ, call to action) so ads and posts
// aimed at that group can link straight to a page whose headline matches their message.
import { weekMock, cards, faq, faqSchema, ticks, ctaBand } from './layout.mjs'

export function audiencePage(a) {
  return {
    path: a.path,
    priority: a.priority ?? 0.8,
    title: a.title,
    description: a.description,
    schema: () => (a.faqs ? [faqSchema(a.faqs)] : []),
    body: ctx => {
      const { config, url } = ctx
      return `
<section class="band night hero"><div class="wrap">
  <div>
    <h1>${a.h1}</h1>
    <p class="lede">${a.lede}</p>
    <div class="ctas"><a class="btn primary" href="${config.webAppUrl}/signup">${a.cta || 'Start free on the web'}</a><a class="btn ghost" href="${url('/download/')}">Get the app</a></div>
    <p class="fine">Free to start. No credit card. Email optional.</p>
  </div>
  ${weekMock(a.week)}
</div></section>

<section class="band"><div class="wrap split">
  <div><h2>${a.problemTitle}</h2><p class="lede">${a.problem}</p></div>
  <div>${ticks(a.fixes)}</div>
</div></section>

<section class="band alt"><div class="wrap">
  <h2>${a.helpsTitle || 'How Time Wizard helps'}</h2>
  ${cards(a.helps)}
</div></section>

${a.prompts ? `<section class="band night"><div class="wrap">
  <h2 style="color:#fff">${a.promptsTitle || 'Things to ask Claude'}</h2>
  <p class="lede">${a.promptsLede || 'If you connect Claude (optional), requests like these land straight in your planner.'}</p>
  <div class="prompts">${a.prompts.map(([q, s]) => `<div class="prompt"><q>${q}</q><span>${s}</span></div>`).join('')}</div>
</div></section>` : ''}

${a.extra ? a.extra(ctx) : ''}

${a.faqs ? `<section class="band"><div class="wrap"><h2>Questions</h2>${faq(a.faqs, url)}</div></section>` : ''}

${ctaBand(ctx, a.ctaBand || {})}
`
    },
  }
}
