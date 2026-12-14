import { weekMock, ctaBand } from '../layout.mjs'

export default {
  path: '/guides/how-to-time-block/',
  priority: 0.7,
  title: 'How to time block your week: a step-by-step guide',
  description: 'Time blocking means giving every task a set time on your calendar. Here is how to plan a time-blocked week in six steps, with tips for when the plan slips.',
  schema: ({ config }) => [{
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to time block your week',
    step: ['List what the week has to hold', 'Put in the fixed things first', 'Block your most important work early', 'Batch the small stuff', 'Leave buffers', 'Review and copy what worked'].map((n, i) => ({ '@type': 'HowToStep', position: i + 1, name: n })),
    url: config.siteUrl + '/guides/how-to-time-block/',
  }],
  body: ctx => `
<section class="band night"><div class="wrap article">
  <h1 style="color:#fff">How to time block your week</h1>
  <p class="lede">Time blocking means giving every task a set slot on your calendar, instead of keeping it on a list and hoping. You decide in advance when each thing will happen, so the day runs on a plan rather than on whatever shouts loudest.</p>
</div></section>
<section class="band"><div class="wrap article">
  <p>It works because a list only says <em>what</em>, while a block says <em>when</em> and <em>for how long</em>. Once tasks have a time, you can see whether the week actually fits, and you can stop deciding what to do next every hour.</p>

  <h2>1. List what the week has to hold</h2>
  <p>Write down everything you want or need to get done this week: work tasks, appointments, errands, exercise, and time for yourself. Rough is fine. Estimate how long each one takes, and add a little, since most things take longer than we think.</p>

  <h2>2. Put in the fixed things first</h2>
  <p>Meetings, classes, school runs and appointments can't move, so place them first. If they already live in another calendar, import them rather than retyping them.</p>

  <h2>3. Block your most important work early</h2>
  <p>Find the two or three things that matter most this week and give them long blocks, ideally at the time of day you think best. Treat these blocks like meetings with yourself.</p>

  <h2>4. Batch the small stuff</h2>
  <p>Email, messages, admin and quick errands go into one or two short blocks a day, instead of interrupting the big ones. A daily routine is a good home for the things you do every day.</p>

  <h2>5. Leave buffers</h2>
  <p>Leave gaps between blocks and keep part of each day unplanned. Things run over; buffers stop one late meeting from knocking over the whole afternoon.</p>

  <h2>6. Review and copy what worked</h2>
  <p>At the end of the week, look at what happened. Move what didn't get done, adjust your estimates, and copy the parts of the week that worked to next week so you don't start from scratch.</p>

  <div class="callout"><strong>When the plan slips</strong> (it will): don't throw the day away. Move the missed block to the next free slot, or delete it on purpose. A plan you adjust is still doing its job.</div>

  <h2>An example week</h2>
  <p>Fixed things first, important work in the mornings, small tasks batched, and a review on Friday.</p>
</div>
<div class="wrap" style="max-width:860px">${weekMock({
    label: 'Example time-blocked week', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], today: -1, from: 8, to: 18,
    blocks: [
      { d: 0, s: 9, e: 11.5, t: 'Most important task', c: 4 }, { d: 0, s: 12, e: 13, t: 'Lunch', c: 6 }, { d: 0, s: 14, e: 15, t: 'Meeting', c: 1 }, { d: 0, s: 16, e: 16.5, t: 'Email batch', c: 2 },
      { d: 1, s: 9, e: 11.5, t: 'Most important task', c: 4 }, { d: 1, s: 12, e: 13, t: 'Lunch', c: 6 }, { d: 1, s: 16, e: 16.5, t: 'Email batch', c: 2 },
      { d: 2, s: 9, e: 10, t: 'Meeting', c: 1 }, { d: 2, s: 10.5, e: 12, t: 'Project work', c: 4 }, { d: 2, s: 12, e: 13, t: 'Lunch', c: 6 }, { d: 2, s: 15, e: 16, t: 'Errands', c: 3 },
      { d: 3, s: 9, e: 11.5, t: 'Most important task', c: 4 }, { d: 3, s: 12, e: 13, t: 'Lunch', c: 6 }, { d: 3, s: 16, e: 16.5, t: 'Email batch', c: 2 },
      { d: 4, s: 9, e: 10.5, t: 'Project work', c: 4 }, { d: 4, s: 12, e: 13, t: 'Lunch', c: 6 }, { d: 4, s: 15, e: 16, t: 'Weekly review', c: 5 },
    ],
  })}</div>
<div class="wrap article" style="margin-top:36px">
  <h2>Doing it in Time Wizard</h2>
  <p>Time Wizard is built around this method. Import your calendar for the fixed things, tap an empty hour on the Week view to add a block, set up daily routines for the small recurring stuff, and select a whole week of blocks to copy it forward. If you use Claude, you can describe your week and ask it to create the blocks for you.</p>
</div></section>
${ctaBand(ctx, { title: 'Try it on next week', text: 'Free to start on the web. Your first time-blocked week is a few minutes away.' })}
`,
}
