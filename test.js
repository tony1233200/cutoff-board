// Minimal logic tests for Cut-off Board (run: node test.js)
// Mirrors the pure functions used in index.html.
function left(ms) {
  const a = Math.abs(ms), m = Math.floor(a / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  const s = d ? d + 'd ' + (h % 24) + 'h' : h ? h + 'h ' + (m % 60) + 'm' : m + 'm';
  return ms < 0 ? s + ' overdue' : s + ' left';
}
function sortItems(items) {
  return items.slice().sort((a, b) => (a.done - b.done) || (a.cutoff - b.cutoff));
}
let pass = 0, fail = 0;
function eq(name, got, want) {
  if (got === want) { pass++; } else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
}
eq('minutes', left(30 * 60000), '30m left');
eq('hours', left(5 * 3600000 + 10 * 60000), '5h 10m left');
eq('days', left(2 * 86400000 + 3 * 3600000), '2d 3h left');
eq('overdue', left(-90 * 60000), '1h 30m overdue');
const sorted = sortItems([
  { ref: 'c', cutoff: 300, done: false },
  { ref: 'a', cutoff: 100, done: true },
  { ref: 'b', cutoff: 200, done: false },
]);
eq('sort order', sorted.map(i => i.ref).join(','), 'b,c,a');
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
