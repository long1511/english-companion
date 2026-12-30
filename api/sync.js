// Saves and restores a learner's progress by "learning code" (mã học), e.g. ABCD-2345.
// No email or password: the code is the key. Data lives in Upstash Redis, added to the
// Vercel project via Storage → Marketplace → Upstash (it sets the env vars below).
//
// POST /api/sync with JSON:
//   { action: 'create', data }        → { code }
//   { action: 'save', code, data }    → { ok } | 409 { data } when the server copy is newer | 404
//   { action: 'load', code }          → { data } | 404

export const config = { runtime: 'edge' };

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0, 1: easy for kids to copy
const CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{8}$/;
const MAX_BYTES = 300 * 1024;
const KEEP_SECONDS = 2 * 365 * 24 * 60 * 60; // renewed on every save and load
const LIMITS = { load: [20, 600], create: [10, 3600], save: [120, 600] }; // [requests, per seconds] per IP

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function redis(commands) {
  const res = await fetch(`${REDIS_URL}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands)
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  const out = await res.json();
  const failed = out.find(r => r.error);
  if (failed) throw new Error(failed.error);
  return out.map(r => r.result);
}

function newCode() {
  const bytes = crypto.getRandomValues(new Uint32Array(8));
  return Array.from(bytes, b => ALPHABET[b % ALPHABET.length]).join('');
}

export function normalizeCode(raw) {
  return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

async function rateLimited(req, action) {
  const ip = (req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'local').split(',')[0].trim();
  const [max, window] = LIMITS[action];
  const key = `rl:${action}:${ip}`;
  const [count] = await redis([['INCR', key], ['EXPIRE', key, window, 'NX']]);
  return count > max;
}

export default async function handler(req) {
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  const url = new URL(req.url);
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return json({ error: 'forbidden' }, 403);
  if (!(req.headers.get('content-type') || '').startsWith('application/json')) return json({ error: 'unsupported' }, 415);
  if (!REDIS_URL || !REDIS_TOKEN) return json({ error: 'not_configured' }, 503);

  const text = await req.text();
  if (text.length > MAX_BYTES) return json({ error: 'too_large' }, 413);
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }
  const { action } = body || {};
  if (!LIMITS[action]) return json({ error: 'invalid_action' }, 400);

  try {
    if (await rateLimited(req, action)) return json({ error: 'too_many_requests' }, 429);

    if (action === 'create') {
      if (!body.data || typeof body.data !== 'object') return json({ error: 'invalid_data' }, 400);
      for (let attempt = 0; attempt < 5; attempt++) {
        const code = newCode();
        const [ok] = await redis([['SET', `p:${code}`, JSON.stringify(body.data), 'EX', KEEP_SECONDS, 'NX']]);
        if (ok === 'OK') return json({ code });
      }
      return json({ error: 'try_again' }, 500);
    }

    const code = normalizeCode(body.code);
    if (!CODE_RE.test(code)) return json({ error: 'invalid_code' }, 400);
    const key = `p:${code}`;

    if (action === 'load') {
      const [raw] = await redis([['GET', key], ['EXPIRE', key, KEEP_SECONDS]]);
      if (!raw) return json({ error: 'not_found' }, 404);
      return json({ data: JSON.parse(raw) });
    }

    // save: never let an older copy (e.g. a second device that was offline) overwrite a newer one
    if (!body.data || typeof body.data !== 'object') return json({ error: 'invalid_data' }, 400);
    const [raw] = await redis([['GET', key]]);
    if (!raw) return json({ error: 'not_found' }, 404);
    const current = JSON.parse(raw);
    if ((current.savedAt || 0) > (body.data.savedAt || 0)) return json({ data: current }, 409);
    await redis([['SET', key, JSON.stringify(body.data), 'EX', KEEP_SECONDS, 'XX']]);
    return json({ ok: true });
  } catch {
    return json({ error: 'storage_unavailable' }, 502);
  }
}
