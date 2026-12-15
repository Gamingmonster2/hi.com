/* hi.com.ly queue math.
 * Pure functions shared by the page and the tests. A cancelled number keeps
 * its value but is NOT a person: every count must skip it.
 * Loaded as a classic script before app.js; also usable from Node tests.
 */
(function (root, factory) {
  const api = factory();
  root.HiQueueCore = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function cancelledSet(list) {
    const set = new Set();
    if (Array.isArray(list)) {
      for (const n of list) {
        const v = Number(n);
        if (Number.isFinite(v) && v > 0) set.add(v);
      }
    }
    return set;
  }

  // Active tickets strictly between the served number and mine.
  function countAhead(current, mine, cancelled) {
    const cur = Math.max(0, Number(current) || 0);
    const my = Number(mine) || 0;
    if (!my || my <= cur) return 0;
    const skip = cancelledSet(cancelled);
    let ahead = 0;
    for (let n = cur + 1; n < my; n++) if (!skip.has(n)) ahead += 1;
    return ahead;
  }

  // Active tickets still waiting after the served number.
  function waitingCount(lastIssued, current, cancelled) {
    const last = Math.max(0, Number(lastIssued) || 0);
    const cur = Math.max(0, Number(current) || 0);
    if (last <= cur) return 0;
    const skip = cancelledSet(cancelled);
    let waiting = 0;
    for (let n = cur + 1; n <= last; n++) if (!skip.has(n)) waiting += 1;
    return waiting;
  }

  // Next number to call, skipping cancelled ones. 0 means nothing is waiting.
  function nextActive(current, lastIssued, cancelled) {
    const last = Math.max(0, Number(lastIssued) || 0);
    const cur = Math.max(0, Number(current) || 0);
    if (last <= cur) return 0;
    const skip = cancelledSet(cancelled);
    for (let n = cur + 1; n <= last; n++) if (!skip.has(n)) return n;
    return 0;
  }

  // Is this ticket still part of the queue?
  function isActive(ticket, cancelled) {
    const n = Number(ticket) || 0;
    if (n <= 0) return false;
    return !cancelledSet(cancelled).has(n);
  }

  return { countAhead, waitingCount, nextActive, isActive };
});
