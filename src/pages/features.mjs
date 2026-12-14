import { cards, ctaBand } from '../layout.mjs'

const groups = [
  ['Plan your week', 'Time blocking at the centre.', [
    { icon: 'week', title: 'Week timetable', text: 'A weekly grid of colour-coded time blocks. Tap any empty hour to add a block there, then drag it where it belongs.' },
    { icon: 'layers', title: 'Select several at once', text: 'Pick several blocks to copy them to another week, change all their times together, or delete them in one go.' },
    { icon: 'import', title: 'Calendar import', text: 'Import events from Google Calendar, Outlook or Apple Calendar with an .ics file. The file is read on your device and never uploaded.' },
    { icon: 'bell', title: 'Reminders and alarms', text: 'Reminders before each block, in your browser or on your phone. On iPhone with iOS 26 or later, and on Android, reminders can ring as alarms.' },
  ]],
  ['Run your day', 'What to do now, and what repeats.', [
    { icon: 'today', title: 'Today', text: 'Your scheduled blocks, today\'s tasks and your daily routines on one screen. Tick a task off anywhere and it\'s done everywhere.' },
    { icon: 'repeat', title: 'Daily routines', text: 'Recurring tasks that appear on Today every day, without retyping them.' },
    { icon: 'layers', title: 'Subroutines', text: 'Build a reusable sequence once, like a workout plan or morning prep, and schedule it onto any day with a single tap.' },
    { icon: 'widget', title: 'Home-screen widgets', text: 'Widgets on Android and iPhone for your schedule, tasks, daily routine, shopping list and notes.' },
  ]],
  ['Keep everything else close', 'The lists and notes that go with the plan.', [
    { icon: 'note', title: 'Notes', text: 'A free-form scratchpad for ideas, plans and meeting notes, synced live between your devices.' },
    { icon: 'cart', title: 'Shopping list', text: 'Add items in a few taps and check them off in the store.' },
    { icon: 'board', title: 'Kanban boards', text: 'Columns, cards and due dates for bigger projects. Drag and drop, or tap to move a card on a phone.' },
    { icon: 'people', title: 'Contacts', text: 'Names, phone numbers, emails and addresses for the people you plan around.' },
    { icon: 'search', title: 'Search everything', text: 'One search box for notes, tasks, the shopping list, subroutines and contacts, with every match highlighted.' },
  ]],
  ['Works with Claude', 'Optional, and yours to switch off.', [
    { icon: 'chat', title: 'Claude connector', text: 'Connect Claude from Settings and ask it to add events with reminders, tasks, notes, shopping items and board cards, or to tell you what\'s on your week.' },
    { icon: 'shield', title: 'Revoke anytime', text: 'Access uses a token you create and can revoke in Settings. Only a hashed copy is stored.' },
  ]],
  ['Every device, your data', 'One account, synced, and private.', [
    { icon: 'devices', title: 'Web, Android and iPhone', text: 'Use it in any browser or in the app. Stay signed in on all your devices at once, see each one in Settings and sign any of them out remotely.' },
    { icon: 'lock', title: 'Encrypted offline mode', text: 'Optional. Keeps an encrypted copy of your planner on the device, locked with a passcode that never leaves it, and syncs when you\'re back online.' },
    { icon: 'globe', title: '8 languages', text: 'English, Spanish, French, German, Portuguese (Brazil), Chinese (Simplified), Japanese and Hindi. Your choice syncs to every device.' },
    { icon: 'shield', title: 'Delete anytime', text: 'Delete your account and all of its data from Settings. You get 30 days to change your mind before it\'s gone for good.' },
  ]],
]

export default {
  path: '/features/',
  priority: 0.9,
  title: 'Features: time blocking, routines, notes, boards and Claude',
  description: 'Every Time Wizard feature: weekly time blocks, Today view, daily routines, notes, shopping list, kanban boards, reminders, widgets, offline mode and the Claude connector.',
  body: ctx => `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Everything in Time Wizard</h1>
  <p class="lede">A time-blocking planner with the tools that usually live in separate apps. Also included: light and dark themes, colour themes and a guided tour that shows you each tool.</p>
</div></section>
${groups.map(([h, sub, items], i) => `<section class="band${i % 2 ? ' alt' : ''}"><div class="wrap"><h2>${h}</h2><p class="lede">${sub}</p>${cards(items)}</div></section>`).join('')}
${ctaBand(ctx)}
`,
}
