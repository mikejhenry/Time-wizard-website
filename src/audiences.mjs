// Every audience page, in the order the home page and /for/ show them.
// Each entry: [path, name, one-line promise, link text].
export const AUDIENCES = [
  ['/claude/', 'People who plan with Claude', 'Ask Claude to build your week, and see it in your planner.', 'Plan with Claude'],
  ['/for/adhd/', 'Adults with ADHD at work', 'Turn a brain dump into time blocks, with alarms before each one.', 'For ADHD brains'],
  ['/for/professionals/', 'Busy professionals', 'Protect focus time and admin between the meetings.', 'For professionals'],
  ['/for/students/', 'Students', 'Classes, study blocks and deadlines on one week.', 'For students'],
  ['/for/freelancers/', 'Freelancers', 'Client work, admin and your own projects, without overbooking.', 'For freelancers'],
  ['/for/parents/', 'Busy parents', 'School runs, routines and the shopping list in one place.', 'For parents'],
  ['/for/shift-workers/', 'Shift workers', 'Plan errands and rest around a rota that changes every week.', 'For shift workers'],
  ['/for/losing-track-of-time/', 'People who lose track of time', 'See the day as blocks, with reminders before each one.', 'See how it helps'],
  ['/for/always-running-late/', 'People who are often late', 'Plan the getting ready and the trip, with a leave-now alarm.', 'Be on time'],
  ['/for/getting-organized/', 'People who feel scattered', 'Schedule, tasks, notes and lists in one place, with one search.', 'Get organized'],
  ['/for/prioritizing/', 'Overthinkers and overloaded lists', 'Empty your head, then give the few that matter a time.', 'Decide what\'s next'],
  ['/for/better-habits/', 'People building better habits', 'Give the new habit a time, a reminder and a daily routine.', 'Build better habits'],
]

export const audienceGrid = url => `<div class="audiences" style="margin-top:24px">
    ${AUDIENCES.map(([p, n, s, l]) => `<a href="${url(p)}"><strong>${n}</strong><span>${s}</span><em>${l}</em></a>`).join('\n    ')}
  </div>`
