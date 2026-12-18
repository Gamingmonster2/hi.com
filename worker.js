/* hi.com.ly — Cloudflare Worker + Durable Objects backend.
 * Each place is one Durable Object. Its state is deleted automatically
 * 24 hours after the last change, so Cloudflare storage does not grow forever.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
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
    lastIssued: p.lastIssued || 0,
    waiting: Math.max(0, (p.lastIssued || 0) - current - cancelledAhead),
    updatedAt: p.updatedAt || 0,
    recallSeq: p.recallSeq || 0,
    recallNumber: p.recallNumber || 0,
    recallAt: p.recallAt || 0,
    cancelSeq: p.cancelSeq || 0,
    cancellations: Array.isArray(p.cancellations) ? p.cancellations : [],
    cancelled: cancelled,
    requests: Array.isArray(p.requests) ? p.requests : [],
  };
}

// Move to the next number that was not cancelled. Returns false when there
// is nothing left to call, so the current number never jumps to a cancelled one.
function advanceCurrent(p) {
  const cancelled = new Set((Array.isArray(p.cancelled) ? p.cancelled : []).map(Number));
  let n = p.current || 0;
  while (n < (p.lastIssued || 0)) {
    n += 1;
    if (!cancelled.has(n)) { p.current = n; return true; }
  }
  return false;
}

function authorized(p, body) {
  const token = String((body && body.staffToken) || '');
  const pin = String((body && body.pin) || '');
  return Boolean((token && token === p.staffToken) || (pin && pin === p.pin));
}

async function readBody(request) {
  if (!request || !request.body) return {};
  const chunks = [];
  let size = 0;
  const reader = request.body.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value ? value.byteLength : 0;
      if (size > 20_000) throw new Error('too_large');
      chunks.push(value);
    }
  } finally {
    try { reader.releaseLock(); } catch {}
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder().decode(bytes) || '{}');
  } catch {
    throw new Error('bad_json');
  }
}

function hex(bytes) {
  return Array.from(new Uint8Array(bytes)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function makeCode() {
  return String(10 + Math.floor(Math.random() * 990)); // 10–999
}

function makePin() {
  return String(1000 + Math.floor(Math.random() * 9000));
}

// ---------------- Web Push (VAPID + aes128gcm) ----------------
function b64uDecode(value) {
  const str = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const raw = atob(str + pad);
  return Uint8Array.from(raw, c => c.charCodeAt(0));
}

function b64uEncode(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let str = '';
  for (const b of arr) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function concatBytes(...parts) {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

async function hkdfBits(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, length * 8);
  return new Uint8Array(bits);
}

// WebCrypto may return ECDSA as DER; VAPID needs raw r||s (64 bytes).
function ecdsaToRaw(sig) {
  // Workers' WebCrypto already returns raw r||s; never re-parse it as DER.
  if (sig.length === 64) return sig;
  if (sig[0] !== 0x30) return sig;
  let i = 2;
  const rLen = sig[i + 1]; const r = sig.slice(i + 2, i + 2 + rLen); i += 2 + rLen;
  const sLen = sig[i + 1]; const s = sig.slice(i + 2, i + 2 + sLen);
  const out = new Uint8Array(64);
  out.set(r.slice(-32), 32 - Math.min(32, r.length));
  out.set(s.slice(-32), 64 - Math.min(32, s.length));
  return out;
}

async function vapidHeader(env, endpoint) {
  const pub = String(env.VAPID_PUBLIC_KEY || '');
  const priv = String(env.VAPID_PRIVATE_KEY || '');
  if (!pub || !priv) return null;
  const header = b64uEncode(new TextEncoder().encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = b64uEncode(new TextEncoder().encode(JSON.stringify({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: String(env.VAPID_SUBJECT || 'mailto:admin@hi.com.ly'),
  })));
  const unsigned = header + '.' + claims;
  const key = await crypto.subtle.importKey('pkcs8', b64uDecode(priv), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(unsigned)));
  return `vapid t=${unsigned}.${b64uEncode(ecdsaToRaw(sig))}, k=${pub}`;
}

async function encryptPush(subscription, payloadText) {
  const uaPublic = b64uDecode(subscription.keys && subscription.keys.p256dh);
  const auth = b64uDecode(subscription.keys && subscription.keys.auth);
  const asKeys = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey('raw', asKeys.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, asKeys.privateKey, 256));
  const ikm = await hkdfBits(auth, ecdh, concatBytes(new TextEncoder().encode('WebPush: info\0'), uaPublic, asPublic), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdfBits(salt, ikm, new TextEncoder().encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdfBits(salt, ikm, new TextEncoder().encode('Content-Encoding: nonce\0'), 12);
  const plain = new TextEncoder().encode(payloadText);
  const record = new Uint8Array(plain.length + 1);
  record.set(plain); record[plain.length] = 2;
  const aes = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce, tagLength: 128 }, aes, record));
  const head = new Uint8Array(16 + 4 + 1 + 65);
  head.set(salt, 0);
  new DataView(head.buffer).setUint32(16, 4096);
  head[20] = 65;
  head.set(asPublic, 21);
  return concatBytes(head, cipher);
}

async function sendPush(env, subscription, payload) {
  if (!subscription || !subscription.endpoint || !subscription.keys) return { ok: false, status: 0, reason: 'no_subscription' };
  try {
    const auth = await vapidHeader(env, subscription.endpoint);
    if (!auth) return { ok: false, status: 0, reason: 'no_vapid' };
    const body = await encryptPush(subscription, JSON.stringify(payload));
    const res = await fetch(subscription.endpoint, {
      method: 'POST',
      headers: {
        'Authorization': auth,
        'Content-Encoding': 'aes128gcm',
        'Content-Type': 'application/octet-stream',
        'TTL': '86400',
        'Urgency': payload.urgency || 'high',
      },
      body,
    });
    return { ok: res.status === 201 || res.status === 200 || res.status === 202, status: res.status };
  } catch (e) {
    return { ok: false, status: 0, reason: String((e && e.message) || 'error').slice(0, 60) };
  }
}

async function recordActivity(env, entry) {
  try {
    const stub = env.QUEUE.get(env.QUEUE.idFromName('__registry__'));
    await stub.fetch('https://queue.internal/registry-record', { method: 'POST', body: JSON.stringify(entry) });
  } catch {}
}

export class QueueRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.data = null;
  }

  // The place identity (code, name, PIN, staff token, QR) is permanent.
  // Only the queue session resets after 24h of inactivity, so a printed QR
  // keeps working forever.
  resetSession(p) {
    p.current = 0;
    p.lastIssued = 0;
    p.requests = [];
    p.cancelled = [];
    p.cancellations = [];
    p.cancelCounts = {};
    p.clientTickets = {};
    p.recallSeq = 0;
    p.recallNumber = 0;
    p.recallAt = 0;
    p.subscriptions = Object.fromEntries(Object.entries(p.subscriptions || {}).filter(([, v]) => v && v.role === 'staff'));
  }

  async load() {
    let stored = this.data;
    if (!stored) {
      stored = await this.state.storage.get('queue');
      if (!stored) return null;
    }
    this.data = stored;
    if (Date.now() - (stored.updatedAt || 0) > DAY_MS) {
      this.resetSession(stored);
      stored.updatedAt = Date.now();
      await this.state.storage.put('queue', stored);
    }
    return stored;
  }

  async save(p) {
    p.updatedAt = Date.now();
    this.data = p;
    await this.state.storage.put('queue', p);
    // Delete the whole place 24 hours after the last change.
    await this.state.storage.setAlarm(Date.now() + DAY_MS);
  }

  async clear() {
    await this.state.storage.deleteAll();
    this.data = null;
  }

  async alarm() {
    // Called by Cloudflare after 24h. Keep the place and reset only the session.
    const p = await this.state.storage.get('queue');
    if (!p) return;
    if (Date.now() - (p.updatedAt || 0) >= DAY_MS) {
      this.resetSession(p);
      p.updatedAt = Date.now();
      this.data = p;
      await this.state.storage.put('queue', p);
    }
  }

  // Send Web Push to the devices that subscribed to this place.
  async notifyPush(p, kind, number) {
    const subs = p.subscriptions && typeof p.subscriptions === 'object' ? p.subscriptions : null;
    if (!subs) return;
    const n = Number(number) || 0;
    const jobs = [];
    for (const [id, entry] of Object.entries(subs)) {
      if (!entry || !entry.subscription) continue;
      const staff = entry.role === 'staff';
      let send = false;
      if (kind === 'turn' || kind === 'near') send = !staff && Number(entry.ticket) === n;
      else send = staff;
      if (!send) continue;
      const en = entry.lang === 'en';
      let title = '';
      let body = '';
      if (kind === 'turn') { title = en ? 'Your turn' : 'حان دورك'; body = en ? `Number ${n} — please go now.` : `الرقم ${n} — توجّه الآن.`; }
      else if (kind === 'near') { title = en ? 'Your turn is near' : 'اقترب دورك'; body = en ? `Get ready: number ${n}.` : `استعد: الرقم ${n}.`; }
      else if (kind === 'staffNext') { title = en ? 'Call now' : 'نادِ الآن'; body = en ? `Number ${n} is up.` : `دور الرقم ${n}.`; }
      else if (kind === 'staffCancel') { title = en ? 'Customer cancelled' : 'إلغاء زبون'; body = en ? `Number ${n} was cancelled.` : `تم إلغاء الرقم ${n}.`; }
      else { title = en ? 'Customer request' : 'طلب زبون'; body = en ? `Number ${n} missed the turn and asks to enter.` : `الرقم ${n} فاته الدور ويطلب الدخول.`; }
      jobs.push(sendPush(this.env, entry.subscription, { title, body, tag: `hi-${p.code}-${kind}-${n}`, url: `/p/${p.code}`, urgency: 'high' })
        .then(r => {
          entry.lastPush = { at: Date.now(), status: r.status, ok: r.ok };
          // Only a gone subscription is removed. Transient failures (429, 5xx,
          // network) used to delete the device silently, so all later pushes
          // had nowhere to go.
          if (r.status === 404 || r.status === 410) delete subs[id];
        }));
    }
    if (jobs.length) await Promise.allSettled(jobs);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      if (request.method === 'GET' && path === '/exists') {
        const p = await this.load();
        return json({ exists: Boolean(p) }, p ? 200 : 404);
      }

      // Central, durable usage registry (stored in a DO named __registry__).
      if (request.method === 'POST' && path === '/registry-record') {
        const entry = await readBody(request).catch(() => ({}));
        const data = (await this.state.storage.get('registry')) || { places: {}, daily: {} };
        data.places = data.places || {}; data.daily = data.daily || {};
        const code = String(entry.code || '');
        if (code) {
          const day = new Date().toISOString().slice(0, 10);
          const d = data.daily[day] = data.daily[day] || { creates: 0, tickets: 0, staff: 0, cancels: 0 };
          const pl = data.places[code] = data.places[code] || { code, createdAt: Date.now(), tickets: 0, staff: 0, cancels: 0 };
          if (entry.name) pl.name = String(entry.name).slice(0, 60);
          if (entry.type) pl.type = String(entry.type).slice(0, 20);
          pl.lastSeenAt = Date.now();
          if (entry.event === 'create') { pl.createdAt = Date.now(); d.creates += 1; }
          else if (entry.event === 'ticket') { pl.tickets += 1; d.tickets += 1; }
          else if (entry.event === 'staff') { pl.staff += 1; d.staff += 1; }
          else if (entry.event === 'cancel') { pl.cancels += 1; d.cancels += 1; }
          const codes = Object.keys(data.places);
          if (codes.length > 500) for (const c of codes.slice(0, codes.length - 500)) delete data.places[c];
          await this.state.storage.put('registry', data);
        }
        return json({ ok: true });
      }

      if (request.method === 'GET' && path === '/registry-list') {
        const data = (await this.state.storage.get('registry')) || { places: {}, daily: {} };
        return json(data);
      }

      if (request.method === 'POST' && path === '/init') {
        const existing = await this.load();
        if (existing) return json({ error: 'code_taken' }, 409);
        const body = await readBody(request).catch(() => null);
        if (!body || !body.code) return json({ error: 'bad_json' }, 400);
        await this.save(body);
        return json(publicPlace(body), 201);
      }

      if (request.method === 'GET' && path === '/') {
        const p = await this.load();
        return p ? json(publicPlace(p)) : json({ error: 'not_found' }, 404);
      }

      // The client uses polling instead of SSE. Return a clear signal if an old client asks.
      if (request.method === 'GET' && path === '/events') {
        return json({ error: 'sse_disabled' }, 410);
      }

      if (request.method === 'POST' && path === '/ticket') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => ({}));
        const clientKey = String((body && body.clientKey) || '').slice(0, 80);
        p.clientTickets = p.clientTickets || {};
        if (clientKey && body && body.forceNew) delete p.clientTickets[clientKey];
        if (clientKey && p.clientTickets[clientKey]) {
          const ticket = p.clientTickets[clientKey];
          const cancelled = (Array.isArray(p.cancelled) ? p.cancelled : []).map(Number);
          if (ticket <= (p.lastIssued || 0) && !cancelled.includes(ticket)) {
            return json({ ticket, place: publicPlace(p), reused: true });
          }
          delete p.clientTickets[clientKey];
        }
        if (clientKey) {
          const counts = p.cancelCounts && typeof p.cancelCounts === 'object' ? p.cancelCounts : {};
          const cc = counts[clientKey];
          const now = Date.now();
          if (cc) {
            if (Number(cc.blockedUntil || 0) > now) {
              return json({ error: 'cancel_cooldown', retryAt: Number(cc.blockedUntil) }, 429);
            }
            if (Number(cc.blockedUntil || 0) > 0 || now - Number(cc.firstAt || 0) > HOUR_MS) delete counts[clientKey];
          }
        }
        if ((p.lastIssued || 0) >= 100) return json({ error: 'queue_full' }, 409);
        const firstTicket = (p.lastIssued || 0) === 0;
        p.lastIssued = (p.lastIssued || 0) + 1;
        if (clientKey) p.clientTickets[clientKey] = p.lastIssued;
        if (clientKey && p.subscriptions && p.subscriptions['cust:' + clientKey]) {
          p.subscriptions['cust:' + clientKey].ticket = p.lastIssued;
        }
        const keys = Object.keys(p.clientTickets);
        if (keys.length > 200) {
          for (const old of keys.slice(0, keys.length - 200)) delete p.clientTickets[old];
        }
        await this.save(p);
        await recordActivity(this.env, { code: p.code, name: p.name, type: p.type, event: 'ticket' });
        if (firstTicket && this.env.TELEGRAM_BOT_TOKEN && this.env.TELEGRAM_CHAT_ID) {
          await sendTelegram(this.env, `🎫 أول رقم في: ${p.name} (${p.code})`);
        }
        return json({ ticket: p.lastIssued, place: publicPlace(p) });
      }

      if (request.method === 'POST' && path === '/verify') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => ({}));
        if (!authorized(p, body)) return json({ error: 'forbidden' }, 403);
        return json({ ok: true, ...publicPlace(p), staffToken: p.staffToken });
      }

      if (request.method === 'POST' && path === '/subscribe') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => ({}));
        const sub = body && body.subscription;
        if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
          return json({ error: 'bad_subscription' }, 400);
        }
        const staffToken = String((body && body.staffToken) || '');
        const isStaff = Boolean(staffToken && staffToken === p.staffToken);
        const clientKey = String((body && body.clientKey) || '').slice(0, 80);
        const ticket = Number(body && body.ticket) || 0;
        if (!isStaff) {
          const owned = Number((p.clientTickets || {})[clientKey]);
          if (!clientKey || !owned || (ticket && owned !== ticket)) return json({ error: 'not_your_ticket' }, 403);
        }
        p.subscriptions = p.subscriptions && typeof p.subscriptions === 'object' ? p.subscriptions : {};
        const id = isStaff ? 'staff:' + String(sub.endpoint).slice(-32) : 'cust:' + clientKey;
        p.subscriptions[id] = {
          subscription: sub,
          role: isStaff ? 'staff' : 'customer',
          ticket: isStaff ? 0 : (ticket || Number((p.clientTickets || {})[clientKey]) || 0),
          lang: body && body.lang === 'en' ? 'en' : 'ar',
          at: Date.now(),
        };
        const ids = Object.keys(p.subscriptions);
        if (ids.length > 300) for (const old of ids.slice(0, ids.length - 300)) delete p.subscriptions[old];
        await this.save(p);
        return json({ ok: true });
      }

      // Send one test push to this device and return the push service status,
      // so a phone can tell us whether the problem is here or on the device.
      if (request.method === 'POST' && path === '/push-test') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => ({}));
        const clientKey = String(body.clientKey || '').slice(0, 80);
        const endpoint = String(body.endpoint || '');
        const staffToken = String(body.staffToken || '');
        const subs = p.subscriptions || {};
        let id = '';
        if (clientKey && subs['cust:' + clientKey]) id = 'cust:' + clientKey;
        else if (staffToken && staffToken === p.staffToken) {
          id = Object.keys(subs).find(k => k.startsWith('staff:') && (!endpoint || k === 'staff:' + endpoint.slice(-32))) || '';
        }
        const entry = subs[id];
        if (!entry || !entry.subscription) return json({ error: 'not_subscribed' }, 404);
        const result = await sendPush(this.env, entry.subscription, {
          title: 'اختبار الإشعارات',
          body: 'إن وصلتك هذه الرسالة فالإشعارات تعمل على هذا الجهاز.',
          tag: `hi-${p.code}-test-${Date.now()}`,
          url: `/p/${p.code}`,
          urgency: 'high',
        });
        entry.lastPush = { at: Date.now(), status: result.status, ok: result.ok };
        if (result.status === 404 || result.status === 410) delete subs[id];
        await this.save(p);
        return json({ ok: result.ok, status: result.status, reason: result.reason || null });
      }

      if (request.method === 'POST' && path === '/request') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => ({}));
        const ticket = Number(body && body.ticket);
        if (!Number.isFinite(ticket) || ticket <= 0 || ticket > (p.lastIssued || 0)) {
          return json({ error: 'bad_ticket' }, 400);
        }
        p.requests = Array.isArray(p.requests) ? p.requests : [];
        if (!p.requests.some(r => Number(r.ticket) === ticket)) {
          p.requests.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ticket, at: Date.now() });
          if (p.requests.length > 10) p.requests.splice(0, p.requests.length - 10);
          await this.save(p);
          await this.notifyPush(p, 'staffRequest', ticket);
        }
        return json({ ok: true, ticket });
      }

      // A customer cancels only their own number: no staff token is needed,
      // but the clientKey must match the ticket that was issued to this device.
      if (request.method === 'POST' && path === '/cancel') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => ({}));
        const clientKey = String((body && body.clientKey) || '').slice(0, 80);
        const ticket = Number(body && body.ticket);
        if (!Number.isFinite(ticket) || ticket <= 0 || ticket > (p.lastIssued || 0)) {
          return json({ error: 'bad_ticket' }, 400);
        }
        const ownerTicket = Number((p.clientTickets || {})[clientKey]);
        if (!clientKey || ownerTicket !== ticket) {
          return json({ error: 'not_your_ticket' }, 403);
        }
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
          for (const old of countKeys.slice(0, countKeys.length - 200)) delete p.cancelCounts[old];
        }
        if (!p.cancelled.includes(ticket)) {
          p.cancelled.push(ticket);
          if (p.cancelled.length > 200) p.cancelled.splice(0, p.cancelled.length - 200);
          p.cancellations.unshift({ ticket, at: Date.now() });
          if (p.cancellations.length > 20) p.cancellations.length = 20;
          p.cancelSeq = (p.cancelSeq || 0) + 1;
        }
        p.requests = (Array.isArray(p.requests) ? p.requests : []).filter(r => Number(r.ticket) !== ticket);
        await this.save(p);
        await recordActivity(this.env, { code: p.code, name: p.name, type: p.type, event: 'cancel' });
        await this.notifyPush(p, 'staffCancel', ticket);
        return json({ ok: true, ticket, cancelCount: cc.count, cooldownUntil: cc.blockedUntil || 0, place: publicPlace(p) });
      }

      // Staff acknowledges a cancellation: the number stays cancelled, but the
      // notice is cleared for every staff device.
      if (request.method === 'POST' && path === '/cancel-ack') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => null);
        if (!body) return json({ error: 'bad_json' }, 400);
        if (!authorized(p, body)) return json({ error: 'forbidden' }, 403);
        const at = Number(body.at);
        p.cancellations = (Array.isArray(p.cancellations) ? p.cancellations : []).filter(c => Number(c.at) !== at);
        await this.save(p);
        return json(publicPlace(p));
      }

      if (request.method === 'POST' && path === '/dismiss') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => null);
        if (!body) return json({ error: 'bad_json' }, 400);
        if (!authorized(p, body)) return json({ error: 'forbidden' }, 403);
        const id = String(body.id || '');
        p.requests = (Array.isArray(p.requests) ? p.requests : []).filter(r => r.id !== id);
        await this.save(p);
        return json(publicPlace(p));
      }

      const actionMatch = path.match(/^\/(next|prev|reset|set|recall)$/);
      if (request.method === 'POST' && actionMatch) {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => null);
        if (!body) return json({ error: 'bad_json' }, 400);
        if (!authorized(p, body)) return json({ error: 'forbidden' }, 403);

        const action = actionMatch[1];
        if (action === 'next') {
          advanceCurrent(p);
          p.requests = (Array.isArray(p.requests) ? p.requests : []).filter(r => Number(r.ticket) > p.current);
        } else if (action === 'prev') {
          if (p.current > 0) p.current -= 1;
        } else if (action === 'recall') {
          if ((p.current || 0) > 0) {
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
          p.subscriptions = Object.fromEntries(Object.entries(p.subscriptions || {}).filter(([, v]) => v && v.role === 'staff'));
          // cancelSeq keeps increasing so devices never mistake a reset for a new cancellation.
        } else if (action === 'set') {
          const n = Number(body.current);
          if (Number.isFinite(n) && n >= 0 && n <= 9999) {
            p.current = Math.min(Math.floor(n), p.lastIssued);
            advanceCurrent(p);
          }
        }
        await this.save(p);
        if (action === 'next') {
          await recordActivity(this.env, { code: p.code, name: p.name, type: p.type, event: 'staff' });
          await this.notifyPush(p, 'turn', p.current);
          await this.notifyPush(p, 'near', p.current + 1);
          await this.notifyPush(p, 'staffNext', p.current);
        } else if (action === 'recall') {
          await this.notifyPush(p, 'turn', p.current);
        }
        return json(publicPlace(p));
      }

      if ((request.method === 'PATCH' || request.method === 'POST') && path === '/name') {
        const p = await this.load();
        if (!p) return json({ error: 'not_found' }, 404);
        const body = await readBody(request).catch(() => null);
        if (!body) return json({ error: 'bad_json' }, 400);
        if (!authorized(p, body)) return json({ error: 'forbidden' }, 403);
        const name = String(body.name || '').trim().slice(0, 60);
        if (!name) return json({ error: 'name_required' }, 400);
        p.name = name;
        await this.save(p);
        return json(publicPlace(p));
      }

      return json({ error: 'not_found' }, 404);
    } catch (e) {
      return json({ error: e && e.message === 'too_large' ? 'too_large' : 'server_error' }, e && e.message === 'too_large' ? 413 : 500);
    }
  }
}

// Feedback / bug reports go to the developer through Telegram.
// Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (comma separated),
// optional TELEGRAM_THREAD_ID and SITE_NAME.
const CONTACT_KINDS = new Set(['feedback', 'bug', 'contact']);

async function sendTelegram(env, text) {
  const token = String(env.TELEGRAM_BOT_TOKEN || '');
  const chats = String(env.TELEGRAM_CHAT_ID || '').split(',').map(s => s.trim()).filter(Boolean);
  const thread = Number(env.TELEGRAM_THREAD_ID);
  const results = await Promise.allSettled(chats.map(chat_id =>
    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id, text, ...(Number.isFinite(thread) && thread > 0 ? { message_thread_id: thread } : {}) }),
    }).then(r => { if (!r.ok) throw new Error('telegram_' + r.status); return true; })
  ));
  return results.some(r => r.status === 'fulfilled');
}

async function handleContact(request, env) {
  const body = await readBody(request).catch(() => null);
  if (!body) return json({ error: 'bad_json' }, 400);
  // Honeypot: pretend success so bots get no signal.
  if (String(body.website || '').trim()) return json({ ok: true });

  const clean = (v, max) => String(v == null ? '' : v).replace(/\0/g, '').trim().slice(0, max);
  const kind = CONTACT_KINDS.has(String(body.kind)) ? String(body.kind) : 'feedback';
  const message = clean(body.message, 4000);
  if (!message) return json({ error: 'message_required' }, 400);
  const identity = clean(body.identity, 120);
  const pageUrl = clean(body.pageUrl, 300);
  const pageTitle = clean(body.pageTitle, 200);

  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return json({ error: 'not_configured' }, 503);

  const siteName = String(env.SITE_NAME || 'hi.com.ly');
  const kindLabel = { feedback: 'Feedback', bug: 'Bug report', contact: 'Contact' }[kind];
  let text = `📩 ${kindLabel} — ${siteName}\n`;
  if (identity) text += `👤 ${identity}\n`;
  text += `\n${message}\n`;
  if (pageUrl) text += `\n🔗 ${pageTitle ? pageTitle + ' — ' : ''}${pageUrl}`;
  text += `\n🕒 ${new Date().toISOString()}`;

  const sent = await sendTelegram(env, text.slice(0, 3900));
  return sent ? json({ ok: true }) : json({ error: 'send_failed' }, 502);
}

async function createPlace(request, env) {
  const body = await readBody(request).catch(() => null);
  if (!body) return json({ error: 'bad_json' }, 400);
  const name = String(body.name || '').trim().slice(0, 60);
  if (!name) return json({ error: 'name_required' }, 400);
  const type = ['clinic', 'barber', 'restaurant', 'government', 'other'].includes(body.type) ? body.type : 'other';

  let code = '';
  for (let i = 0; i < 50; i++) {
    const candidate = makeCode();
    const stub = env.QUEUE.get(env.QUEUE.idFromName(candidate));
    const exists = await stub.fetch(new Request('https://queue.internal/exists'));
    if (!exists.ok) { code = candidate; break; }
  }
  if (!code) code = String(1000 + Math.floor(Math.random() * 9000));

  const place = {
    code,
    name,
    type,
    current: 0,
    lastIssued: 0,
    pin: makePin(),
    staffToken: hex(crypto.getRandomValues(new Uint8Array(8))),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  const stub = env.QUEUE.get(env.QUEUE.idFromName(code));
  await stub.fetch(new Request('https://queue.internal/init', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(place),
  }));
  await recordActivity(env, { code, name, type, event: 'create' });
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    await sendTelegram(env, `🏥 مكان جديد: ${name}\nالكود: ${code}\nالنوع: ${type}`);
  }

  return json({ ...publicPlace(place), pin: place.pin, staffToken: place.staffToken }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/admin' || url.pathname === '/admin/') {
      if (!env.ASSETS) return new Response('Not found', { status: 404 });
      return env.ASSETS.fetch(new Request(new URL('/admin.html', url).toString(), request));
    }

    if (!url.pathname.startsWith('/api/')) {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response('Not found', { status: 404 });
    }

    if (url.pathname === '/api/admin/places') {
      const token = String(request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
      if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return json({ error: 'unauthorized' }, 401);
      const stub = env.QUEUE.get(env.QUEUE.idFromName('__registry__'));
      const res = await stub.fetch('https://queue.internal/registry-list');
      return new Response(res.body, { status: res.status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    }

    if (url.pathname === '/api/health') {
      return json({ ok: true, runtime: 'cloudflare-worker', storage: 'durable-objects', ttlHours: 24, push: Boolean(env.VAPID_PRIVATE_KEY && env.VAPID_PUBLIC_KEY) });
    }

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      return handleContact(request, env);
    }

    if (url.pathname === '/api/places' && request.method === 'POST') {
      return createPlace(request, env);
    }

    const match = url.pathname.match(/^\/api\/places\/([A-Za-z0-9_-]+)(\/.*)?$/);
    if (!match) return json({ error: 'not_found' }, 404);

    const code = match[1];
    const rest = match[2] || '/';
    const stub = env.QUEUE.get(env.QUEUE.idFromName(code));
    const init = {
      method: request.method,
      headers: request.headers,
      body: request.method === 'GET' || request.method === 'HEAD' ? null : await request.text(),
    };
    const internalRequest = new Request(`https://queue.internal${rest}${url.search}`, init);
    return stub.fetch(internalRequest);
  },
};
