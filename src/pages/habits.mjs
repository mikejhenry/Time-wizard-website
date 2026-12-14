import { audiencePage } from '../audience.mjs'

// Audience: people trying to swap bad habits for better ones (Mike, Dec 14). Everyday habits only
// (doom-scrolling, late nights, skipped workouts, snacking at the desk). No medical or
// addiction-treatment claims. Honest limit: no streak counter; the Week summary shows done,
// moved and skipped.
export default audiencePage({
  path: '/for/better-habits/',
  priority: 0.7,
  title: 'Build better habits with daily routines, reminders and time blocks',
  description: 'Trying to scroll less, sleep earlier or move more? Give the new habit a set time, a reminder and a place on your day. Time Wizard\'s daily routines show up on their own. Free to start.',
  h1: 'Make the better habit the planned one',
  lede: 'Bad habits fill empty time: the scroll after work, the late night, the skipped walk. Time Wizard gives the habit you want a time and a reminder, and puts it on your day every day without retyping it.',
  cta: 'Start free',
  week: {
    label: 'Example week of new routines',
    today: 2,
    from: 6, to: 23,
    blocks: [
      { d: 0, s: 6.5, e: 7, t: 'Walk', c: 3 },
      { d: 0, s: 18, e: 18.5, t: 'Cook dinner', c: 6 },
      { d: 0, s: 21.5, e: 22, t: 'Phone away', c: 4 },
      { d: 1, s: 6.5, e: 7, t: 'Walk', c: 3 },
      { d: 1, s: 12.5, e: 13, t: 'Lunch away from desk', c: 6 },
      { d: 1, s: 21.5, e: 22, t: 'Phone away', c: 4 },
      { d: 2, s: 6.5, e: 7, t: 'Walk', c: 3 },
      { d: 2, s: 19, e: 20, t: 'Read', c: 5, isNew: true },
      { d: 2, s: 21.5, e: 22, t: 'Phone away', c: 4 },
      { d: 3, s: 6.5, e: 7, t: 'Walk', c: 3 },
      { d: 3, s: 21.5, e: 22, t: 'Phone away', c: 4 },
      { d: 4, s: 6.5, e: 7, t: 'Walk', c: 3 },
      { d: 4, s: 21.5, e: 22, t: 'Phone away', c: 4 },
      { d: 5, s: 9, e: 10, t: 'Long walk', c: 3 },
      { d: 6, s: 18, e: 19, t: 'Plan the week', c: 2 },
    ],
  },
  problemTitle: 'Willpower is a bad alarm clock',
  problem: 'Deciding in the moment is where habits win. If 10 pm has no plan, the phone fills it. A new habit sticks more easily when it already has a time, a reminder and a spot in the day you can see.',
  fixes: [
    'Give the new habit a time, not just a wish.',
    'Get a reminder when it\'s time, and an alarm on phones if you want one.',
    'Make it a daily routine, so it shows up on Today every day.',
    'Look back at the week to see what you did, moved or skipped.',
  ],
  helpsTitle: 'Small tools for everyday habits',
  helps: [
    { icon: 'repeat', title: 'Daily routines', text: 'Add "walk", "lights out by 11" or "lunch away from the desk" once, and it appears on Today every day.' },
    { icon: 'bell', title: 'A nudge at the right time', text: 'Reminders arrive when it\'s time. On iPhone (iOS 26 or later) and Android, they can ring as alarms.' },
    { icon: 'layers', title: 'Chains of habits', text: 'Save a sequence like an evening wind-down (phone on charge, tidy, read) as a subroutine and add it to any day with one tap.' },
    { icon: 'week', title: 'See the week', text: 'The Week view shows the habit blocks next to everything else, and its summary counts what you did, moved and skipped.' },
    { icon: 'widget', title: 'A reminder you\'ll see', text: 'Put today\'s routine on your home screen with a widget, right where you\'d open the app you\'re trying to use less.' },
    { icon: 'chat', title: 'Plan it with Claude', text: 'Ask Claude to put a habit on your week, like a walk every weekday at 6:30 with a reminder.' },
  ],
  prompts: [
    ['Add a 30-minute walk every weekday at 6:30 am this week with a reminder.', 'Adds the blocks and reminders.'],
    ['Put "phone away" at 9:30 pm every night this week.', 'Adds the blocks to your week.'],
    ['Which of my daily routines do I have?', 'Reads your routines and tells you.'],
    ['Add a note called Why I\'m doing this with my reasons.', 'Creates the note in Notes.'],
  ],
  faqs: [
    { q: 'Is this a program for addiction or a health condition?', a: 'No. Time Wizard is a planner for everyday habits like screen time, sleep times and exercise. It doesn\'t treat any condition. If a habit is affecting your health or safety, please talk to a doctor or another qualified professional.' },
    { q: 'Does it track streaks?', a: 'Not as a streak counter. Daily routines are ticked off on Today, and the Week view\'s summary shows how many blocks you did, moved or skipped.' },
    { q: 'Can Claude set up routines for me?', a: 'Claude can add tasks and time blocks, including repeating tasks, and read your daily routines. You set up the daily routines themselves in the app.' },
    { q: 'How much does it cost?', a: 'It is free to use today. See <a href="/pricing/">Pricing</a>.' },
  ],
  ctaBand: { title: 'Give the better habit a time', text: 'Free to start, on the web, Android and iPhone.' },
})
