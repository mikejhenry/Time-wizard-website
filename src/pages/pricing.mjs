import { ticks, faq, ctaBand } from '../layout.mjs'

export default {
  path: '/pricing/',
  priority: 0.7,
  title: 'Pricing',
  description: 'Time Wizard is free to use today, with no credit card. Paid plans are coming soon; prices will be announced here before anything changes.',
  body: ctx => `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Free to use today</h1>
  <p class="lede">There are no paid plans yet, so everything in Time Wizard is free while it's new. Paid plans are coming soon.</p>
  <div class="ctas"><a class="btn primary" href="${ctx.config.webAppUrl}/signup">Start free on the web</a></div>
</div></section>
<section class="band"><div class="wrap split">
  <div class="card us" style="border:2px solid var(--indigo)">
    <span class="tag live">Now</span>
    <h2>Free</h2>
    <p class="lede">No credit card. An email address is optional.</p>
    ${ticks(['Week time blocks, Today and daily routines', 'Notes, shopping list, contacts and boards', 'Reminders, alarms and home-screen widgets', 'The Claude connector', 'Web, Android and iPhone, in 8 languages'])}
  </div>
  <div class="card">
    <span class="tag">Coming soon</span>
    <h2>Paid plans</h2>
    <p>Prices aren't set yet. When they are, they'll be posted on this page and announced in the app before anything changes. Nobody is charged without choosing a plan themselves.</p>
  </div>
</div></section>
<section class="band alt"><div class="wrap"><h2>Questions</h2>${faq([
  { q: 'What happens when paid plans arrive?', a: 'Prices and what each plan includes will be posted here and announced in the app before anything changes.' },
  { q: 'How do I cancel?', a: 'There\'s nothing to cancel today, because nothing is charged. You can delete your account at any time from Settings.' },
], ctx.url)}</div></section>
${ctaBand(ctx)}
`,
}
