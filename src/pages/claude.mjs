import { weekMock, cards, steps, faq, faqSchema, ticks, ctaBand } from '../layout.mjs'

const faqs = [
  { q: 'Which Claude apps does it work with?', a: 'Time Wizard connects to Claude as a custom connector, so it works wherever you can add one: Claude on the web, the Claude apps and Claude Code.' },
  { q: 'What exactly can Claude read?', a: 'Your calendar events, tasks, routines, notes, shopping list, boards and board cards in Time Wizard. Not your contacts, settings or sign-in details, and nothing outside Time Wizard. The <a href="/privacy/#claude">privacy page</a> has the full list.' },
  { q: 'Where does my data go when Claude reads it?', a: 'Into your Claude conversation, where Anthropic handles it under your Claude account\'s settings and Anthropic\'s privacy policy. Time Wizard doesn\'t send your data to Anthropic on its own.' },
  { q: 'What can Claude change?', a: 'It can add events with reminders, tasks, notes, shopping items and board cards; move, edit or delete events and notes; edit or remove shopping items; and mark tasks done. It acts in Time Wizard when you ask it to in a conversation.' },
  { q: 'How do I disconnect it?', a: 'Open Settings, then Connect Claude, and revoke the access token. Claude loses access straight away. Deleting your account removes its tokens too.' },
  { q: 'Is my token safe?', a: 'Time Wizard stores only a scrambled (hashed) copy of your token, and a token can only reach the data of the account that made it. Treat the connector link like a password and don\'t share it.' },
  { q: 'Do I need Claude to use Time Wizard?', a: 'No. Every feature works without it. The connection is optional.' },
]

export default {
  path: '/claude/',
  priority: 0.9,
  title: 'Plan your week with Claude: a time-blocking planner that works with Claude',
  ogTitle: 'Plan your week with Claude, in a real planner',
  description: 'Connect Claude to Time Wizard and ask it to add events with reminders, tasks, notes and shopping items. It lands in your planner on every device. Free to start.',
  schema: () => [faqSchema(faqs)],
  body: ctx => {
    const { config, url } = ctx
    return `
<section class="band night hero"><div class="wrap">
  <div>
    <h1>Ask Claude to plan your week. It lands in your planner.</h1>
    <p class="lede">You already plan with Claude. Now the plan doesn't stay in the chat. Connect Claude to Time Wizard and it can read your week and add events, tasks, notes and shopping items, which show up on your phone and computer.</p>
    <div class="ctas"><a class="btn primary" href="${config.webAppUrl}/signup">Start free, then connect Claude</a></div>
    <p class="fine">Free to start. Connecting Claude is optional, and you can revoke it anytime.</p>
  </div>
  ${weekMock({
    label: 'Example week built with Claude',
    today: 0,
    blocks: [
      { d: 0, s: 9, e: 11, t: 'Deep work', sub: 'Launch plan', c: 4, isNew: true },
      { d: 0, s: 14, e: 15, t: 'Design review', c: 1 },
      { d: 1, s: 9, e: 11, t: 'Deep work', c: 4, isNew: true },
      { d: 1, s: 12.5, e: 13.5, t: 'Gym', c: 3, isNew: true },
      { d: 2, s: 9, e: 11, t: 'Deep work', c: 4, isNew: true },
      { d: 2, s: 15, e: 16, t: 'Dentist', c: 5 },
      { d: 3, s: 9, e: 11, t: 'Deep work', c: 4, isNew: true },
      { d: 3, s: 12.5, e: 13.5, t: 'Gym', c: 3, isNew: true },
      { d: 4, s: 10, e: 11, t: 'Weekly review', c: 6, isNew: true },
    ],
    chat: { ask: 'Block 9 to 11 Monday to Thursday for deep work on the launch plan, gym Tuesday and Thursday at lunch, and a weekly review Friday at 10.', done: 'Added 7 blocks to your week in Time Wizard.' },
  })}
</div></section>

<section class="band"><div class="wrap split">
  <div>
    <h2>A plan in a chat is easy to lose</h2>
    <p class="lede">Claude is great at turning a messy week into a plan. But then you copy it into a calendar by hand, or it scrolls away. With Time Wizard connected, Claude writes the plan straight into your planner.</p>
  </div>
  <div>${ticks([
    'Describe your week in plain words and let Claude create the blocks.',
    'Ask what Thursday looks like, and Claude reads your real schedule.',
    'Add to-dos, notes and shopping items mid-conversation.',
    'Open the app later and everything is there, with reminders set.',
  ])}</div>
</div></section>

<section class="band night"><div class="wrap">
  <h2 style="color:#fff">Things to ask</h2>
  <p class="lede">Examples of requests Claude can carry out once Time Wizard is connected.</p>
  <div class="prompts">
    ${[
      ['Schedule a dentist appointment Tuesday at 3:30 with a reminder an hour before.', 'Adds the event and its reminder.'],
      ['Add milk, eggs and coffee to my shopping list.', 'Adds three items to Shopping.'],
      ['What do I have on Thursday afternoon?', 'Reads your Week and tells you.'],
      ['Add a note called Trip ideas with the places we talked about.', 'Creates the note in Notes.'],
      ['Mark "send the invoice" as done.', 'Ticks off the task.'],
      ['Move my Friday review to 3 pm.', 'Updates the event on your week.'],
      ['Put "Book venue" on my Wedding board.', 'Adds a card to that board.'],
    ].map(([q, s]) => `<div class="prompt"><q>${q}</q><span>${s}</span></div>`).join('')}
  </div>
</div></section>

<section class="band alt"><div class="wrap">
  <h2>Connect it in about a minute</h2>
  ${steps([
    { title: 'Make a free account', text: `Sign up for <a href="${config.webAppUrl}/signup">Time Wizard on the web</a>. An email address is optional.` },
    { title: 'Create an access token', text: 'In Time Wizard on the web, open Settings, then Connect Claude, and create a token. You get a connector link to copy.' },
    { title: 'Add it to Claude', text: 'Paste the link into Claude as a custom connector. Then just ask Claude to plan with you.' },
  ])}
</div></section>

<section class="band"><div class="wrap">
  <h2>You stay in control</h2>
  ${cards([
    { icon: 'lock', title: 'Only your planner', text: 'A token reaches only the account that created it, and only Time Wizard data.' },
    { icon: 'shield', title: 'Revoke anytime', text: 'Revoke a token in Settings and access stops at once. Deleting your account removes its tokens.' },
    { icon: 'chat', title: 'Acts when you ask', text: 'Claude reads or adds things in Time Wizard when you ask it to in a conversation.' },
  ])}
</div></section>

<section class="band alt"><div class="wrap"><h2>Questions</h2>${faq(faqs, url)}</div></section>

${ctaBand(ctx, { title: 'Let Claude plan next week with you', text: 'Start free on the web, connect Claude from Settings, and ask for your first week of blocks.' })}
`
  },
}
