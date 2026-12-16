import { cards, visitCounts } from '../layout.mjs'

// Kept in step with the app's privacy policy (ProductivityTool src/pages/legal/PrivacyPolicyPage.tsx)
// and checked against the code on Dec 14, 2026: the Claude connector (supabase/functions/mcp) and
// offline mode (src/lib/offline in the web app, lib/offline in the phone app).
export default {
  path: '/privacy/',
  priority: 0.5,
  title: 'Privacy',
  description: 'How Time Wizard handles your data: no ads, no tracking, never sold. Exactly what Claude can read and change when you connect it, how offline mode encrypts your data, and how to delete your account.',
  body: ({ config }) => `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Privacy, in plain words</h1>
  <p class="lede">Time Wizard was built to hold your plans, not to profile you. This page explains the parts people ask about most. The <a href="${config.privacyPolicyUrl}">full privacy policy</a> is the one that counts.</p>
</div></section>
<section class="band"><div class="wrap">
  ${cards([
    { icon: 'shield', title: 'No ads, no tracking', text: visitCounts(config)
      ? 'The Time Wizard app shows no ads and uses no advertising or third-party tracking tools. It counts how it is used only in its own database, as totals. Your data is never sold or rented. This website counts visits without cookies (see below).'
      : 'Time Wizard shows no ads and uses no advertising or third-party tracking tools. The app counts how it is used only in its own database, as totals. Your data is never sold or rented. This website doesn\'t use tracking either.' },
    { icon: 'people', title: 'Email is optional', text: 'You can sign up with just a password. Add an email in Settings if you want to be able to reset it.' },
    { icon: 'import', title: 'Calendar files stay on your device', text: 'When you import an .ics file, it is read on your device and only the events are saved. Time Wizard never connects to your Google, Outlook or Apple account.' },
    { icon: 'chat', title: 'Claude is off until you connect it', text: 'Claude can only reach your planner after you create an access link in Settings, and you can cut it off there at any time. Details below.' },
    { icon: 'lock', title: 'Offline copy is encrypted', text: 'Optional offline mode keeps an encrypted copy (AES-256-GCM) on your device, so it stays unreadable without your key. Details below.' },
    { icon: 'shield', title: 'Delete everything', text: 'Delete your account in Settings. Everything is hidden at once and permanently deleted after 30 days, so you have time to change your mind.' },
  ])}
</div></section>

<section class="band" id="website"><div class="wrap article">
  <h2>This website</h2>
  <ul>
    ${visitCounts(config)
      ? '<li>It sets no cookies and runs no advertising scripts. It counts visits with Plausible, a privacy-friendly analytics service that sets no cookies, stores no internet addresses and doesn\'t follow you to other sites. We see totals only: pages viewed, the site or campaign that sent the visit, and how many visits lead to the app.</li>'
      : '<li>It sets no cookies and runs no analytics, advertising or tracking scripts, and it loads nothing from other companies.</li>'}
    <li>Some links we share carry campaign labels, such as <code>utm_source=youtube</code>. They name the post or ad, not you. If you arrive through one, the site passes the same labels to the web app or the app store when you click through, so we can count which posts bring people. The site saves nothing on your device to do this.</li>
    <li>The company that hosts the site keeps standard server logs, such as internet addresses and the pages requested, to run and protect it.</li>
  </ul>
</div></section>

<section class="band alt" id="claude"><div class="wrap article">
  <h2>Connecting Claude</h2>
  <p>Time Wizard works with Claude through a connector. It is off until you turn it on, and it only does something when you ask Claude for it in a chat.</p>
  <h3>Turning it on and off</h3>
  <ul>
    <li>In the web app, open <strong>Settings → Connect Claude → Create access token</strong>. You get a private connector link (and a command for Claude Code), shown once.</li>
    <li>We store only a scrambled fingerprint of the token (a SHA-256 hash), its first few characters so you can tell tokens apart, your device's time zone (so "3 pm" means your 3 pm) and when it was last used. We can't see or rebuild the token itself.</li>
    <li>Treat the connector link like a password: anyone who has it can reach your planner.</li>
    <li>Click <strong>Revoke</strong> next to a token in Settings and it stops working straight away. Deleting your account removes every token.</li>
  </ul>
  <h3>What Claude can read and change</h3>
  <ul>
    <li><strong>Calendar events and time blocks:</strong> read, add, edit and delete, including their reminders.</li>
    <li><strong>Tasks:</strong> read, add (one-off, scheduled or repeating) and mark done.</li>
    <li><strong>Daily routines:</strong> read only.</li>
    <li><strong>Notes:</strong> read, search, add, edit and delete.</li>
    <li><strong>Shopping list:</strong> read, add, edit and remove items.</li>
    <li><strong>Boards:</strong> read boards and cards, and add cards.</li>
  </ul>
  <p>Claude can't reach your contacts, settings, sign-in email or password, signed-in devices, feedback you've sent, or anyone else's account. Every request is limited to the account that created the token.</p>
  <h3>Where your data goes</h3>
  <p>When Claude reads something from Time Wizard to answer you, that information becomes part of your Claude conversation. From there it is handled by Anthropic under your Claude account's settings and <a href="https://www.anthropic.com/legal/privacy">Anthropic's privacy policy</a>, not ours. Time Wizard doesn't send your data to Anthropic on its own, and Time Wizard is not made, endorsed or sponsored by Anthropic.</p>
</div></section>

<section class="band" id="offline"><div class="wrap article">
  <h2>Offline mode</h2>
  <p>Offline mode is optional and off until you turn it on. It keeps a copy of your tasks, schedule, notes, boards, routines, shopping list and contacts on your device, so the app works without internet. Your changes sync when you're back online.</p>
  <h3>How the copy is protected</h3>
  <ul>
    <li>The copy is encrypted with AES-256-GCM, so the files on your device can't be read without the key.</li>
    <li><strong>On the web,</strong> the key is locked with an offline passcode that never leaves your device. If you tick "unlock automatically on this browser", the browser keeps the key in a form that web pages can't copy out. If you forget the passcode, the copy is deleted and downloaded again, and changes that hadn't synced are lost.</li>
    <li><strong>In the iPhone and Android apps,</strong> the key is kept in the phone's own secure store (the iOS Keychain or the Android Keystore), never next to the files, so the app opens without a passcode.</li>
  </ul>
  <h3>What syncing keeps on our side</h3>
  <p>So that a device coming back online knows what you deleted elsewhere, our database notes when an item was deleted: which kind of item, its ID, your account and the time, never what it said. These notes are removed after 180 days, or when your account is deleted.</p>
  <h3>Turning it off</h3>
  <p>Turning offline mode off in <strong>Settings → Offline mode</strong> deletes the copy from that device. Signing out locks the copy but leaves it on the device until you turn offline mode off.</p>
</div></section>

<section class="band alt"><div class="wrap article">
  <h2>Questions</h2>
  <p>Email <a href="mailto:${config.supportEmail}">${config.supportEmail}</a> about anything on this page, or to ask for a copy, a correction or the deletion of your data.</p>
</div></section>
`,
}
