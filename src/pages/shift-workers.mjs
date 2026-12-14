import { audiencePage } from '../audience.mjs'

// Audience: shift workers (nurses, retail, hospitality, warehouse). The marketing guide uses
// "If you're a nurse working night shifts..." as its example of an ad hook finding its audience.
export default audiencePage({
  path: '/for/shift-workers/',
  priority: 0.7,
  title: 'Planner for shift workers: plan around shifts that change every week',
  description: 'Nurses, retail, hospitality and warehouse staff: put this week\'s shifts on a time-block planner, plan errands and rest around them, and get an alarm before you need to leave.',
  h1: 'Plan your life around this week\'s rota',
  lede: 'Days one week, nights the next, a double on Saturday. Time Wizard puts your shifts on a weekly grid, so you can see where errands, rest and the people you live with fit in.',
  cta: 'Start free',
  week: {
    label: 'Example shift week',
    today: 3,
    from: 6, to: 24,
    blocks: [
      { d: 0, s: 7, e: 19, t: 'Day shift', sub: '7 am to 7 pm', c: 1 },
      { d: 1, s: 7, e: 19, t: 'Day shift', sub: '7 am to 7 pm', c: 1 },
      { d: 2, s: 10, e: 11, t: 'Groceries', c: 2 },
      { d: 2, s: 14, e: 15, t: 'Dentist', c: 5 },
      { d: 2, s: 18, e: 20, t: 'Dinner with Jo', c: 6 },
      { d: 3, s: 9, e: 14, t: 'Sleep', c: 3 },
      { d: 3, s: 17, e: 17.5, t: 'Pack lunch', c: 2 },
      { d: 3, s: 18, e: 18.5, t: 'Leave for work', c: 5, isNew: true },
      { d: 3, s: 19, e: 24, t: 'Night shift', c: 1 },
      { d: 4, s: 9, e: 14, t: 'Sleep', c: 3 },
      { d: 4, s: 19, e: 24, t: 'Night shift', c: 1 },
      { d: 5, s: 11, e: 12, t: 'Laundry', c: 2 },
      { d: 6, s: 10, e: 12, t: 'Hike', c: 4 },
    ],
  },
  problemTitle: 'Most planners assume nine to five',
  problem: 'When your hours change every week, a to-do list can\'t tell you whether Thursday is a day off or a day to sleep. You end up booking the dentist on the morning after a night shift, or forgetting to buy food before a run of long days.',
  fixes: [
    'See this week\'s shifts and everything else on one grid, from early morning to midnight.',
    'Plan errands and appointments in the gaps that are really free.',
    'Set an alarm before you need to leave, not just before the shift starts.',
    'Keep the shopping list next to the week, ready for your day off.',
  ],
  helpsTitle: 'Made for weeks that don\'t repeat',
  helps: [
    { icon: 'week', title: 'Shifts at a glance', text: 'Each shift is a block on the week, so a run of nights or a double stands out before it arrives.' },
    { icon: 'bell', title: 'Alarms that ring', text: 'On iPhone (iOS 26 or later) and Android, reminders can ring as alarms, so the "leave now" block gets your attention.' },
    { icon: 'layers', title: 'Reuse a whole day', text: 'Save a sequence like "night-shift day" (sleep, meal, pack, leave) as a subroutine and drop it onto any day with one tap.' },
    { icon: 'cart', title: 'Shopping list', text: 'Add items during a break and check them off at the store. It syncs between devices.' },
    { icon: 'widget', title: 'On the lock-screen side of life', text: 'Home-screen widgets show today\'s schedule and the shopping list without opening the app.' },
    { icon: 'chat', title: 'Paste in your rota', text: 'If you connect Claude, paste this week\'s rota into a chat and ask it to put each shift on your planner.' },
  ],
  prompts: [
    ['Here\'s my rota: Mon and Tue 7 to 7, Thu and Fri nights 7 pm to 7 am. Put them on my week.', 'Adds each shift as a block.'],
    ['Remind me to leave at 6:15 on Thursday.', 'Adds the reminder to your week.'],
    ['Add bread, oat milk and coffee to my shopping list.', 'Adds three items to Shopping.'],
    ['What\'s free on Wednesday?', 'Reads your week and tells you.'],
  ],
  faqs: [
    { q: 'Can a block run past midnight?', a: 'Put a night shift in as two blocks, one on each side of midnight, so both days show it.' },
    { q: 'Can it read my work\'s scheduling app?', a: 'No. Time Wizard doesn\'t connect to rota or scheduling apps. You can add shifts yourself, import an .ics file if your employer offers one, or paste the rota into Claude if you\'ve connected it.' },
    { q: 'Does it work without signal?', a: 'Yes, with offline mode turned on. It keeps an encrypted copy on your phone and syncs when you\'re back online. See <a href="/privacy/#offline">how offline mode works</a>.' },
    { q: 'How much does it cost?', a: 'It is free to use today. See <a href="/pricing/">Pricing</a>.' },
  ],
})
