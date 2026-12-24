// Streams course videos from Google Drive through Vercel.
// Drive refuses cross-site <video> requests from the browser (403 + CORP same-site),
// so the browser plays /api/video?id=... and this edge function fetches Drive server-side.
import { COURSE_VIDEOS } from '../dist/videos.mjs';

export const config = { runtime: 'edge' };

const ALLOWED_IDS = new Set(COURSE_VIDEOS.map(v => v.driveId).filter(Boolean));
const CHUNK = 8 * 1024 * 1024; // serve open-ended ranges in 8 MB pieces to stay within edge limits
const PASS_HEADERS = ['content-length', 'content-range', 'accept-ranges', 'etag', 'last-modified'];

function boundedRange(rangeHeader) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(rangeHeader || 'bytes=0-');
  if (!m) return null;
  const start = Number(m[1]);
  const maxEnd = start + CHUNK - 1;
  const end = m[2] === '' ? maxEnd : Math.min(Number(m[2]), maxEnd);
  return `bytes=${start}-${end}`;
}

export default async function handler(req) {
  const id = new URL(req.url).searchParams.get('id');
  if (!id || !ALLOWED_IDS.has(id)) return new Response('Not found', { status: 404 });

  const range = boundedRange(req.headers.get('range'));
  if (!range) return new Response('Invalid range', { status: 416 });

  const upstream = await fetch(
    `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`,
    { headers: { Range: range }, redirect: 'follow' }
  );
  const type = upstream.headers.get('content-type') || '';
  if (!upstream.ok || !type.startsWith('video/')) {
    return new Response('Video source unavailable', { status: 502, headers: { 'cache-control': 'no-store' } });
  }

  const headers = new Headers({
    'content-type': 'video/mp4',
    'accept-ranges': 'bytes',
    // private: the shared CDN cache ignores the Range header and would serve the wrong byte range
    'cache-control': 'private, max-age=3600',
    vary: 'Range'
  });
  for (const h of PASS_HEADERS) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  return new Response(req.method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers });
}
