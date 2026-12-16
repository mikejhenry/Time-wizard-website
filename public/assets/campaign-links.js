// Campaign links: carries a visit's campaign labels (utm_source and friends) from the
// page someone lands on to the place they sign up or install, so the web app, Google
// Play Console and App Store Connect can count which post, ad or creator brought them.
//
// It sets no cookies, saves nothing on the device and sends nothing anywhere by itself.
// It only rewrites links on the page it runs on:
//   - links to other pages of this site keep the labels, so they survive a click to /download/
//   - links to the web app (data-app-hosts) get the same utm_* labels
//   - Google Play links get them inside Play's "referrer" parameter
//   - App Store links get "ct" (campaign) and, when set, "pt" (your provider token)
//
// If cookieless visit counts are turned on (data-goals="on"), a click on a sign-up or
// store link is also counted as a "Get app" goal with where it led. Off by default.
(function () {
  var me = document.currentScript;
  var cfg = (me && me.dataset) || {};
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var SAFE = /^[A-Za-z0-9._~-]{1,100}$/;

  var here = new URLSearchParams(window.location.search);
  var tags = [];
  KEYS.forEach(function (k) {
    var v = here.get(k);
    if (v && SAFE.test(v)) tags.push([k, v.toLowerCase()]);
  });

  var appHosts = (cfg.appHosts || '').split(/\s+/).filter(Boolean);
  var goalsOn = cfg.goals === 'on';
  if (goalsOn && typeof window.plausible !== 'function') {
    // Queue goal calls until the counting script has loaded.
    window.plausible = function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
  }

  function kind(u) {
    if (u.protocol !== 'https:' && u.protocol !== 'http:' && u.protocol !== 'file:') return null;
    if (u.hostname === 'play.google.com') return 'google-play';
    if (u.hostname === 'apps.apple.com') return 'app-store';
    if (appHosts.indexOf(u.hostname) !== -1) return 'web-app';
    if (u.hostname === 'github.com' && /\/releases/.test(u.pathname)) return 'android-download';
    if (u.origin === window.location.origin || u.protocol === 'file:') return 'internal';
    return null;
  }

  function addTags(u) {
    tags.forEach(function (t) { if (!u.searchParams.has(t[0])) u.searchParams.set(t[0], t[1]); });
  }

  function value(name) {
    for (var i = 0; i < tags.length; i++) if (tags[i][0] === name) return tags[i][1];
    return '';
  }

  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var raw = a.getAttribute('href');
    if (!raw || raw.charAt(0) === '#' || /^mailto:/i.test(raw)) continue;
    var u;
    try { u = new URL(a.href); } catch (e) { continue; }
    var k = kind(u);
    if (!k) continue;
    if (k !== 'internal') a.setAttribute('data-goal', k);
    if (!tags.length) continue;

    if (k === 'internal' || k === 'web-app' || k === 'android-download') {
      addTags(u);
    } else if (k === 'google-play' && !u.searchParams.has('referrer')) {
      u.searchParams.set('referrer', tags.map(function (t) { return t[0] + '=' + t[1]; }).join('&'));
    } else if (k === 'app-store') {
      var ct = (value('utm_campaign') || value('utm_source')).slice(0, 40);
      if (ct && !u.searchParams.has('ct')) u.searchParams.set('ct', ct);
      if (cfg.pt && !u.searchParams.has('pt')) u.searchParams.set('pt', cfg.pt);
    }
    a.href = u.toString();
  }

  if (goalsOn) {
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[data-goal]') : null;
      if (!a) return;
      window.plausible('Get app', { props: { where: a.getAttribute('data-goal'), page: window.location.pathname } });
    });
  }
})();
