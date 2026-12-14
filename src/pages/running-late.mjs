import { audiencePage } from '../audience.mjs'

// Audience: people who are often late (Mike, Dec 14). Kept apart from /for/losing-track-of-time/:
// that page is about hours slipping inside the day; this one is about getting out of the door on
// time (leave-by alarms, travel and getting-ready blocks, a reusable "get ready" sequence).
export default audiencePage({
  path: '/for/always-running-late/',
  priority: 0.7,
  title: 'Stop running late: plan the leave time, not just the start time',
  description: 'If you\'re often late, plan the getting ready and the travel as well as the appointment. Time Wizard gives each one a block and an alarm, so "leave now" rings before it\'s too late.',
  h1: 'Be on time without the sprint',
  lede: 'Most lateness starts before you leave: the shower that ran long, the keys, the "five more minutes". Time Wizard plans the getting ready and the trip as blocks of their own, and rings before each one.',
  cta: 'Start free',
  week: {
    label: 'Example day with travel and buffers',
    days: ['Mon', 'Tue', 'Wed'],
    today: 1,
    from: 7, to: 15,
    blocks: [
      { d: 0, s: 7.5, e: 8.25, t: 'Get ready', c: 3 },
      { d: 0, s: 8.25, e: 8.75, t: 'Travel', c: 6 },
      { d: 0, s: 9, e: 12, t: 'Work', c: 1 },
      { d: 1, s: 7, e: 7.75, t: 'Get ready', sub: 'Shower, dress, bag', c: 3 },
      { d: 1, s: 7.75, e: 8, t: 'Buffer', c: 2 },
      { d: 1, s: 8, e: 8.5, t: 'Leave for school', c: 5, isNew: true },
      { d: 1, s: 9.5, e: 10, t: 'Travel', c: 6 },
      { d: 1, s: 10, e: 11, t: 'Interview', c: 1 },
      { d: 1, s: 13, e: 13.5, t: 'Travel', c: 6 },
      { d: 1, s: 13.5, e: 14.5, t: 'Doctor', c: 1 },
      { d: 2, s: 7.5, e: 8.25, t: 'Get ready', c: 3 },
      { d: 2, s: 8.25, e: 8.75, t: 'Travel', c: 6 },
      { d: 2, s: 9, e: 12, t: 'Work', c: 1 },
    ],
    chat: { ask: 'My interview is Tuesday at 10 and it\'s 30 minutes away. Add a travel block before it and an alarm when I need to leave.', done: 'Added Travel at 9:30 with an alarm, before Interview at 10 in Time Wizard.' },
  },
  problemTitle: 'The appointment isn\'t the hard part',
  problem: 'A calendar reminds you the meeting starts at 10. It doesn\'t say you need to be in the shower at 8:40 to make it. Without the steps before it, the start time arrives as a surprise.',
  fixes: [
    'Give getting ready and travel their own blocks before the appointment.',
    'Set the alarm for when to leave, not when it starts.',
    'Add a buffer block for the thing that always takes longer.',
    'Save your "get out of the door" steps once and reuse them every morning.',
  ],
  helpsTitle: 'Tools for getting out of the door',
  helps: [
    { icon: 'bell', title: 'Leave-now alarms', text: 'On iPhone (iOS 26 or later) and Android, reminders can ring as alarms, which are hard to sleep through or swipe past.' },
    { icon: 'layers', title: 'A reusable get-ready routine', text: 'Save the steps (shower, dress, bag, leave) as a subroutine with times, and drop the whole sequence onto any morning with one tap.' },
    { icon: 'week', title: 'Travel you can see', text: 'A travel block between two appointments shows when a day is too tight before you\'re in it.' },
    { icon: 'today', title: 'What\'s next, right now', text: 'Today shows the next block and the time it starts, so a glance tells you if you\'re still on track.' },
    { icon: 'widget', title: 'On the home screen', text: 'A widget shows today\'s schedule every time you unlock your phone.' },
    { icon: 'chat', title: 'Let Claude do the maths', text: 'Tell Claude when you need to arrive and how far it is. It can add the travel block and the alarm.' },
  ],
  prompts: [
    ['I need to be at the airport at 6 am Friday and it\'s 40 minutes away. Add a leave-by block with an alarm.', 'Adds the block and its reminder.'],
    ['What time do I have to leave tomorrow?', 'Reads your week and tells you.'],
    ['Add a 15-minute buffer before every meeting on Thursday.', 'Adds the buffer blocks.'],
    ['Move my dentist travel block 10 minutes earlier.', 'Updates the block on your week.'],
  ],
  faqs: [
    { q: 'Does Time Wizard know how long the trip takes?', a: 'No. It doesn\'t use your location or maps. You set the travel time yourself, or tell Claude and it adds the block.' },
    { q: 'How is this different from a calendar alert?', a: 'A calendar alert is about the event. In Time Wizard you can plan and alarm each step before it, like getting ready and leaving, which is usually where the time goes.' },
    { q: 'My problem is losing track of time during the day.', a: 'Then see <a href="/for/losing-track-of-time/">For days when the hours slip away</a>, which is about seeing the whole day as blocks.' },
    { q: 'How much does it cost?', a: 'It is free to use today. See <a href="/pricing/">Pricing</a>.' },
  ],
  ctaBand: { title: 'Plan the leaving, not just the arriving', text: 'Free to start, on the web, Android and iPhone.' },
})
