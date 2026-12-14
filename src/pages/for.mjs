import { audienceGrid } from '../audiences.mjs'
import { ctaBand } from '../layout.mjs'

export default {
  path: '/for/',
  priority: 0.7,
  title: 'Who Time Wizard is for',
  description: 'Time Wizard for students, professionals, freelancers, parents, shift workers, adults with ADHD, people who run late or feel scattered, and anyone building better habits.',
  body: ctx => `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Who Time Wizard is for</h1>
  <p class="lede">Different weeks, same idea: give the things that matter a time. Pick the page closest to yours.</p>
</div></section>
<section class="band"><div class="wrap">
  ${audienceGrid(ctx.url)}
</div></section>
${ctaBand(ctx)}
`,
}
