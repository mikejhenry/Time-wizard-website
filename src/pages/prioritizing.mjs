import { audiencePage } from '../audience.mjs'

// Audience: people who struggle to organize their thoughts or prioritize (Mike, Dec 14). Angle:
// brain dump, then choose what gets a time this week. The week only has so many hours, and the
// Week view's summary shows planned hours, done, moved and skipped. No built-in priority matrix,
// so don't claim one; Claude can help sort a dump if connected.
export default audiencePage({
  path: '/for/prioritizing/',
  priority: 0.7,
  title: 'Brain dump to plan: organize your thoughts and decide what comes first',
  description: 'When everything feels urgent, get it all out of your head, then give the few things that matter a time this week. Time Wizard and Claude turn a brain dump into a plan you can see.',
  h1: 'From everything at once to one thing next',
  lede: 'When forty things are in your head, they all feel urgent. Time Wizard helps you empty your head first, then choose which few get a time this week, and shows you the one to do now.',
  cta: 'Start free',
  week: {
    label: 'Example week after a brain dump',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    today: 0,
    from: 8, to: 18,
    blocks: [
      { d: 0, s: 8.5, e: 9, t: 'Brain dump', c: 3 },
      { d: 0, s: 9, e: 11, t: '1. Grant application', c: 4, isNew: true },
      { d: 0, s: 14, e: 15, t: '2. Call landlord', c: 5, isNew: true },
      { d: 1, s: 9, e: 11, t: '1. Grant application', c: 4, isNew: true },
      { d: 1, s: 15, e: 16, t: '3. Tax receipts', c: 2, isNew: true },
      { d: 2, s: 9, e: 10.5, t: 'Team work', c: 1 },
      { d: 2, s: 13, e: 14, t: '4. Fix bike', c: 6, isNew: true },
      { d: 3, s: 9, e: 12, t: 'Team work', c: 1 },
      { d: 4, s: 9, e: 9.5, t: 'Weekly review', c: 3 },
    ],
    chat: { ask: 'Here\'s everything on my mind. Which four matter most this week? Give each one a block, the grant first, and leave the rest in a note.', done: 'Added 4 blocks to your week and a note called Later in Time Wizard.' },
  },
  problemTitle: 'Everything feels urgent when it\'s all in your head',
  problem: 'A head full of half-thoughts makes every task feel the same size. Writing it all down helps. Deciding what gets a slot this week is what turns the list into a plan, because a week only has so many hours.',
  fixes: [
    'Get it all out first, in a note or one message to Claude.',
    'Choose the few that matter and give each one a block of time.',
    'Leave the rest in a "Later" note, out of sight but not lost.',
    'Look at Today for the single next thing.',
  ],
  helpsTitle: 'From a messy list to a plan',
  helps: [
    { icon: 'note', title: 'A place to dump it', text: 'Start a note and type everything, in any order. You can sort it later.' },
    { icon: 'chat', title: 'Think it through with Claude', text: 'Paste your dump into Claude, talk through what matters, and ask it to put the top items on your week and the rest in a note.' },
    { icon: 'week', title: 'Hours are the limit', text: 'Blocks on a week show when you\'re planning more than fits, and the week\'s summary shows the hours planned, done, moved and skipped.' },
    { icon: 'board', title: 'Boards for big things', text: 'Break a big goal into cards on a board, and only schedule the next card.' },
    { icon: 'today', title: 'Just the next thing', text: 'Today shows what\'s scheduled now and today\'s tasks, not the whole mountain.' },
    { icon: 'repeat', title: 'A weekly reset', text: 'A routine like "Friday review" appears on its own, to move what slipped and choose next week\'s few.' },
  ],
  prompts: [
    ['Here\'s my list. Which three should I do this week if the grant is due Friday?', 'Talks it through with you, then can add blocks.'],
    ['Put the top three on my week in 90-minute blocks, mornings only.', 'Adds the blocks to your week.'],
    ['Add everything else to a note called Later.', 'Creates the note in Notes.'],
    ['What did I plan for Wednesday?', 'Reads your week and tells you.'],
  ],
  faqs: [
    { q: 'Does Time Wizard decide my priorities for me?', a: 'No. You decide. The app gives each choice a time so you can see what fits, and Claude, if you connect it, can talk the choice through with you.' },
    { q: 'Is there a priority matrix?', a: 'Not as a separate screen. You can make one as a board with four columns, or just schedule the most important things first.' },
    { q: 'Do I need Claude for this?', a: 'No. A note and a few blocks on the week work on their own. Claude is optional and can be revoked at any time in Settings.' },
    { q: 'How much does it cost?', a: 'It is free to use today. See <a href="/pricing/">Pricing</a>.' },
  ],
  ctaBand: { title: 'Empty your head, then pick the few', text: 'Free to start, on the web, Android and iPhone.' },
})
