import { cards } from '../layout.mjs'

export default {
  path: '/privacy/',
  priority: 0.5,
  title: 'Privacy',
  description: 'How Time Wizard handles your data: no ads, no tracking, never sold. What Claude can read when you connect it, how offline mode encrypts your data, and how to delete your account.',
  body: ({ config }) => `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Privacy, in plain words</h1>
  <p class="lede">Time Wizard was built to hold your plans, not to profile you. This page is a summary. The <a href="${config.privacyPolicyUrl}">full privacy policy</a> is the one that counts.</p>
</div></section>
<section class="band"><div class="wrap">
  ${cards([
    { icon: 'shield', title: 'No ads, no tracking', text: 'Time Wizard shows no ads and uses no analytics or tracking tools. Your data is never sold or rented. This website doesn\'t use tracking either.' },
    { icon: 'people', title: 'Email is optional', text: 'You can sign up with just a password. Add an email in Settings if you want to be able to reset it.' },
    { icon: 'import', title: 'Calendar files stay on your device', text: 'When you import an .ics file, it is read on your device and only the events are saved. Time Wizard never connects to your Google, Outlook or Apple account.' },
    { icon: 'chat', title: 'Claude sees only what you allow', text: 'If you connect Claude, it can read and change your Time Wizard planner (events, tasks, routines, notes, shopping list and boards) when you ask it to. Revoke access anytime in Settings.' },
    { icon: 'lock', title: 'Offline copy is encrypted', text: 'Optional offline mode stores an encrypted copy (AES-256-GCM) on your device, locked with a passcode that never leaves it.' },
    { icon: 'shield', title: 'Delete everything', text: 'Delete your account in Settings. Everything is hidden at once and permanently deleted after 30 days, so you have time to change your mind.' },
  ])}
  <p style="margin-top:28px">Questions about privacy? Email <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.</p>
</div></section>
`,
}
