const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
const IDLE_MS = 24 * 60 * 60 * 1000; // auto-clean after 24h to keep memory small

/** @type {Map<string, any>} */
const places = new Map();

function now() { return Date.now(); }
function clean() {
  const t = now();
  for (const [code, p] of places) {
    if (t - p.updatedAt > IDLE_MS) places.delete(code);
  }
}
setInterval(clean, 30 * 60 * 1000).unref();

function json(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 20_000) { reject(new Error('too_large')); req.destroy(); } });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); }
      catch { reject(new Error('bad_json')); }
    });
    req.on('error', reject);
  });
}

function makeCode() {
  // 2-4 digit numeric code, easy to type
  for (let i = 0; i < 50; i++) {
    const n = String(10 + Math.floor(Math.random() * 990)); // 10-999
    if (!places.has(n)) return n;
  }
  return String(1000 + Math.floor(Math.random() * 9000));
}

function makePin() {
  return String(1000 + Math.floor(Math.random() * 9000));
}

function makeToken() {
  return crypto.randomBytes(8).toString('hex');
}

function publicPlace(p) {
  const current = p.current || 0;
  const cancelled = Array.isArray(p.cancelled) ? p.cancelled.map(Number) : [];
  const cancelledAhead = cancelled.filter(n => n > current).length;
  return {
    code: p.code,
    name: p.name,
    type: p.type || 'other',
    current,
    lastIssued: p.lastIssued,
    waiting: Math.max(0, p.lastIssued - current - cancelledAhead),
    updatedAt: p.updatedAt,
    recallSeq: p.recallSeq || 0,
    recallNumber: p.recallNumber || 0,
    recallAt: p.recallAt || 0,
    cancelSeq: p.cancelSeq || 0,
    cancellations: Array.isArray(p.cancellations) ? p.cancellations : [],
    cancelled: cancelled,
    requests: Array.isArray(p.requests) ? p.requests : [],
  };
}

function advanceCurrent(p) {
  const cancelled = new Set((Array.isArray(p.cancelled) ? p.cancelled : []).map(Number));
  let n = p.current || 0;
  while (n < p.lastIssued) {
    n += 1;
    if (!cancelled.has(n)) { p.current = n; return true; }
  }
  return false;
}

function getPlace(code) {
  const p = places.get(String(code).trim());
  if (!p) return null;
  if (now() - p.updatedAt > IDLE_MS) { places.delete(p.code); return null; }
  return p;
}

function touch(p) { p.updatedAt = now(); }

function broadcast(p) {
  const payload = `data: ${JSON.stringify(publicPlace(p))}\n\n`;
  for (const res of p.clients) {
    try { res.write(payload); } catch { /* drop on next cleanup */ }
  }
}

function sse(req, res, p) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-store, no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  res.write(`retry: 3000\n`);
  res.write(`data: ${JSON.stringify(publicPlace(p))}\n\n`);
  p.clients.add(res);
  const ping = setInterval(() => {
    try { res.write(': ping\n\n'); } catch {}
  }, 25000);
  req.on('close', () => {
    clearInterval(ping);
    p.clients.delete(res);
  });
}

function serveStatic(req, res, pathname) {
  let filePath = pathname === '/' ? '/index.html' : pathname;
  // clean URLs
  const safe = path.normalize(filePath).replace(/^([.][.][/\\])+/, '');
  let full = path.join(PUBLIC_DIR, safe);
  if (!full.startsWith(PUBLIC_DIR)) return json(res, 403, { error: 'forbidden' });

  // SPA-ish: for /p/123 or /s/123 or /d/123 serve index.html
  if (/^\/(p|s|d)\/[A-Za-z0-9_-]+$/.test(pathname) || pathname === '/create' || pathname === '/about') {
    full = path.join(PUBLIC_DIR, 'index.html');
  }

  fs.readFile(full, (err, data) => {
    if (err) {
      // fallback to index for client routes
      if (!path.extname(filePath)) {
        return fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (e2, d2) => {
          if (e2) return json(res, 404, { error: 'not_found' });
          sendFile(res, full.endsWith('.html') ? full : path.join(PUBLIC_DIR, 'index.html'), d2);
        });
      }
      return json(res, 404, { error: 'not_found' });
    }
    sendFile(res, full, data);
  });
}

function sendFile(res, full, data) {
  const ext = path.extname(full).toLowerCase();
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
  };
  res.writeHead(200, {
    'Content-Type': types[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=3600',
    'Content-Length': data.length,
  });
  res.end(data);
}

async function handleApi(req, res, url) {
  const pathname = url.pathname;

  if (req.method === 'POST' && pathname === '/api/places') {
    const body = await readBody(req).catch(() => null);
    if (!body) return json(res, 400, { error: 'bad_json' });
    const name = String(body.name || '').trim().slice(0, 60);
    if (!name) return json(res, 400, { error: 'name_required' });
    const type = ['clinic','barber','restaurant','government','other'].includes(body.type) ? body.type : 'other';
    const code = makeCode();
    const place = {
      code,
      name,
      type,
      current: 0,
      lastIssued: 0,
      pin: makePin(),
      staffToken: makeToken(),
      createdAt: now(),
      updatedAt: now(),
      clients: new Set(),
    };
    places.set(code, place);
    return json(res, 201, { ...publicPlace(place), pin: place.pin, staffToken: place.staffToken });
  }

  const placeMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)$/);
  if (req.method === 'GET' && placeMatch) {
    const p = getPlace(placeMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    return json(res, 200, publicPlace(p));
  }

  const eventsMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/events$/);
  if (req.method === 'GET' && eventsMatch) {
    const p = getPlace(eventsMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    return sse(req, res, p);
  }

  const ticketMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/ticket$/);
  if (req.method === 'POST' && ticketMatch) {
    const p = getPlace(ticketMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => ({}));
    const clientKey = String((body && body.clientKey) || '').slice(0, 80);
    p.clientTickets = p.clientTickets || Object.create(null);
    if (clientKey && body && body.forceNew) delete p.clientTickets[clientKey];
    if (clientKey && p.clientTickets[clientKey]) {
      const ticket = p.clientTickets[clientKey];
      const cancelled = (Array.isArray(p.cancelled) ? p.cancelled : []).map(Number);
      if (ticket <= p.lastIssued && !cancelled.includes(ticket)) return json(res, 200, { ticket, place: publicPlace(p), reused: true });
      delete p.clientTickets[clientKey];
    }
    if (clientKey) {
      const counts = p.cancelCounts && typeof p.cancelCounts === 'object' ? p.cancelCounts : {};
      const cc = counts[clientKey];
      const now = Date.now();
      if (cc) {
        if (Number(cc.blockedUntil || 0) > now) return json(res, 429, { error: 'cancel_cooldown', retryAt: Number(cc.blockedUntil) });
        if (Number(cc.blockedUntil || 0) > 0 || now - Number(cc.firstAt || 0) > HOUR_MS) delete counts[clientKey];
      }
    }
    if (p.lastIssued >= 100) return json(res, 409, { error: 'queue_full' });
    p.lastIssued += 1;
    if (clientKey) p.clientTickets[clientKey] = p.lastIssued;
    const keys = Object.keys(p.clientTickets);
    if (keys.length > 200) {
      for (const old of keys.slice(0, keys.length - 200)) delete p.clientTickets[old];
    }
    touch(p);
    broadcast(p);
    return json(res, 200, { ticket: p.lastIssued, place: publicPlace(p) });
  }

  const requestMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/request$/);
  if (req.method === 'POST' && requestMatch) {
    const p = getPlace(requestMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => ({}));
    const ticket = Number(body && body.ticket);
    if (!Number.isFinite(ticket) || ticket <= 0 || ticket > p.lastIssued) return json(res, 400, { error: 'bad_ticket' });
    p.requests = Array.isArray(p.requests) ? p.requests : [];
    if (!p.requests.some(r => Number(r.ticket) === ticket)) {
      p.requests.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ticket, at: Date.now() });
      if (p.requests.length > 10) p.requests.splice(0, p.requests.length - 10);
      touch(p);
      broadcast(p);
    }
    return json(res, 200, { ok: true, ticket });
  }

  const cancelMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/cancel$/);
  if (req.method === 'POST' && cancelMatch) {
    const p = getPlace(cancelMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => ({}));
    const clientKey = String((body && body.clientKey) || '').slice(0, 80);
    const ticket = Number(body && body.ticket);
    if (!Number.isFinite(ticket) || ticket <= 0 || ticket > p.lastIssued) return json(res, 400, { error: 'bad_ticket' });
    const ownerTicket = Number((p.clientTickets || {})[clientKey]);
    if (!clientKey || ownerTicket !== ticket) return json(res, 403, { error: 'not_your_ticket' });
    p.cancelled = (Array.isArray(p.cancelled) ? p.cancelled : []).map(Number);
    p.cancellations = Array.isArray(p.cancellations) ? p.cancellations : [];
    delete p.clientTickets[clientKey];
    const now = Date.now();
    p.cancelCounts = p.cancelCounts && typeof p.cancelCounts === 'object' ? p.cancelCounts : {};
    let cc = p.cancelCounts[clientKey];
    if (!cc || now - Number(cc.firstAt || 0) > HOUR_MS) cc = { count: 0, firstAt: now, blockedUntil: 0 };
    cc.count += 1;
    if (cc.count >= 3) cc.blockedUntil = now + HOUR_MS;
    p.cancelCounts[clientKey] = cc;
    const countKeys = Object.keys(p.cancelCounts);
    if (countKeys.length > 200) {
      for (const oldKey of countKeys.slice(0, countKeys.length - 200)) delete p.cancelCounts[oldKey];
    }
    if (!p.cancelled.includes(ticket)) {
      p.cancelled.push(ticket);
      if (p.cancelled.length > 200) p.cancelled.splice(0, p.cancelled.length - 200);
      p.cancellations.unshift({ ticket, at: Date.now() });
      if (p.cancellations.length > 20) p.cancellations.length = 20;
      p.cancelSeq = (p.cancelSeq || 0) + 1;
    }
    p.requests = (Array.isArray(p.requests) ? p.requests : []).filter(r => Number(r.ticket) !== ticket);
    touch(p);
    broadcast(p);
    return json(res, 200, { ok: true, ticket, cancelCount: cc.count, cooldownUntil: cc.blockedUntil || 0, place: publicPlace(p) });
  }

  const cancelAckMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/cancel-ack$/);
  if (req.method === 'POST' && cancelAckMatch) {
    const p = getPlace(cancelAckMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => null);
    if (!body) return json(res, 400, { error: 'bad_json' });
    const token = String(body.staffToken || '');
    const pin = String(body.pin || '');
    const ok = (token && token === p.staffToken) || (pin && pin === p.pin);
    if (!ok) return json(res, 403, { error: 'forbidden' });
    const at = Number(body.at);
    p.cancellations = (Array.isArray(p.cancellations) ? p.cancellations : []).filter(c => Number(c.at) !== at);
    touch(p);
    broadcast(p);
    return json(res, 200, publicPlace(p));
  }

  const dismissMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/dismiss$/);
  if (req.method === 'POST' && dismissMatch) {
    const p = getPlace(dismissMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => null);
    if (!body) return json(res, 400, { error: 'bad_json' });
    const token = String(body.staffToken || '');
    const pin = String(body.pin || '');
    const ok = (token && token === p.staffToken) || (pin && pin === p.pin);
    if (!ok) return json(res, 403, { error: 'forbidden' });
    const id = String(body.id || '');
    p.requests = (Array.isArray(p.requests) ? p.requests : []).filter(r => r.id !== id);
    touch(p);
    broadcast(p);
    return json(res, 200, publicPlace(p));
  }

  const actionMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/(next|prev|reset|set|recall)$/);
  if (req.method === 'POST' && actionMatch) {
    const p = getPlace(actionMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => null);
    if (!body) return json(res, 400, { error: 'bad_json' });
    const token = String(body.staffToken || '');
    const pin = String(body.pin || '');
    const ok = (token && token === p.staffToken) || (pin && pin === p.pin);
    if (!ok) return json(res, 403, { error: 'forbidden' });

    const action = actionMatch[2];
    if (action === 'next') {
      advanceCurrent(p);
      p.requests = (Array.isArray(p.requests) ? p.requests : []).filter(r => Number(r.ticket) > p.current);
    } else if (action === 'prev') {
      if (p.current > 0) p.current -= 1;
    } else if (action === 'recall') {
      if (p.current > 0) {
        p.recallSeq = (p.recallSeq || 0) + 1;
        p.recallNumber = p.current;
        p.recallAt = Date.now();
      }
    } else if (action === 'reset') {
      p.current = 0;
      p.lastIssued = 0;
      p.requests = [];
      p.cancelled = [];
      p.cancellations = [];
      p.cancelCounts = {};
      p.recallSeq = 0;
      p.recallNumber = 0;
      p.recallAt = 0;
    } else if (action === 'set') {
      const n = Number(body.current);
      if (Number.isFinite(n) && n >= 0 && n <= 9999) {
        p.current = Math.min(Math.floor(n), p.lastIssued);
        advanceCurrent(p);
      }
    }
    touch(p);
    broadcast(p);
    return json(res, 200, publicPlace(p));
  }

  const nameMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/name$/);
  if ((req.method === 'PATCH' || req.method === 'POST') && nameMatch) {
    const p = getPlace(nameMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => null);
    if (!body) return json(res, 400, { error: 'bad_json' });
    const token = String(body.staffToken || '');
    const pin = String(body.pin || '');
    const ok = (token && token === p.staffToken) || (pin && pin === p.pin);
    if (!ok) return json(res, 403, { error: 'forbidden' });
    const name = String(body.name || '').trim().slice(0, 60);
    if (!name) return json(res, 400, { error: 'name_required' });
    p.name = name;
    touch(p);
    broadcast(p);
    return json(res, 200, publicPlace(p));
  }

  const verifyMatch = pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)\/verify$/);
  if (req.method === 'POST' && verifyMatch) {
    const p = getPlace(verifyMatch[1]);
    if (!p) return json(res, 404, { error: 'not_found' });
    const body = await readBody(req).catch(() => ({}));
    const token = String((body || {}).staffToken || '');
    const pin = String((body || {}).pin || '');
    const ok = (token && token === p.staffToken) || (pin && pin === p.pin);
    if (!ok) return json(res, 403, { error: 'forbidden' });
    return json(res, 200, { ok: true, ...publicPlace(p), staffToken: p.staffToken });
  }

  if (req.method === 'GET' && pathname === '/api/health') {
    return json(res, 200, { ok: true, places: places.size });
  }

  return json(res, 404, { error: 'not_found' });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    return serveStatic(req, res, url.pathname);
  } catch (e) {
    if (e && e.message === 'too_large') return json(res, 413, { error: 'too_large' });
    return json(res, 500, { error: 'server_error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`hi-queue running on http://localhost:${PORT}`);
  console.log(`Open this on the same Wi-Fi from your phone using your computer IP, e.g. http://192.168.x.x:${PORT}`);
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try: set PORT=3001 then run again.`);
    process.exit(1);
  }
  console.error(err);
  process.exit(1);
});
