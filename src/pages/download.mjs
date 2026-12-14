import { downloadButton, faq } from '../layout.mjs'

export default {
  path: '/download/',
  priority: 0.9,
  title: 'Download Time Wizard for Android, iPhone and the web',
  description: 'Get Time Wizard on Android and iPhone, or use it in any web browser. One account syncs your planner across every device.',
  body: ({ config, url }) => {
    const d = config.downloads
    return `
<section class="band night"><div class="wrap">
  <h1 style="color:#fff">Get Time Wizard</h1>
  <p class="lede">One account, every device. Start on whichever is nearest, and your plan follows you.</p>
</div></section>
<section class="band"><div class="wrap">
  <div class="platforms">
    <div class="card"><span class="tag live">Available now</span><h3>Web app</h3><p>Works in any modern browser on a computer, tablet or phone. You can also add it to your home screen or dock so it opens like an app.</p><a class="btn solid" href="${config.webAppUrl}/signup">Open the web app</a></div>
    <div class="card" id="android"><span class="tag">Android</span><h3>Android app</h3><p>The full app with home-screen widgets and reminders that can ring as alarms.</p>${d.googlePlay ? downloadButton(d.googlePlay, 'Get it on Google Play', { style: 'solid' }) : downloadButton(d.android, 'Download for Android', { style: 'solid' })}</div>
    <div class="card" id="iphone"><span class="tag">iPhone and iPad</span><h3>iPhone app</h3><p>${d.appStore ? 'The full app with home-screen widgets and alarms.' : 'The iPhone app is in beta testing now, and its App Store release is coming. Until then, the web app works on iPhone too.'}</p>${downloadButton(d.appStore, 'Download on the App Store', { style: 'solid' })}</div>
  </div>
</div></section>
<section class="band alt"><div class="wrap"><h2>Questions</h2>${faq([
  { q: 'Do I need a separate account for each device?', a: 'No. Sign in with the same account everywhere. You can stay signed in on all of them at once.' },
  { q: 'Is the Android download safe to install?', a: 'Only install Time Wizard from the link on this page or from Google Play once it\'s listed. Your phone may ask you to allow installs from your browser the first time.' },
  { q: 'Can I use it without the internet?', a: 'Yes, with optional offline mode. It keeps an encrypted copy of your planner on the device and syncs when you\'re back online. Turn it on in Settings.' },
  { q: 'Does it cost anything?', a: 'It is free to use today. See <a href="/pricing/">Pricing</a>.' },
], url)}</div></section>
`
  },
}
