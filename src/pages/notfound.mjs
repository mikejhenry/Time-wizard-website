export default {
  path: '/404',
  noindex: true,
  title: 'Page not found',
  description: 'This page doesn\'t exist.',
  body: ({ url }) => `<section class="band"><div class="wrap center" style="min-height:40vh"><h1>This page wandered off</h1><p class="lede">The link may be old or mistyped.</p><div class="ctas" style="justify-content:center"><a class="btn solid" href="${url('/')}">Go to the home page</a></div></div></section>`,
}
