// Everything that is still a placeholder lives here, so it can be changed in one place.
// After editing, run `node scripts/build.mjs` to rebuild the pages in public/.

export default {
  // PLACEHOLDER: the site's own domain. `.example` is reserved and never resolves.
  // Replace with the real domain (no trailing slash) once it is chosen.
  siteUrl: 'https://www.timewizard.example',

  appName: 'Time Wizard',

  // The live web app. Sign-up and sign-in happen there.
  webAppUrl: 'https://productive-tool.netlify.app',

  // The full privacy policy and support pages inside the web app (the mobile apps link to these too).
  privacyPolicyUrl: 'https://productive-tool.netlify.app/privacy',
  supportEmail: 'timewizardsupport@gmail.com',

  // PLACEHOLDER: download links. Leave as null until the public installers repository
  // (or a store listing) exists. While null, the site shows a clearly marked
  // "link coming soon" button instead of a link.
  // Never point these at a private repository's release or a test (sideload) build.
  downloads: {
    android: null,     // e.g. the public installers release page, later the Google Play listing
    googlePlay: null,  // Google Play listing, once live
    appStore: null,    // App Store listing, once live
  },

  // PLACEHOLDER: the Chores app's site, for the cross-promotion line on the parents page.
  choresUrl: null,
}
