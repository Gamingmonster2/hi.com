// Queue math tests. Run: node scripts/test-queue-core.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { countAhead, waitingCount, nextActive, isActive } = require('../public/queue-core.js');

let failures = 0;
function eq(name, actual, expected) {
  const ok = actual === expected;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: got ' + actual + ', expected ' + expected);
  if (!ok) failures++;
}

// The reported case: current 5, my new number 11, then cancel 11 and take 12.
eq('ahead of 11 from 5', countAhead(5, 11, []), 5);
eq('ahead of 12 from 5 after cancelling 11', countAhead(5, 12, [11]), 5);
eq('ahead is not doubled by cancel+retake', countAhead(5, 13, [11, 12]), 5);
eq('ahead skips two cancelled', countAhead(5, 12, [6, 7]), 4);
eq('ahead when everyone between is cancelled', countAhead(5, 12, [6, 7, 8, 9, 10, 11]), 0);
eq('ahead for first ticket', countAhead(0, 1, []), 0);
eq('ahead of my own current number', countAhead(5, 5, []), 0);
eq('ahead after my number passed', countAhead(6, 5, []), 0);
eq('ahead with string inputs', countAhead('5', '12', ['11']), 5);

eq('waiting 12 after 5 with 11 cancelled', waitingCount(12, 5, [11]), 6);
eq('waiting 12 after 5 with 6 and 11 cancelled', waitingCount(12, 5, [6, 11]), 5);
eq('waiting empty queue', waitingCount(0, 0, []), 0);

eq('next skips cancelled', nextActive(5, 12, [6, 11]), 7);
eq('next when all remaining cancelled', nextActive(10, 12, [11, 12]), 0);
eq('next from zero', nextActive(0, 3, [1, 2]), 3);

eq('active ticket', isActive(5, [4]), true);
eq('cancelled ticket', isActive(5, [5]), false);

console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL CHECKS PASSED');
process.exitCode = failures ? 1 : 0;
