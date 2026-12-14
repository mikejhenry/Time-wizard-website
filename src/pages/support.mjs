import { faq, faqSchema } from '../layout.mjs'

const faqs = [
  { q: 'How do I get started?', a: 'Sign up on the web app (an email address is optional), then take the short guided tour. It shows you each tool on screen. You can replay it from Settings.' },
  { q: 'My changes aren\'t showing on my other device.', a: 'Both devices need to be online and signed in to the same account. Reopen the app or refresh the page. If something still doesn\'t appear after a minute, sign out and back in.' },
  { q: 'How do I import events from Google Calendar, Outlook or Apple Calendar?', a: 'Export your calendar as an .ics file from the app you use now, then choose Import calendar on the Week page or in Settings and pick the file. It\'s a one-time copy, so import a fresh file when you need to.' },
  { q: 'My reminders or alarms aren\'t going off.', a: 'Check that notifications are allowed for Time Wizard in your phone or browser settings, and that the event has a reminder time. On iPhone, alarms need iOS 26 or later and the alarm permission. On Android, allow exact alarms and turn off battery optimization for the app. In a browser, notifications only arrive while the browser is running.' },
  { q: 'How do I connect Claude?', a: 'On the web app, open Settings, then Connect Claude, create an access token and copy the connector link into Claude as a custom connector. <a href="/claude/">Full steps</a>.' },
  { q: 'How does offline mode work?', a: 'Turn it on in Settings, then Offline mode, and choose an offline passcode. Your planner is kept encrypted on the device and syncs when you\'re online; edits from two devices are merged by when each was made. If you forget the passcode, delete the offline copy and download it again.' },
  { q: 'I forgot my password.', a: 'Choose Forgot password on the sign-in screen. Resetting needs the email address on your account, so add one in Settings if you haven\'t. If you never added one, email us and we\'ll try to help.' },
  { q: 'How do I delete my account?', a: 'Open Settings, choose Delete account and type DELETE to confirm. Your data is hidden at once and permanently deleted after 30 days. Sign back in within those 30 days and choose Restore my account to undo it.' },
]

export default {
  path: '/support/',
  priority: 0.6,
  title: 'Support and FAQ',
  description: 'Help with Time Wizard: getting started, syncing, calendar import, reminders and alarms, connecting Claude, offline mode, passwords and deleting your account.',
  schema: () => [faqSchema(faqs)],
  body: ({ config, url }) => `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Support</h1>
  <p class="lede">Found a bug, stuck on something, or have an idea? Email <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>. Replies usually come within a few days. It helps to include your device, the app version (shown in Settings) and what you were doing.</p>
</div></section>
<section class="band"><div class="wrap"><h2>Common questions</h2>${faq(faqs, url)}</div></section>
`,
}
