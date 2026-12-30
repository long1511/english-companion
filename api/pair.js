// "Học cùng nhau": two learners on different devices share a pair code and a couple streak.
// Data lives in the same Upstash Redis as /api/sync, under keys cp:<PAIRCODE>.
// Each member is identified by a secret memberId kept only on their own device;
// the partner never receives it. Pair codes are 6 easy-to-copy characters.
//
// POST /api/pair with JSON:
//   { action: 'create', profile }                    → { pairCode, memberId, state }
//   { action: 'join', pairCode, profile }            → { memberId, state } | 404 | 409 full
//   { action: 'sync', pairCode, memberId, profile }  → { state }   (also delivers & clears the inbox)
//   { action: 'send', pairCode, memberId, kind }     → { ok }      kind: 'heart' | 'nudge' | 'cheer'
//   { action: 'leave', pairCode, memberId }          → { ok }
//   { action: 'challenge', pairCode, memberId, game, words, seed, result } → { ok, id }   start a game for the partner
//   { action: 'answer', pairCode, memberId, challengeId, result }          → { ok }       partner's result
// profile = { name, emoji, days: { [dayNumber]: xp }, stats: { words, lessons, quizzes } }

export const config = { runtime: 'edge' };

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const PAIR_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{6}$/;
const MEMBER_RE = /^[A-Za-z0-9]{24}$/;
const EMOJIS = ['🐱', '🐶', '🐰', '🦊', '🐼', '🐨', '🐯', '🦁', '🐸', '🐧', '🦄', '🐻'];
const KINDS = ['heart', 'nudge', 'cheer'];
const KEEP_SECONDS = 400 * 24 * 60 * 60;
const MAX_DAYS = 400; // per member, enough for a long streak
const MAX_INBOX = 10;
const LIMITS = { create: [10, 3600], join: [30, 600], sync: [300, 600], send: [60, 600], leave: [20, 3600], challenge: [40, 600], answer: [60, 600] };
const GAMES = { quiz: 10, match: 6 }; // game → number of words
const WORD_ID_RE = /^[a-z]{3}[0-9a-z]{2}$/;
const MAX_CHALLENGES = 12;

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

const randomString = (len, alphabet) =>
  Array.from(crypto.getRandomValues(new Uint32Array(len)), b => alphabet[b % alphabet.length]).join('');

async function rateLimited(req, action) {
  const ip = (req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'local').split(',')[0].trim();
  const [max, window] = LIMITS[action];
  const key = `rl:pair:${action}:${ip}`;
  const [count] = await redis([['INCR', key], ['EXPIRE', key, window, 'NX']]);
  return count > max;
}

const int = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));

// Keep only safe, bounded fields from what the browser sends.
function cleanProfile(p, previous = {}) {
  const name = String(p?.name ?? previous.name ?? '').replace(/[<>]/g, '').trim().slice(0, 20) || 'Bạn học';
  const emoji = EMOJIS.includes(p?.emoji) ? p.emoji : previous.emoji || EMOJIS[0];
  const days = { ...(previous.days || {}) };
  for (const [k, v] of Object.entries(p?.days || {})) {
    const d = int(k, 1e6);
    if (d > 19000) days[d] = Math.max(days[d] || 0, int(v, 100000)); // xp only goes up within a day
  }
  const kept = Object.keys(days).map(Number).sort((a, b) => b - a).slice(0, MAX_DAYS);
  const stats = p?.stats || previous.stats || {};
  return {
    name,
    emoji,
    days: Object.fromEntries(kept.map(d => [d, days[d]])),
    stats: { words: int(stats.words, 100000), lessons: int(stats.lessons, 1000), quizzes: int(stats.quizzes, 100000) },
    inbox: previous.inbox || [],
    updatedAt: Date.now()
  };
}

function publicState(pairCode, pair, memberId) {
  return {
    pairCode,
    members: Object.entries(pair.members).map(([id, m]) => ({
      me: id === memberId,
      name: m.name,
      emoji: m.emoji,
      days: m.days,
      stats: m.stats,
      updatedAt: m.updatedAt
    })),
    // Results are stored by secret memberId; only a "me" flag and the public profile go out.
    challenges: (pair.challenges || []).map(c => ({
      id: c.id,
      game: c.game,
      words: c.words,
      seed: c.seed,
      byMe: c.by === memberId,
      byName: pair.members[c.by]?.name || c.byName,
      createdAt: c.createdAt,
      results: Object.entries(c.results || {}).map(([id, r]) => ({
        me: id === memberId,
        name: pair.members[id]?.name || r.name,
        emoji: pair.members[id]?.emoji || r.emoji,
        score: r.score,
        total: r.total,
        timeMs: r.timeMs
      }))
    }))
  };
}

function cleanResult(r, game, name, emoji) {
  return { score: int(r?.score, GAMES[game]), total: GAMES[game], timeMs: int(r?.timeMs, 3600000), name, emoji, at: Date.now() };
}

export default async function handler(req) {
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  const url = new URL(req.url);
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return json({ error: 'forbidden' }, 403);
  if (!(req.headers.get('content-type') || '').startsWith('application/json')) return json({ error: 'unsupported' }, 415);
  if (!REDIS_URL || !REDIS_TOKEN) return json({ error: 'not_configured' }, 503);

  const text = await req.text();
  if (text.length > 64 * 1024) return json({ error: 'too_large' }, 413);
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
      const memberId = randomString(24, ALPHABET + 'abcdefghijkmnpqrstuvwxyz');
      const pair = { createdAt: Date.now(), members: { [memberId]: cleanProfile(body.profile) } };
      for (let attempt = 0; attempt < 5; attempt++) {
        const pairCode = randomString(6, ALPHABET);
        const [ok] = await redis([['SET', `cp:${pairCode}`, JSON.stringify(pair), 'EX', KEEP_SECONDS, 'NX']]);
        if (ok === 'OK') return json({ pairCode, memberId, state: publicState(pairCode, pair, memberId) });
      }
      return json({ error: 'try_again' }, 500);
    }

    const pairCode = String(body.pairCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!PAIR_RE.test(pairCode)) return json({ error: 'invalid_code' }, 400);
    const key = `cp:${pairCode}`;
    const [raw] = await redis([['GET', key]]);
    if (!raw) return json({ error: 'not_found' }, 404);
    const pair = JSON.parse(raw);
    const store = () => redis([['SET', key, JSON.stringify(pair), 'EX', KEEP_SECONDS]]);

    if (action === 'join') {
      if (Object.keys(pair.members).length >= 2) return json({ error: 'full' }, 409);
      const memberId = randomString(24, ALPHABET + 'abcdefghijkmnpqrstuvwxyz');
      pair.members[memberId] = cleanProfile(body.profile);
      for (const [id, m] of Object.entries(pair.members)) {
        if (id !== memberId) m.inbox = [...(m.inbox || []), { kind: 'joined', from: pair.members[memberId].name, at: Date.now() }].slice(-MAX_INBOX);
      }
      await store();
      return json({ memberId, state: publicState(pairCode, pair, memberId) });
    }

    const memberId = String(body.memberId || '');
    if (!MEMBER_RE.test(memberId) || !pair.members[memberId]) return json({ error: 'not_member' }, 403);
    const me = pair.members[memberId];

    if (action === 'sync') {
      const inbox = me.inbox || [];
      pair.members[memberId] = { ...cleanProfile(body.profile, me), inbox: [] };
      await store();
      return json({ state: publicState(pairCode, pair, memberId), inbox });
    }

    if (action === 'send') {
      if (!KINDS.includes(body.kind)) return json({ error: 'invalid_kind' }, 400);
      const partners = Object.entries(pair.members).filter(([id]) => id !== memberId);
      if (!partners.length) return json({ error: 'no_partner' }, 409);
      for (const [, m] of partners) m.inbox = [...(m.inbox || []), { kind: body.kind, from: me.name, at: Date.now() }].slice(-MAX_INBOX);
      await store();
      return json({ ok: true });
    }

    if (action === 'challenge') {
      const { game } = body;
      const words = Array.isArray(body.words) ? body.words.map(String) : [];
      if (!GAMES[game] || words.length !== GAMES[game] || !words.every(w => WORD_ID_RE.test(w)) || new Set(words).size !== words.length) {
        return json({ error: 'invalid_game' }, 400);
      }
      const id = randomString(8, ALPHABET);
      pair.challenges = [
        ...(pair.challenges || []),
        {
          id, game, words, seed: int(body.seed, 2 ** 31), by: memberId, byName: me.name, createdAt: Date.now(),
          results: { [memberId]: cleanResult(body.result, game, me.name, me.emoji) }
        }
      ].slice(-MAX_CHALLENGES);
      for (const [pid, m] of Object.entries(pair.members)) {
        if (pid !== memberId) m.inbox = [...(m.inbox || []), { kind: 'challenge', from: me.name, at: Date.now() }].slice(-MAX_INBOX);
      }
      await store();
      return json({ ok: true, id, state: publicState(pairCode, pair, memberId) });
    }

    if (action === 'answer') {
      const c = (pair.challenges || []).find(x => x.id === String(body.challengeId || ''));
      if (!c) return json({ error: 'challenge_not_found' }, 404);
      if (c.results?.[memberId]) return json({ error: 'already_played' }, 409);
      c.results = { ...(c.results || {}), [memberId]: cleanResult(body.result, c.game, me.name, me.emoji) };
      const creator = pair.members[c.by];
      if (creator && c.by !== memberId) creator.inbox = [...(creator.inbox || []), { kind: 'answered', from: me.name, at: Date.now() }].slice(-MAX_INBOX);
      await store();
      return json({ ok: true, state: publicState(pairCode, pair, memberId) });
    }

    // leave
    delete pair.members[memberId];
    if (Object.keys(pair.members).length) await store();
    else await redis([['DEL', key]]);
    return json({ ok: true });
  } catch {
    return json({ error: 'storage_unavailable' }, 502);
  }
}
