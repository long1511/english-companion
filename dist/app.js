import { checkSentence } from './corrections.mjs';
import { renderCourse, renderSkill, studySummary, roadmapMarkup } from './skills.mjs';
import { renderCouple, coupleSync, trackXp } from './couple.mjs';

const topics = [
  'Giới thiệu bản thân', 'Một ngày của bạn', 'Cuối tuần vừa rồi', 'Gọi món tại quán cà phê',
  'Mua sắm quần áo', 'Hỏi đường', 'Đặt phòng khách sạn', 'Làm quen đồng nghiệp',
  'Sở thích và đam mê', 'Lên kế hoạch du lịch', 'Mô tả một trải nghiệm', 'Hẹn gặp bạn bè',
  'Xin thêm thời gian sửa bug', 'Báo cáo tiến độ', 'Hỏi rõ yêu cầu', 'Đề xuất một ý tưởng',
  'Giải quyết hiểu lầm', 'Đưa ra lời khuyên', 'Bày tỏ sự bất đồng', 'Thuyết phục đồng nghiệp'
];

const questions = [
  'Tell me a little about yourself.',
  'What does a typical day look like for you?',
  'What did you do last weekend?',
  'Hi! What would you like to order?',
  'Hello! What are you looking for today?',
  'Hi! Where would you like to go?',
  'Welcome! Do you have a reservation?',
  'Hi, I’m Alex. What do you do here?',
  'What do you enjoy doing in your free time?',
  'Where would you like to travel?',
  'Tell me about a memorable experience.',
  'When would you like to meet up?',
  'How is the bug fix going? Will it be ready today?',
  'How is your project going?',
  'What would you like to clarify about the task?',
  'What idea would you like to share?',
  'I think we misunderstood each other. What did you mean?',
  'I’m feeling overwhelmed at work. What would you suggest?',
  'I think we should release today. What do you think?',
  'Why should we choose your approach?'
];

// Long-term backup in cookies. One cookie holds ~4KB, so the JSON is split into chunks.
// Total size is capped so request headers stay small; long histories keep only their latest entries.
const COOKIE_KEY = 'ec';
const COOKIE_CHUNK = 3800;
const COOKIE_MAX_CHUNKS = 6;
const COOKIE_MAX_AGE = 400 * 24 * 60 * 60; // 400 days: the longest browsers allow; renewed on every save

function readCookies() {
  const out = {};
  for (const part of document.cookie.split('; ')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i)] = part.slice(i + 1);
  }
  return out;
}

function writeCookie(name, value, maxAge) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

function loadFromCookie() {
  try {
    const jar = readCookies();
    const count = Number(jar[`${COOKIE_KEY}_n`]);
    if (!count) return null;
    let raw = '';
    for (let i = 0; i < count; i++) {
      if (jar[`${COOKIE_KEY}_${i}`] === undefined) return null;
      raw += jar[`${COOKIE_KEY}_${i}`];
    }
    return JSON.parse(decodeURIComponent(raw));
  } catch {
    return null;
  }
}

function saveToCookie(obj) {
  const copy = { ...obj };
  const listKeys = ['history', 'studyHistory', 'knownWords', 'watchedVideos'];
  let encoded = encodeURIComponent(JSON.stringify(copy));
  // Too big: drop the oldest entries of the longest list until it fits.
  while (encoded.length > COOKIE_CHUNK * COOKIE_MAX_CHUNKS) {
    const key = listKeys
      .filter(k => Array.isArray(copy[k]) && copy[k].length)
      .sort((a, b) => copy[b].length - copy[a].length)[0];
    if (!key) return false;
    copy[key] = copy[key].slice(Math.ceil(copy[key].length / 4));
    encoded = encodeURIComponent(JSON.stringify(copy));
  }
  const chunks = encoded.match(new RegExp(`.{1,${COOKIE_CHUNK}}`, 'g')) || [''];
  const oldCount = Number(readCookies()[`${COOKIE_KEY}_n`]) || 0;
  chunks.forEach((c, i) => writeCookie(`${COOKIE_KEY}_${i}`, c, COOKIE_MAX_AGE));
  for (let i = chunks.length; i < oldCount; i++) writeCookie(`${COOKIE_KEY}_${i}`, '', 0);
  writeCookie(`${COOKIE_KEY}_n`, chunks.length, COOKIE_MAX_AGE);
  syncCookieFromServer(chunks);
  return readCookies()[`${COOKIE_KEY}_n`] === String(chunks.length);
}

// Safari keeps cookies written by JavaScript for only 7 days. Sending the chunks to
// /api/progress makes the server set the same cookies, which keep the full 400 days.
// Debounced so quick successive saves send a single request.
let cookieSyncTimer = null;
let lastSyncedChunks = '';
function syncCookieFromServer(chunks) {
  const payload = JSON.stringify({ chunks });
  if (payload === lastSyncedChunks) return;
  clearTimeout(cookieSyncTimer);
  cookieSyncTimer = setTimeout(() => {
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      credentials: 'same-origin',
      keepalive: payload.length < 60000
    }).then(r => { if (r.ok) lastSyncedChunks = payload; }).catch(() => {});
  }, 1500);
}

let stored;
try {
  stored = JSON.parse(localStorage.getItem('companion-local'));
} catch {}
const cookieStored = loadFromCookie();
// Use whichever copy was saved most recently (localStorage may have been wiped, or be older).
if (cookieStored && (!stored || (cookieStored.savedAt || 0) > (stored.savedAt || 0))) {
  stored = cookieStored;
}

const data = {
  name: 'Bạn',
  stage: 'stage-1',
  targetScore: '650',
  duration: '30',
  history: [],
  studyHistory: [],
  knownWords: [],
  watchedVideos: [],
  lastVideoNum: 1,
  ...stored
};

const MAIN_PAGES = ['home', 'vocab', 'couple', 'mock', 'speaking', 'topics', 'progress', 'settings'];
let page = MAIN_PAGES.includes(data.lastPage) ? data.lastPage : 'home';

// Ask the browser not to evict our saved progress (best effort; ignored where unsupported).
try { navigator.storage?.persist?.(); } catch {}

// In-app browsers (Zalo, Facebook, Messenger, Instagram, TikTok) often wipe saved data between visits.
const IN_APP_BROWSER = /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|TikTok|musical_ly|Line\//i.test(navigator.userAgent);
let storageWorks = true;
try {
  localStorage.setItem('companion-probe', '1');
  localStorage.removeItem('companion-probe');
} catch {
  storageWorks = navigator.cookieEnabled;
}
let session = null;
let recognition = null;
let slow = false;
let captions = true;

const app = document.querySelector('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function save() {
  data.savedAt = Date.now();
  trackXp(data); // daily XP for the couple streak
  persistLocal();
  scheduleCloudPush();
  if (data.couple?.memberId) coupleSync(data, save).catch(() => {});
}

// ---------- Cloud sync by learning code (mã học) ----------
// Progress is also kept on the server under a short code, so it survives cleared browsers
// and can be opened on another device by typing the code in Settings.
const startupSavedAt = data.savedAt || 0;
let cloudReady = !data.syncCode; // with a code, pull the server copy before pushing anything
let cloudTimer = null;
let cloudBusy = false;
let cloudOff = false; // server not set up yet (503): stay silent and keep working offline

const formatCode = c => (c ? `${c.slice(0, 4)}-${c.slice(4)}` : '');

async function cloud(body) {
  const res = await fetch('/api/sync', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'same-origin'
  });
  if (res.status === 503) cloudOff = true;
  const json = await res.json().catch(() => ({}));
  return { status: res.status, ...json };
}

// Replace local progress with a server copy (keeps the same object, renderers hold a reference).
function adoptCloud(serverData, code) {
  for (const k of Object.keys(data)) delete data[k];
  Object.assign(data, serverData, { syncCode: code });
  persistLocal();
}

async function cloudPull() {
  const r = await cloud({ action: 'load', code: data.syncCode });
  if (r.status === 200 && r.data) {
    cloudReady = true;
    if ((r.data.savedAt || 0) > startupSavedAt) {
      adoptCloud(r.data, data.syncCode);
      page = MAIN_PAGES.includes(data.lastPage) ? data.lastPage : page;
      render();
    } else if ((data.savedAt || 0) > (r.data.savedAt || 0)) {
      scheduleCloudPush();
    }
  } else if (r.status === 404) {
    // Code no longer on the server: make a fresh one from this device's progress.
    delete data.syncCode;
    cloudReady = true;
    scheduleCloudPush();
  }
}

function scheduleCloudPush() {
  if (cloudOff) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(cloudPush, 2500);
}

async function cloudPush() {
  if (cloudOff) return;
  if (cloudBusy) return scheduleCloudPush();
  cloudBusy = true;
  try {
    if (!cloudReady) return await cloudPull();
    if (!data.syncCode) {
      const r = await cloud({ action: 'create', data });
      if (r.status === 200 && r.code) {
        data.syncCode = r.code;
        data.codeNoticeShown = false;
        persistLocal();
        showCodeNotice();
      }
      return;
    }
    const r = await cloud({ action: 'save', code: data.syncCode, data });
    if (r.status === 409 && r.data) {
      adoptCloud(r.data, data.syncCode);
      render();
    } else if (r.status === 404) {
      delete data.syncCode;
      scheduleCloudPush();
    }
  } catch {
    // offline: the next save tries again
  } finally {
    cloudBusy = false;
  }
}

function showCodeNotice() {
  if (!data.syncCode || data.codeNoticeShown || document.querySelector('.code-notice')) return;
  document.querySelector('nav')?.insertAdjacentHTML('afterend', `
    <div class="code-notice storage-notice"><div class="hint" role="note">
      🎒 <strong>Mã học của bạn: <span class="sync-code">${esc(formatCode(data.syncCode))}</span></strong><br>
      Nhờ bố mẹ ghi lại mã này nhé! Đổi máy hay lỡ xoá trình duyệt thì vào <strong>Cài đặt</strong> nhập mã là học tiếp được.
      <div class="row" style="margin-top:10px"><button type="button" id="code-ok">Đã ghi lại ✅</button></div>
    </div></div>`);
  document.querySelector('#code-ok').onclick = () => {
    data.codeNoticeShown = true;
    persistLocal();
    document.querySelector('.code-notice')?.remove();
  };
}

function persistLocal() {
  let ok = false;
  try {
    localStorage.setItem('companion-local', JSON.stringify(data));
    ok = true;
  } catch {}
  try {
    if (saveToCookie(data)) ok = true;
  } catch {}
  if (!ok) {
    if (!save.warned) alert('Trình duyệt không cho lưu dữ liệu. Hãy mở trang bằng Safari hoặc Chrome (không dùng tab ẩn danh).');
    save.warned = true;
  }
}

function storageNotice() {
  if (!IN_APP_BROWSER && storageWorks) return '';
  return `<div class="hint" role="note"><strong>⚠️ Bài làm có thể không được lưu ở đây.</strong> Bạn đang mở trong ${IN_APP_BROWSER ? 'ứng dụng (Zalo/Facebook…)' : 'chế độ không lưu dữ liệu'}. Hãy bấm <strong>⋯</strong> → <strong>Mở bằng trình duyệt</strong> (Safari/Chrome) để giữ tiến độ học.</div>`;
}

function speak(text, rateOverride) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rateOverride ?? (slow ? 0.75 : 1);
  speechSynthesis.speak(u);
}

function speakSequence(segments, rateOverride) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const rate = rateOverride ?? 0.85;
  for (const seg of segments) {
    const u = new SpeechSynthesisUtterance(seg.text);
    u.lang = 'en-US';
    u.rate = rate;
    if (seg.pitch) u.pitch = seg.pitch;
    speechSynthesis.speak(u);
  }
}

function renderHome() {
  renderCourse({ app, data, save, esc, speak, speakSequence });
}

function renderProgress() {
  const summary = studySummary(data);
  const studyItems = (data.studyHistory || []).slice().reverse();
  const speakingItems = (data.history || []).slice().reverse();

  app.innerHTML += `
    <h1>Bạn đã tiến bộ rất nhiều! 🏆</h1>
    <p>Xem lại những bài đã làm. Câu nào sai thì đọc lời giải thích và thử lại nhé – sai là cách để học! 🌟</p>
    <div class="skill-grid">
      ${summary.map(s => `
        <div class="card">
          <h3>${esc(s.label)}</h3>
          <p class="stats" style="margin:8px 0">${s.count}</p>
          <p class="muted">${s.extra ? esc(s.extra) : 'lượt luyện đã lưu'}</p>
        </div>
      `).join('')}
    </div>

    ${roadmapMarkup(data, esc)}

    <h2 class="section">Kết quả Lấy gốc, Listening &amp; Reading</h2>
    ${studyItems.length ? studyItems.map(h => `
      <div class="card section">
        <span class="eyebrow">${esc(h.skill)} · ${new Date(h.at).toLocaleDateString('vi-VN')}</span>
        <h3>${esc(h.title)}</h3>
        <p>${h.score}/${h.total} câu đúng${h.revealed ? ' · Đã mở transcript' : ''}</p>
      </div>
    `).join('') : '<div class="card empty">Chưa có bài Ngữ pháp, Listening hoặc Reading nào được lưu.</div>'}

    <h2 class="section">Lịch sử Speaking bổ trợ &amp; Sửa lỗi</h2>
    ${speakingItems.length ? speakingItems.map(h => {
      const feedback = h.messages.filter(m => m.feedback?.explanations.length);
      return `
        <div class="card section">
          <span class="eyebrow">${new Date(h.at).toLocaleDateString('vi-VN')}</span>
          <h3>${esc(topics[h.topic])}</h3>
          <p>${h.turns} lượt trả lời · ${h.hints} lần dùng gợi ý</p>
          <details>
            <summary>Xem hội thoại</summary>
            ${h.messages.map(m => `<p><strong>${m.role === 'user' ? 'Bạn' : 'Alex'}:</strong> ${esc(m.text)}</p>`).join('')}
          </details>
          ${feedback.length ? `<details><summary>Ôn lại ${feedback.length} câu có gợi ý sửa</summary>${feedback.map(m => feedbackMarkup(m.feedback)).join('')}</details>` : ''}
        </div>
      `;
    }).join('') : '<div class="card empty">Chưa có buổi Speaking bổ trợ nào.</div>'}
  `;
}

function renderSettings() {
  app.innerHTML += `
    <h1>Cài đặt ⚙️</h1>
    <form id="settings">
      <label>Tên của bạn
        <input name="name" value="${esc(data.name)}" maxlength="40" required>
      </label>
      <label>Mục tiêu điểm TOEIC
        <select name="targetScore">
          ${['450', '550', '650'].map(v => `<option value="${v}" ${v === String(data.targetScore) ? 'selected' : ''}>${v} điểm</option>`).join('')}
        </select>
      </label>
      <label>Thời lượng học mỗi ngày
        <select name="duration">
          ${[15, 30, 45, 60].map(v => `<option value="${v}" ${String(v) === String(data.duration) ? 'selected' : ''}>${v} phút</option>`).join('')}
        </select>
      </label>
      <button class="primary section" type="submit">Lưu thiết lập</button>
      <p id="saved" role="status"></p>
    </form>
    <div class="card section">
      <h2>Mã học của bạn 🎒</h2>
      ${data.syncCode
        ? `<p>Tiến độ học được cất an toàn theo mã này. Đổi máy hay lỡ xoá trình duyệt thì nhập lại mã là học tiếp được.</p>
           <p class="sync-code">${esc(formatCode(data.syncCode))}</p>
           <button type="button" id="copy-code">📋 Sao chép mã</button>`
        : `<p class="muted">${cloudOff ? 'Chưa bật lưu trữ trên máy chủ, tiến độ chỉ lưu ở trình duyệt này.' : 'Mã học sẽ được tạo sau khi bạn làm bài đầu tiên.'}</p>`}
      <form id="restore" class="section">
        <label>Đã có mã học ở máy khác? Nhập vào đây
          <input name="code" placeholder="VD: ABCD-2345" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" required>
        </label>
        <button class="primary" type="submit">Mở tiến độ</button>
        <p id="restore-msg" role="status"></p>
      </form>
    </div>
    <div class="card section">
      <h2>Dữ liệu của bạn</h2>
      <p>Lịch sử bài làm, từ vựng đã thuộc và hội thoại lưu tại trình duyệt này và trên máy chủ theo mã học (không cần email hay mật khẩu). App không lưu bản ghi âm.</p>
      <button id="clear">Xóa toàn bộ lịch sử học</button>
    </div>
  `;
  document.querySelector('#settings').onsubmit = e => {
    e.preventDefault();
    Object.assign(data, Object.fromEntries(new FormData(e.target)));
    save();
    document.querySelector('#saved').textContent = 'Đã lưu thiết lập lộ trình TOEIC.';
  };
  const copyBtn = document.querySelector('#copy-code');
  if (copyBtn) copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(formatCode(data.syncCode));
      copyBtn.textContent = '✅ Đã sao chép';
    } catch {
      copyBtn.textContent = 'Hãy ghi mã ra giấy nhé';
    }
  };
  document.querySelector('#restore').onsubmit = async e => {
    e.preventDefault();
    const msg = document.querySelector('#restore-msg');
    const code = String(new FormData(e.target).get('code')).toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 8) {
      msg.textContent = 'Mã học có 8 ký tự, ví dụ ABCD-2345. Bạn kiểm tra lại nhé!';
      return;
    }
    if (code === data.syncCode) {
      msg.textContent = 'Đây chính là mã của máy này rồi 😊';
      return;
    }
    msg.textContent = 'Đang tìm tiến độ…';
    try {
      const r = await cloud({ action: 'load', code });
      if (r.status === 200 && r.data) {
        if (!confirm(`Thay tiến độ trên máy này bằng tiến độ của mã ${formatCode(code)}?`)) {
          msg.textContent = '';
          return;
        }
        adoptCloud(r.data, code);
        data.codeNoticeShown = true;
        persistLocal();
        cloudReady = true;
        document.querySelector('.code-notice')?.remove();
        render();
        document.querySelector('#restore-msg').textContent = '🎉 Đã mở tiến độ! Học tiếp thôi nào.';
      } else if (r.status === 404 || r.status === 400) {
        msg.textContent = 'Không tìm thấy mã này. Bạn kiểm tra lại từng chữ nhé!';
      } else if (r.status === 429) {
        msg.textContent = 'Bạn thử nhiều lần quá rồi, đợi khoảng 10 phút rồi thử lại nhé.';
      } else {
        msg.textContent = 'Chưa kết nối được máy chủ. Thử lại sau nhé!';
      }
    } catch {
      msg.textContent = 'Không có mạng. Kết nối Internet rồi thử lại nhé!';
    }
  };
  document.querySelector('#clear').onclick = () => {
    if (confirm('Xóa toàn bộ kết quả Lấy gốc, Listening, Reading, từ vựng đã thuộc và lịch sử Speaking?')) {
      data.history = [];
      data.studyHistory = [];
      data.knownWords = [];
      data.vocabSrs = '';
      delete data.vocabDaily;
      data.watchedVideos = [];
      data.lastVideoNum = 1;
      data.quizState = {};
      data.videoPos = {};
      delete data.mockProgress;
      save();
      render();
    }
  };
}

function render() {
  document.querySelectorAll('nav button[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  // Show the current page on the mobile menu button, e.g. "☰ 📚 Từ vựng".
  const current = document.querySelector(`nav button[data-page="${page}"]`);
  const label = document.querySelector('.menu-toggle-label');
  if (label) label.textContent = current ? current.textContent.replace(/\s*\(.*\)\s*$/, '').replace(/🔥\d+/, '').trim() : 'Menu';
  if (MAIN_PAGES.includes(page) && data.lastPage !== page) {
    data.lastPage = page;
    save();
  }
  app.innerHTML = `<div class="top"><span>GIÁO TRÌNH TOEIC ${esc(data.targetScore || '650')}</span><span class="pill">✦ ${data.duration} phút / ngày</span></div>`;

  if (page === 'home') renderHome();
  else if (page === 'topics') {
    app.innerHTML += `<h1>Trò chuyện cùng Alex 💬</h1><p>Chọn một chủ đề rồi trả lời bằng tiếng Anh. Không sợ sai – cứ thử nhé!</p><div class="grid">${topics.map((_, i) => topicCard(i)).join('')}</div>`;
  } else if (page === 'chat') {
    app.innerHTML += `<span class="eyebrow">SPEAKING BỔ TRỢ CÙNG ALEX</span><h1>${esc(topics[session.topic])}</h1><p>Mục tiêu cho người mất gốc: nói 1–2 câu đơn rõ chủ ngữ &amp; động từ, sau đó mở rộng với "because...".</p><div class="card"><div class="row"><span class="pill">Alex · English companion</span><button id="captions">${captions ? 'Ẩn' : 'Hiện'} phụ đề</button><button id="speed">${slow ? '0.75×' : '1×'} tốc độ</button><button id="replay">↻ Nghe lại</button></div><div class="chat" aria-live="polite">${session.messages.map(m => `<div class="bubble ${m.role}">${m.role === 'user' || captions ? esc(m.text) : '♫ Alex đang nói — bấm nghe lại để nghe.'}</div>`).join('')}</div><label for="draft">Lời của bạn — có thể sửa trước khi gửi</label><textarea id="draft" placeholder="Nói bằng micro hoặc nhập câu trả lời tiếng Anh…"></textarea><p id="status" role="status" class="muted">Micro tùy thuộc hỗ trợ của trình duyệt.</p><div class="row"><button id="mic" class="mic">◉ Giữ để nói</button><button id="send" class="primary">Gửi câu trả lời ↗</button><button id="hint">Tôi bị bí</button><button id="translate">Gợi ý tiếng Việt</button></div><div id="help"></div></div><div class="row section"><button id="finish">Kết thúc &amp; lưu buổi học</button><span class="muted">${session.messages.filter(m => m.role === 'user').length} lượt trả lời</span></div>`;
    bindChat();
    showCorrections();
  } else if (page === 'progress') {
    renderProgress();
  } else if (page === 'settings') {
    renderSettings();
  } else if (page === 'couple') {
    renderCouple({ app, data, save, esc, speak });
  } else {
    renderSkill({ page, app, data, save, esc, speak, speakSequence, start });
  }

  app.querySelectorAll('[data-route]').forEach(b => {
    b.onclick = () => {
      window.speechSynthesis?.cancel();
      page = b.dataset.route;
      render();
    };
  });
  app.querySelectorAll('[data-start]').forEach(b => {
    b.onclick = () => start(Number(b.dataset.start));
  });
}

function feedbackMarkup(f) {
  return `<div class="correction"><strong>Gợi ý sửa câu</strong><p>Bạn đã nói: <q>${esc(f.original)}</q></p><p>Cách sửa đề xuất: <strong>${esc(f.corrected)}</strong></p><ul>${f.explanations.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}

function showCorrections() {
  const user = session.messages.filter(m => m.role === 'user').at(-1);
  if (!user) return;
  user.feedback ??= checkSentence(user.text);
  const f = user.feedback;
  const panel = document.createElement('section');
  panel.className = 'card section';
  panel.setAttribute('aria-live', 'polite');
  panel.innerHTML = `<h2>Sửa câu &amp; luyện lại</h2><p class="muted">Kiểm tra miễn phí trên máy bằng quy tắc cho một số lỗi phổ biến.</p>${f.explanations.length ? feedbackMarkup(f) : '<p>Chưa phát hiện lỗi thuộc bộ quy tắc hiện có. Điều này không có nghĩa câu đã hoàn toàn đúng.</p>'}${f.explanations.length ? '<div class="row"><button id="hear-correction">▶ Nghe câu sửa</button><button id="practice-correction">Luyện nói lại</button></div><p id="practice-status" role="status"></p>' : ''}`;
  document.querySelector('.card').after(panel);
  if (f.explanations.length) {
    document.querySelector('#hear-correction').onclick = () => speak(f.corrected);
    document.querySelector('#practice-correction').onclick = () => {
      window.speechSynthesis?.cancel();
      const draft = document.querySelector('#draft');
      draft.value = '';
      draft.focus();
      draft.placeholder = 'Nói lại bằng micro hoặc gõ câu bạn vừa sửa…';
      const send = document.querySelector('#send');
      send.textContent = 'Kiểm tra câu luyện lại';
      document.querySelector('#practice-status').textContent = 'Giữ nút micro để nói lại, kiểm tra bản chép lời rồi bấm Kiểm tra câu luyện lại.';
      send.onclick = () => {
        const text = draft.value.trim();
        if (!text) return;
        const retry = checkSentence(text);
        user.practice ??= [];
        user.practice.push({ text, feedback: retry });
        const norm = s => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
        document.querySelector('#practice-status').textContent =
          norm(text) === norm(f.corrected)
            ? 'Bạn đã nói lại đúng câu mẫu (theo bản chép lời).'
            : retry.explanations.length
              ? `Gợi ý: ${retry.corrected}. ${retry.explanations.join(' ')}`
              : 'Chưa phát hiện lỗi thuộc bộ quy tắc. Câu này khác mẫu; app chưa đánh giá được ý nghĩa hay phát âm.';
        const resume = document.createElement('button');
        resume.textContent = 'Tiếp tục hội thoại';
        resume.onclick = () => render();
        document.querySelector('#practice-status').append(' ', resume);
      };
    };
  }
}

function topicCard(i) {
  return `<div class="card topic"><span class="eyebrow">${String(i + 1).padStart(2, '0')} / ${i < 12 ? 'EVERYDAY ENGLISH' : 'AT WORK'}</span><h3>${topics[i]}</h3><p>${esc(questions[i])}</p><button data-start="${i}">Luyện tình huống &nbsp; →</button></div>`;
}

function start(i) {
  session = { topic: i, messages: [{ role: 'assistant', text: questions[i] }], hints: 0 };
  page = 'chat';
  render();
  speak(questions[i]);
}

function bindChat() {
  const draft = document.querySelector('#draft');
  const status = document.querySelector('#status');
  document.querySelector('#send').onclick = () => {
    const text = draft.value.trim();
    if (!text) return;
    session.messages.push({ role: 'user', text });
    const n = session.messages.filter(m => m.role === 'user').length;
    const replies = [
      'Could you tell me a little more about that?',
      'What happened next, or what would you like to happen?',
      'How do you feel about that?',
      'What would you like to ask me about this situation?',
      'Can you explain your main idea in a different way?'
    ];
    const reply = replies[(n - 1) % replies.length];
    session.messages.push({ role: 'assistant', text: reply });
    render();
    speak(reply);
  };
  document.querySelector('#replay').onclick = () => speak(session.messages.filter(m => m.role === 'assistant').at(-1).text);
  document.querySelector('#speed').onclick = e => {
    slow = !slow;
    e.target.textContent = slow ? '0.75× tốc độ' : '1× tốc độ';
  };
  document.querySelector('#captions').onclick = () => {
    captions = !captions;
    const text = draft.value;
    render();
    document.querySelector('#draft').value = text;
  };
  document.querySelector('#hint').onclick = () => {
    const hints = [
      'Khung câu cho người mất gốc: Chủ ngữ + Động từ + Tân ngữ (ví dụ: I work in sales / Yesterday I sent the report).',
      'Từ nối thêm ý: because… (vì) · so… (nên) · for example… (ví dụ).',
      'Mẫu câu công sở: “I think we should schedule a meeting because we need to confirm the deadline.”',
      'Nghe mẫu và thử nói lại theo tình huống của bạn.'
    ];
    document.querySelector('#help').innerHTML = `<div class="hint">${hints[Math.min(session.hints, 3)]}</div>`;
    if (session.hints >= 3) speak('I think we should schedule a meeting because we need to confirm the deadline.');
    session.hints++;
  };
  document.querySelector('#translate').onclick = () => {
    session.hints++;
    document.querySelector('#help').innerHTML = '<div class="hint">Alex đang hỏi thêm chi tiết để bạn luyện phản xạ. Nếu chưa nghe kịp, bạn có thể nói: “Could you repeat that, please?”</div>';
  };
  document.querySelector('#finish').onclick = () => {
    const turns = session.messages.filter(m => m.role === 'user').length;
    if (!turns) {
      status.textContent = 'Hãy trả lời ít nhất một lượt trước khi lưu.';
      return;
    }
    data.history.push({ ...session, turns, at: Date.now() });
    save();
    speechSynthesis?.cancel();
    page = 'progress';
    render();
  };

  const mic = document.querySelector('#mic');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    mic.disabled = true;
    status.textContent = 'Trình duyệt chưa hỗ trợ nhận dạng. Bạn vẫn có thể nhập câu trả lời hoặc thử Chrome.';
    return;
  }
  mic.onpointerdown = e => {
    e.preventDefault();
    mic.setPointerCapture(e.pointerId);
    window.speechSynthesis?.cancel();
    recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.onresult = ev => {
      draft.value = Array.from(ev.results).map(r => r[0].transcript).join(' ');
    };
    recognition.onerror = ev => {
      status.textContent = 'Không nhận được giọng nói: ' + ev.error + '. Bạn có thể nhập câu trả lời.';
    };
    recognition.onend = () => {
      mic.textContent = '◉ Giữ để nói';
    };
    try {
      recognition.start();
      mic.textContent = '● Đang nghe…';
      status.textContent = 'Thả nút để kết thúc. Kiểm tra lời đã nhận trước khi gửi.';
    } catch {
      status.textContent = 'Micro đang bận, hãy thử lại.';
    }
  };
  mic.onpointerup = mic.onpointercancel = () => recognition?.stop();
  document.querySelector('.chat').scrollTop = 99999;
}

// ---------- Mobile menu popup ----------
// On phones the nav is hidden behind a "☰ Menu" button and opens as a popup of big tiles.
const menuToggle = document.querySelector('.menu-toggle');
const menuBackdrop = document.querySelector('.menu-backdrop');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menuToggle?.setAttribute('aria-expanded', String(open));
  if (menuBackdrop) menuBackdrop.hidden = !open;
  if (open) document.querySelector('nav button.active, nav button[data-page]')?.focus();
}
menuToggle?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
menuBackdrop?.addEventListener('click', () => setMenu(false));
document.querySelector('.menu-close')?.addEventListener('click', () => {
  setMenu(false);
  menuToggle?.focus();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenu(false);
    menuToggle?.focus();
  }
});

// Links between sections: any element with data-go="<page>" opens that page, optionally at a
// lesson (data-lesson), a set of vocabulary topics (data-vocab-topics + data-from) or a mock Part (data-mock-part).
app.addEventListener('click', e => {
  const el = e.target.closest('[data-go]');
  if (!el || !app.contains(el)) return;
  e.preventDefault();
  const d = el.dataset;
  recognition?.abort();
  window.speechSynthesis?.cancel();
  if (d.lesson) data.lastVideoNum = Number(d.lesson);
  if (d.vocabTopics) data.vocabFocus = { topics: d.vocabTopics.split(','), from: Number(d.from) || null };
  if (d.mockPart) data.mockFocus = { part: d.mockPart };
  page = d.go;
  save();
  render();
  if (d.practice && page === 'home') document.querySelector('#inline-practice')?.scrollIntoView({ block: 'start' });
  else if (d.lesson && page === 'home') document.querySelector('.video-player-card')?.scrollIntoView({ block: 'start' });
  else window.scrollTo({ top: 0 });
});

document.querySelectorAll('nav button[data-page]').forEach(b => {
  b.onclick = () => {
    recognition?.abort();
    window.speechSynthesis?.cancel();
    page = b.dataset.page;
    setMenu(false);
    render();
    window.scrollTo({ top: 0 });
  };
});

const notice = storageNotice();
if (notice) document.querySelector('nav')?.insertAdjacentHTML('afterend', `<div class="storage-notice">${notice}</div>`);

// Back up existing progress to cookies and renew their expiry on every visit
// (without bumping savedAt, so a newer copy from another device still wins).
if (stored) persistLocal();

render();

// Couple streak: fetch the partner's progress and any hearts/nudges, then keep it fresh
// while the "Học cùng nhau" page is open.
if (data.couple?.memberId) coupleSync(data, save, { force: true }).catch(() => {});
setInterval(() => {
  if (page === 'couple' && data.couple?.memberId && document.visibilityState === 'visible') {
    coupleSync(data, save, { force: true }).catch(() => {});
  }
}, 30000);

if (data.syncCode) {
  cloudPull().catch(() => {});
  showCodeNotice();
} else if (stored) {
  scheduleCloudPush(); // existing learners get a code on their next visit
}
