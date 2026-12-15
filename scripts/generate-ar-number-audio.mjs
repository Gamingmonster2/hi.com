/**
 * Generate Arabic number-call audio assets using Groq Orpheus TTS.
 *
 * Usage (PowerShell):
 *   $env:GROQ_API_KEY="..."; node scripts/generate-ar-number-audio.mjs
 *
 * Optional:
 *   $env:GROQ_TTS_MODEL="canopylabs/orpheus-arabic-saudi"
 *   $env:GROQ_TTS_VOICE="abdullah"
 *   $env:START_N="1"; $env:END_N="50"
 *
 * Generates:
 *   public/audio/ar/number.wav        ("رقم")
 *   public/audio/ar/n-1.wav .. n-50.wav ("رقم 1، دورك الآن." .. "رقم 50، دورك الآن.")
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const API = 'https://api.groq.com/openai/v1/audio/speech';
const MODEL = process.env.GROQ_TTS_MODEL || 'canopylabs/orpheus-arabic-saudi';
const VOICE = process.env.GROQ_TTS_VOICE || 'abdullah';
const START = Math.max(1, Number(process.env.START_N || 1));
const END = Math.max(START, Number(process.env.END_N || 50));
const OUT_DIR = path.resolve(process.env.OUT_DIR || 'public/audio/ar');
const DELAY_MS = Math.max(1500, Number(process.env.DELAY_MS || 4500)); // spaced to avoid rate limits
const MAX_CHARS = 185; // under Orpheus ~200 char limit

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function ensureDir(p) { await fs.mkdir(p, { recursive: true }); }

async function existsNonEmpty(file) {
  try { const st = await fs.stat(file); return st.size > 1024; } catch { return false; }
}

function chunkText(text) {
  const t = String(text || '').trim();
  if (t.length <= MAX_CHARS) return [t];
  const parts = [];
  let rest = t;
  while (rest.length > MAX_CHARS) {
    let cut = rest.lastIndexOf(' ', MAX_CHARS);
    if (cut < 40) cut = MAX_CHARS;
    parts.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) parts.push(rest);
  return parts;
}

async function groqTtsOnce(text, attempt = 1) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY is missing');
  const res = await fetch(API, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      input: text,
      voice: VOICE,
      response_format: 'wav',
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    const err = new Error(`Groq TTS HTTP ${res.status}: ${body.slice(0, 300)}`);
    err.status = res.status;
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const wait = 4000 * attempt;
      console.warn(`  retry ${attempt} after ${wait}ms (${res.status})`);
      await sleep(wait);
      return groqTtsOnce(text, attempt + 1);
    }
    throw err;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length <= 1024) throw new Error(`Audio too small (${buf.length} bytes)`);
  return buf;
}

async function generateOne(label, text, outFile, force = false) {
  if (!force && await existsNonEmpty(outFile)) {
    console.log(`SKIP ${label} -> ${path.basename(outFile)} (exists)`);
    return 'skipped';
  }
  const chunks = chunkText(text);
  if (chunks.length !== 1) {
    // For this use-case numbers are short; keep simple.
    console.log(`  note: ${label} split into ${chunks.length} chunks`);
  }
  // Single chunk expected; if ever multiple, just use the first valid (numbers are short).
  const buf = await groqTtsOnce(chunks[0]);
  await fs.writeFile(outFile, buf);
  console.log(`OK   ${label} -> ${path.basename(outFile)} (${buf.length} bytes)`);
  return 'ok';
}

async function main() {
  if (!process.env.GROQ_API_KEY) {
    console.error('ERROR: GROQ_API_KEY is missing.');
    console.error('Set it then re-run: $env:GROQ_API_KEY="..."; node scripts/generate-ar-number-audio.mjs');
    process.exit(2);
  }
  await ensureDir(OUT_DIR);
  console.log(`Groq TTS: model=${MODEL} voice=${VOICE}`);
  console.log(`Output: ${OUT_DIR}`);
  console.log(`Range: ${START}-${END} | delay=${DELAY_MS}ms`);
  console.log('');

  // "رقم" alone (optional asset; kept once for reuse/future composition)
  await generateOne('word', 'رقم', path.join(OUT_DIR, 'number.wav'));
  await sleep(DELAY_MS);

  let ok = 0, skipped = 0, failed = 0;
  for (let n = START; n <= END; n++) {
    const label = `n=${n}`;
    const text = `رقم ${n}، دورك الآن.`; // agreed phrase: "رقم <n>، دورك الآن."
    const out = path.join(OUT_DIR, `n-${n}.wav`);
    try {
      const r = await generateOne(label, text, out);
      if (r === 'ok') ok++; else skipped++;
    } catch (e) {
      failed++;
      console.error(`FAIL ${label}: ${e.message}`);
    }
    if (n < END) await sleep(DELAY_MS);
  }

  console.log('');
  console.log(`Done. ok=${ok} skipped=${skipped} failed=${failed} total=${END - START + 1}`);
  if (failed > 0) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });
