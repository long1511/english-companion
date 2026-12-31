import http from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import progressHandler from './api/progress.js';
import syncHandler from './api/sync.js';
import pairHandler from './api/pair.js';

const API_ROUTES = { '/api/progress': progressHandler, '/api/sync': syncHandler, '/api/pair': pairHandler };

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const COURSE_DIR = path.join(__dirname, 'NSTH-TOEICThầnTốcDànhChoNgườiMấtGốc');
const ATTACH_DIR = path.join(COURSE_DIR, 'Attachment');

const STATIC_FILES = {
  '/': 'index.html',
  '/app.js': 'app.js',
  '/skills.mjs': 'skills.mjs',
  '/curriculum.mjs': 'curriculum.mjs',
  '/videos.mjs': 'videos.mjs',
  '/lesson_quizzes.mjs': 'lesson_quizzes.mjs',
  '/mock_tests.mjs': 'mock_tests.mjs',
  '/corrections.mjs': 'corrections.mjs',
  '/vocab.mjs': 'vocab.mjs',
  '/vocab_bank.mjs': 'vocab_bank.mjs',
  '/ets_tests.mjs': 'ets_tests.mjs',
  '/couple.mjs': 'couple.mjs',
  '/couple_games.mjs': 'couple_games.mjs',
  '/links.mjs': 'links.mjs',
  '/style.css': 'style.css'
};

function safeJoin(baseDir, rawName, allowedExt) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawName);
  } catch {
    return null;
  }
  const base = path.basename(decoded);
  if (!base || base !== decoded || !base.toLowerCase().endsWith(allowedExt)) return null;
  const fullPath = path.resolve(baseDir, base);
  if (!fullPath.startsWith(path.resolve(baseDir) + path.sep)) return null;
  return fullPath;
}

async function serveMedia(req, res, filePath, contentType) {
  let info;
  try {
    info = await stat(filePath);
    if (!info.isFile()) {
      res.writeHead(404);
      return res.end('Not found');
    }
  } catch {
    res.writeHead(404);
    return res.end('Not found');
  }

  const total = info.size;
  const range = req.headers.range;
  const commonHeaders = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-store'
  };

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match) {
      res.writeHead(416, { 'Content-Range': `bytes */${total}` });
      return res.end();
    }
    const start = match[1] === '' ? Math.max(0, total - Number(match[2])) : Number(match[1]);
    const end = match[1] === '' ? total - 1 : match[2] === '' ? total - 1 : Math.min(total - 1, Number(match[2]));
    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
      res.writeHead(416, { 'Content-Range': `bytes */${total}` });
      return res.end();
    }
    res.writeHead(206, {
      ...commonHeaders,
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': end - start + 1
    });
    if (req.method === 'HEAD') return res.end();
    const stream = createReadStream(filePath, { start, end });
    stream.on('error', () => res.destroy());
    return stream.pipe(res);
  }

  res.writeHead(200, {
    ...commonHeaders,
    'Content-Length': total
  });
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(filePath);
  stream.on('error', () => res.destroy());
  stream.pipe(res);
}

http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;

  if (API_ROUTES[pathname]) {
    const parts = [];
    for await (const part of req) parts.push(part);
    const body = Buffer.concat(parts);
    const response = await API_ROUTES[pathname](new Request(`http://${req.headers.host}${req.url}`, {
      method: req.method,
      headers: req.headers,
      body: req.method === 'POST' ? body : undefined
    }));
    const headers = Object.fromEntries([...response.headers].filter(([k]) => k !== 'set-cookie'));
    const cookies = response.headers.getSetCookie();
    if (cookies.length) headers['set-cookie'] = cookies;
    res.writeHead(response.status, headers);
    return res.end(Buffer.from(await response.arrayBuffer()));
  }

  if (pathname.startsWith('/videos/')) {
    const filePath = safeJoin(COURSE_DIR, pathname.slice('/videos/'.length), '.mp4');
    if (!filePath) {
      res.writeHead(400);
      return res.end('Invalid video path');
    }
    return serveMedia(req, res, filePath, 'video/mp4');
  }

  if (pathname.startsWith('/attachments/')) {
    const filePath = safeJoin(ATTACH_DIR, pathname.slice('/attachments/'.length), '.pdf');
    if (!filePath) {
      res.writeHead(400);
      return res.end('Invalid attachment path');
    }
    return serveMedia(req, res, filePath, 'application/pdf');
  }

  const name = STATIC_FILES[pathname];
  if (!name) {
    res.writeHead(404);
    return res.end('Not found');
  }

  try {
    const data = await readFile(path.join(DIST_DIR, name));
    const contentType = /\.m?js$/.test(name)
      ? 'text/javascript; charset=utf-8'
      : name.endsWith('.css')
        ? 'text/css; charset=utf-8'
        : 'text/html; charset=utf-8';
    res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(500);
    res.end('Unable to load app');
  }
}).listen(3000, '127.0.0.1', () => console.log('English Companion: http://localhost:3000'));
