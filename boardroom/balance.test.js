// Plays every possible meeting (without speeches) and checks the game stays a game.
// Run: node boardroom/balance.test.js
const assert = require('assert');
const data = require('./scenarios.js');
const R = require('./rules.js');
global.window = { BoardroomData: data, BoardroomRules: R, Doodles: { Stage: class {} } };
require('./story.js'); // the first Lalaji meeting
require('./lalaji.js'); // the rest of the season
const { SCENARIOS } = data;

const subsets = (a) => a.reduce((acc, x) => acc.concat(acc.map((s) => [...s, x])), [[]]);

for (const sc of SCENARIOS) {
  const rate = {}; let n = 0, five = 0;
  sc.options.forEach((o) => { rate[o.id] = 0; });
  for (const asks of subsets(R.PEOPLE)) for (const shows of subsets(sc.evidence.map((e) => e.id))) {
    if (asks.length * R.COST.ask + shows.length * R.COST.show > R.MINUTES) continue;
    const m = R.newMeeting(sc); asks.forEach((p) => R.ask(m, p)); shows.forEach((e) => R.show(m, e));
    n++;
    sc.options.forEach((o) => { const v = R.vote(m, o.id); if (v.passed) rate[o.id]++; if (o.id === sc.best && v.yes === 5) five++; });
  }
  const cold = R.newMeeting(sc);
  assert(!R.vote(cold, sc.best).passed, `${sc.id}: the best answer must not pass with no homework`);
  assert(R.vote(cold, sc.popular).passed, `${sc.id}: the easy answer must pass with no homework`);
  const pct = (k) => Math.round((rate[k] / n) * 100);
  assert(pct(sc.best) > 35 && pct(sc.best) < 90, `${sc.id}: best passes ${pct(sc.best)}%`);
  assert(five > 0 && five / n < 0.4, `${sc.id}: five yes ${five}/${n}`);
  assert(sc.options.every((o) => o.id === sc.best || o.quality < sc.options.find((x) => x.id === sc.best).quality));
  console.log(sc.id.padEnd(8), `${n} meetings`, sc.options.map((o) => `${o.id} ${pct(o.id)}%`).join('  '), ` all five: ${Math.round(five / n * 100)}%`);
}
console.log('Balance holds.');
