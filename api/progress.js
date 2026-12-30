// Re-issues the progress backup cookies from the server.
// Safari caps cookies written by JavaScript (document.cookie) at 7 days, but cookies set by
// the site's own server via Set-Cookie keep their full expiry. The browser already holds the
// data; it posts the cookie chunks here and gets them back as server-set cookies.
// Nothing is stored on the server.

export const config = { runtime: 'edge' };

const COOKIE_KEY = 'ec';
const MAX_CHUNKS = 6;
const MAX_CHUNK_LEN = 3800;
const MAX_AGE = 400 * 24 * 60 * 60; // 400 days: the longest browsers allow
const CHUNK_RE = /^[A-Za-z0-9%\-_.!~*'()]*$/; // exactly the characters encodeURIComponent outputs

const noStore = { 'cache-control': 'no-store' };

export default async function handler(req) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: noStore });

  // Only accept JSON from our own pages: cross-site forms cannot send it, so other sites
  // cannot overwrite a child's progress.
  const url = new URL(req.url);
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return new Response('Forbidden', { status: 403, headers: noStore });
  if (!(req.headers.get('content-type') || '').startsWith('application/json')) {
    return new Response('Unsupported media type', { status: 415, headers: noStore });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid JSON', { status: 400, headers: noStore });
  }
  const chunks = body?.chunks;
  if (
    !Array.isArray(chunks) || !chunks.length || chunks.length > MAX_CHUNKS ||
    !chunks.every(c => typeof c === 'string' && c.length <= MAX_CHUNK_LEN && CHUNK_RE.test(c))
  ) {
    return new Response('Invalid progress data', { status: 400, headers: noStore });
  }

  const secure = url.protocol === 'https:' ? '; Secure' : '';
  const cookie = (name, value, maxAge) => `${name}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
  const headers = new Headers(noStore);
  chunks.forEach((c, i) => headers.append('set-cookie', cookie(`${COOKIE_KEY}_${i}`, c, MAX_AGE)));
  for (let i = chunks.length; i < MAX_CHUNKS; i++) headers.append('set-cookie', cookie(`${COOKIE_KEY}_${i}`, '', 0));
  headers.append('set-cookie', cookie(`${COOKIE_KEY}_n`, chunks.length, MAX_AGE));
  return new Response(null, { status: 204, headers });
}
