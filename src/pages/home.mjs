import { weekMock, cards, steps, faq, faqSchema, ticks, ctaBand, icon } from '../layout.mjs'

const faqs = [
  { q: 'Is Time Wizard free?', a: 'Yes, it is free to use today, with no credit card. Paid plans aren\'t set up yet. If that changes, prices will be announced here first, and nobody is charged without choosing a plan. See <a href="/pricing/">Pricing</a>.' },
  { q: 'Which devices does it work on?', a: 'It runs in any web browser on a computer, tablet or phone, and as an app on Android and iPhone (the iPhone app is in beta). Everything syncs through your account. See <a href="/download/">Download</a>.' },
  { q: 'Do I need Claude to use it?', a: 'No. Time Wizard is a complete planner on its own. Connecting Claude is optional, and you can switch it off at any time.' },
  { q: 'What can Claude see and change?', a: 'Once you connect it, Claude can read your week, tasks, routines, notes, shopping list and boards. It can add events with reminders, tasks, notes, shopping items and board cards, change or delete events and notes, update the shopping list, and mark tasks done. You create the connection in Settings and can revoke it whenever you like. <a href="/claude/">More about Claude</a>.' },
  { q: 'Can I bring my existing calendar?', a: 'Yes. Export an .ics file from Google Calendar, Outlook or Apple Calendar and import it. The file is read on your device, and the import is a one-time copy rather than a live link.' },
  { q: 'Is my data private?', a: 'Time Wizard has no ads and no analytics or tracking tools, and your data is never sold. An email address is optional. You can delete your account and everything in it from Settings. See <a href="/privacy/">Privacy</a>.' },
]

export default {
  path: '/',
  priority: 1.0,
  title: 'Time Wizard: time-blocking planner for your week, tasks and routines',
  ogTitle: 'Time Wizard: the planner Claude can fill',
  description: 'Plan your week in time blocks with tasks, daily routines, notes, lists and boards in one app. Works on the web, Android and iPhone, and with Claude. Free to start.',
  schema: ({ config }) => [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: config.appName,
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Web, Android, iOS',
      url: config.siteUrl + '/',
      image: config.siteUrl + '/assets/icon-512.png',
      description: 'A time-blocking planner with a weekly time-block grid, tasks, daily routines, notes, a shopping list and kanban boards, on the web, Android and iPhone. It can connect to Claude so you can ask Claude to add events, tasks and notes.',
      inLanguage: ['en', 'es', 'fr', 'de', 'pt-BR', 'zh-CN', 'ja', 'hi'],
    },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: config.appName, url: config.siteUrl + '/' },
    faqSchema(faqs),
  ],
  body: ctx => {
    const { config, url } = ctx
    return `
<section class="band night hero"><div class="wrap">
  <div>
    <h1>Plan your week in time blocks. Let Claude fill them in.</h1>
    <p class="lede">Time Wizard is a time-blocking planner that keeps your week, your tasks and your daily routines in one place, on your phone and your computer. Ask Claude to add an event, and it lands in your week.</p>
    <div class="ctas"><a class="btn primary" href="${config.webAppUrl}/signup">Start free on the web</a><a class="btn ghost" href="${url('/download/')}">Get the app</a></div>
    <p class="fine">Free to start. No credit card. Email optional.</p>
  </div>
  ${weekMock({
    today: 1,
    blocks: [
      { d: 0, s: 7, e: 7.75, t: 'Morning routine', c: 3 },
      { d: 0, s: 9, e: 11, t: 'Deep work', sub: 'Proposal draft', c: 4 },
      { d: 0, s: 12, e: 13, t: 'Lunch + walk', c: 6 },
      { d: 0, s: 14, e: 15.5, t: 'Client call', c: 1 },
      { d: 1, s: 7, e: 7.75, t: 'Morning routine', c: 3 },
      { d: 1, s: 9, e: 10.5, t: 'Team standup', sub: '9 to 10:30', c: 1 },
      { d: 1, s: 11, e: 12.5, t: 'Deep work', c: 4 },
      { d: 1, s: 15.5, e: 16.5, t: 'Dentist', sub: '3:30 pm', c: 5, isNew: true },
      { d: 2, s: 7, e: 7.75, t: 'Morning routine', c: 3 },
      { d: 2, s: 10, e: 12, t: 'Workshop', c: 2 },
      { d: 2, s: 17, e: 18, t: 'Gym', c: 3 },
      { d: 3, s: 9, e: 11, t: 'Deep work', c: 4 },
      { d: 3, s: 13, e: 14, t: '1:1 with Sam', c: 1 },
      { d: 4, s: 9, e: 10, t: 'Plan next week', c: 6 },
      { d: 4, s: 15, e: 17, t: 'Errands', c: 2 },
      { d: 5, s: 10, e: 12, t: 'Farmers market', c: 3 },
      { d: 6, s: 17, e: 18, t: 'Weekly review', c: 6 },
    ],
    chat: { ask: 'Schedule a dentist appointment Tuesday at 3:30 with a reminder an hour before.', done: 'Added Dentist on Tuesday at 3:30 pm, with a reminder at 2:30.' },
  })}
</div></section>

<div class="facts" role="list" aria-label="Quick facts">
  <span role="listitem">Web, Android and iPhone</span>
  <span role="listitem">In 8 languages</span>
  <span role="listitem">Works with Claude</span>
  <span role="listitem">No ads, no tracking</span>
</div>

<section class="band"><div class="wrap split">
  <div>
    <h2>Your plans are scattered. Your week isn't on the page.</h2>
    <p class="lede">The meeting is in one calendar, the to-do list is in another app, the shopping list is on the fridge and the morning routine is in your head. By Wednesday the plan and the week have stopped matching.</p>
  </div>
  <div>
    <p>Time blocking fixes that by giving every task a place on the clock. Time Wizard makes it easy to keep up:</p>
    ${ticks([
      'Your week is a grid of time blocks you can see, drag and colour.',
      'Today brings your blocks, tasks and routines onto one screen.',
      'Notes, lists and project boards sit right next to the schedule.',
      'Reminders arrive before each block, on your phone or in your browser.',
    ])}
  </div>
</div></section>

<section class="band alt"><div class="wrap">
  <h2>How it works</h2>
  <p class="lede">Three steps from a messy week to a plan you can follow.</p>
  ${steps([
    { title: 'Bring in what you already have', text: 'Import your calendar from Google, Outlook or Apple with a calendar file, and set up the routines you do every day.' },
    { title: 'Give each task a block', text: 'Tap any empty hour on the Week view to add a block. Drag blocks around, colour them, and copy a good week to the next one.' },
    { title: 'Follow the plan, not your memory', text: 'Open Today to see what\'s next, tick things off, and let reminders tell you when the next block starts.' },
  ])}
</div></section>

<section class="band"><div class="wrap">
  <h2>Everything your week needs, in one planner</h2>
  <p class="lede">The tools most people spread across four or five apps.</p>
  ${cards([
    { icon: 'week', title: 'Week timetable', text: 'Plan in blocks on a weekly grid. Select several blocks at once to copy them to another week, change their times together or delete them.' },
    { icon: 'today', title: 'Today at a glance', text: 'Scheduled blocks, today\'s tasks and your daily routines together, so you always know what comes next.' },
    { icon: 'repeat', title: 'Routines that repeat', text: 'Daily routines show up every day on their own. Build reusable subroutines once, like a workout or morning prep, and drop them onto any day.' },
    { icon: 'note', title: 'Notes, lists and contacts', text: 'Notes that sync live between devices, a shopping list, and contacts for the people you plan around. Search everything from one box.' },
    { icon: 'board', title: 'Boards for bigger projects', text: 'Kanban boards with columns and cards, drag and drop or tap to move, for anything with more than a few steps.' },
    { icon: 'bell', title: 'Reminders and alarms', text: 'A reminder before each block. On phones, reminders can ring as alarms, and home-screen widgets show your day.' },
  ])}
  <p style="margin-top:24px"><a href="${url('/features/')}">See every feature</a></p>
</div></section>

<section class="band night"><div class="wrap split">
  <div>
    <h2 style="color:#fff">The planner Claude can fill</h2>
    <p class="lede">Connect Claude to Time Wizard and plan in plain words. Claude can read your week and add to it, and everything it adds shows up in the app on every device.</p>
    <div class="ctas"><a class="btn primary" href="${url('/claude/')}">How it works with Claude</a></div>
  </div>
  <div class="prompts" style="margin:0">
    <div class="prompt"><q>Add milk and eggs to my shopping list.</q><span>Added to your Shopping list.</span></div>
    <div class="prompt"><q>What does my Thursday look like?</q><span>Claude reads your Week and answers.</span></div>
    <div class="prompt"><q>Add a note called Trip ideas.</q><span>A new note appears in Notes.</span></div>
    <div class="prompt"><q>Mark "send the invoice" as done.</q><span>Ticked off in your tasks.</span></div>
  </div>
</div></section>

<section class="band"><div class="wrap">
  <h2>One plan instead of a calendar and a to-do app</h2>
  <div class="compare" style="margin-top:24px">
    <div class="card"><h3>A calendar plus a separate to-do list</h3>${ticks([
      'Meetings in one place, tasks in another',
      'Tasks float with no time to do them',
      'Routines and lists live somewhere else again',
      'Your assistant can talk about your plan, but not change it',
    ])}</div>
    <div class="card us"><h3>Time Wizard</h3>${ticks([
      'Events, tasks and routines on the same week',
      'Every task can get a block of time',
      'Notes, shopping list and boards beside the schedule',
      'Claude can add to your plan when you ask',
    ])}</div>
  </div>
</div></section>

<section class="band alt" id="who"><div class="wrap">
  <h2>Who uses Time Wizard</h2>
  <p class="lede">Different weeks, same idea: give the things that matter a time.</p>
  <div class="audiences" style="margin-top:24px">
    <a href="${url('/claude/')}"><strong>People who plan with Claude</strong><span>Ask Claude to build your week, and see it in your planner.</span><em>Plan with Claude</em></a>
    <a href="${url('/for/students/')}"><strong>Students</strong><span>Classes, study blocks and deadlines on one week.</span><em>For students</em></a>
    <a href="${url('/for/freelancers/')}"><strong>Freelancers</strong><span>Client work, admin and your own projects, without overbooking.</span><em>For freelancers</em></a>
    <a href="${url('/for/parents/')}"><strong>Busy parents</strong><span>School runs, routines and the shopping list in one place.</span><em>For parents</em></a>
    <a href="${url('/for/losing-track-of-time/')}"><strong>People who lose track of time</strong><span>See the day as blocks, with reminders before each one.</span><em>See how it helps</em></a>
  </div>
</div></section>

<section class="band"><div class="wrap split">
  <div>
    <h2>Private by design</h2>
    <p class="lede">Time Wizard was built to hold your plans, not to profile you.</p>
    <p><a href="${url('/privacy/')}">How your data is handled</a></p>
  </div>
  <div class="cols">
    <div class="card"><div class="ic">${icon('shield')}</div><h3>No ads, no tracking</h3><p>No advertising and no analytics tools. Your data is never sold.</p></div>
    <div class="card"><div class="ic">${icon('lock')}</div><h3>Offline, encrypted</h3><p>Optional offline mode keeps an encrypted copy on your device and syncs when you're back online.</p></div>
  </div>
</div></section>

<section class="band alt"><div class="wrap">
  <h2>Questions people ask first</h2>
  ${faq(faqs, url)}
</div></section>

${ctaBand(ctx)}
`
  },
}
