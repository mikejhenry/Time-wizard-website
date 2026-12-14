import { audiencePage } from '../audience.mjs'

// Audience: people who feel disorganized (Mike, Dec 14). Angle: everything scattered across sticky
// notes, screenshots, texts to yourself and three apps; Time Wizard puts schedule, tasks, notes,
// lists, boards and contacts in one place with one search box.
export default audiencePage({
  path: '/for/getting-organized/',
  priority: 0.7,
  title: 'Get organized: your schedule, tasks, notes and lists in one app',
  description: 'Sticky notes, screenshots, texts to yourself, three different apps? Put your week, tasks, notes, shopping list and projects in one place, with one search box for all of it. Free to start.',
  h1: 'One place for everything you\'re trying to remember',
  lede: 'The dentist date is in a text, the shopping list is on the fridge, the project ideas are in a screenshot. Time Wizard keeps the week, your tasks, notes, lists and projects together, and one search finds any of them.',
  cta: 'Start free',
  week: {
    label: 'Example week, all in one place',
    today: 2,
    from: 8, to: 20,
    blocks: [
      { d: 0, s: 9, e: 17, t: 'Work', c: 1 },
      { d: 0, s: 18, e: 19, t: 'Groceries', c: 2 },
      { d: 1, s: 9, e: 17, t: 'Work', c: 1 },
      { d: 1, s: 18, e: 18.5, t: 'Pay rent', c: 5 },
      { d: 2, s: 9, e: 17, t: 'Work', c: 1 },
      { d: 2, s: 17.5, e: 18.5, t: 'Sort the desk', c: 3, isNew: true },
      { d: 3, s: 9, e: 17, t: 'Work', c: 1 },
      { d: 3, s: 19, e: 20, t: 'Call Mum', c: 6 },
      { d: 4, s: 9, e: 17, t: 'Work', c: 1 },
      { d: 5, s: 10, e: 12, t: 'Clear the inbox', c: 3 },
      { d: 5, s: 14, e: 15, t: 'Dentist', c: 5 },
      { d: 6, s: 11, e: 12, t: 'Plan next week', c: 4 },
    ],
  },
  problemTitle: 'Disorganized usually means scattered',
  problem: 'It\'s rarely that you don\'t know what to do. It\'s that the pieces are in ten places, so checking all of them takes longer than doing the thing. One place, checked once, beats a perfect system you never open.',
  fixes: [
    'Schedule, tasks, notes, shopping list, projects and contacts in one app.',
    'One search box finds a note, a task or a contact.',
    'A weekly "plan next week" block to sweep up loose ends.',
    'The same data on your phone and laptop, synced.',
  ],
  helpsTitle: 'Everything has a home',
  helps: [
    { icon: 'week', title: 'The week', text: 'Appointments, work and errands as blocks of time, so you can see what\'s happening when.' },
    { icon: 'note', title: 'Notes', text: 'Ideas, addresses, gift lists and meeting notes, kept next to the schedule instead of in screenshots.' },
    { icon: 'cart', title: 'Shopping list', text: 'Add items the moment you notice you\'re out, and check them off in the store.' },
    { icon: 'board', title: 'Boards', text: 'Kanban boards for bigger things like a move, a trip or a side project, one card per step.' },
    { icon: 'people', title: 'Contacts', text: 'The plumber, the vet, the landlord: names and numbers you type in, kept with everything else.' },
    { icon: 'search', title: 'One search', text: 'Search notes, tasks, the shopping list, subroutines and contacts together, with every match highlighted.' },
  ],
  prompts: [
    ['Add a note called Gift ideas with these five things.', 'Creates the note in Notes.'],
    ['Put "renew passport" on my list for Saturday morning.', 'Adds the task.'],
    ['What notes do I have about the move?', 'Searches your notes and tells you.'],
    ['Add "book movers" to my Moving board.', 'Adds a card to that board.'],
  ],
  faqs: [
    { q: 'Can I bring in what I already have?', a: 'You can import an .ics calendar file to copy events in once. Notes and lists are added by typing, or by asking Claude to add them if you\'ve connected it.' },
    { q: 'Isn\'t one more app the problem?', a: 'Only if it\'s one more. Time Wizard is meant to replace the calendar, to-do list, notes and shopping list apps you\'re switching between.' },
    { q: 'Does it read my phone\'s contacts?', a: 'No. The Contacts page holds only the people you type in yourself.' },
    { q: 'How much does it cost?', a: 'It is free to use today. See <a href="/pricing/">Pricing</a>.' },
  ],
})
