// "💞 Học cùng nhau": couple streak shared between two devices through /api/pair.
// XP is earned automatically from progress (words reviewed, quizzes, videos), counted per local day.
import { knownVocabCount } from './vocab.mjs';
import { GAMES, pickWords, newSeed, playGame, winnerOf, formatGameTime } from './couple_games.mjs';

export const GOAL_XP = 10; // XP a person needs in a day to keep the couple streak alive
const DAY_MS = 86400000;
const EMOJIS = ['🐱', '🐶', '🐰', '🦊', '🐼', '🐨', '🐯', '🦁', '🐸', '🐧', '🦄', '🐻'];
const SYNC_GAP_MS = 20000;
const MESSAGES = {
  heart: from => `💌 ${from} vừa thả tim cho bạn!`,
  nudge: from => `⏰ ${from} nhắc bạn vào học để giữ chuỗi nè!`,
  cheer: from => `🎉 ${from} khen bạn học giỏi quá!`,
  joined: from => `💞 ${from} đã vào học cùng bạn! Chuỗi bắt đầu từ hôm nay.`,
  challenge: from => `⚔️ ${from} thách đấu bạn! Vào 💞 Học cùng nhau để chơi nhé.`,
  answered: from => `🏁 ${from} đã chơi xong thử thách của bạn – xem ai thắng nào!`
};

export const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / DAY_MS);

// ---------- XP ----------
// A single number that only grows as the learner does things; its daily increase is that day's XP.
function progressScore(data) {
  let boxes = 0;
  const srs = typeof data.vocabSrs === 'string' ? data.vocabSrs : '';
  for (let i = 5; i < srs.length; i += 9) boxes += Number(srs[i]) || 0; // 1 XP per word step
  return boxes
    + (data.studyHistory || []).length * 5 // finished quiz / test
    + (data.history || []).length * 5 // speaking session
    + (data.watchedVideos || []).length * 10 // finished lesson video
    + (data.knownWords || []).length;
}

// Called on every save: credit any increase in progress to today's XP.
export function trackXp(data) {
  const score = progressScore(data);
  if (typeof data.xpBase !== 'number' || score < data.xpBase) {
    data.xpBase = score; // first run or progress was reset: no retroactive XP
    return;
  }
  if (score === data.xpBase) return;
  data.xpDays ??= {};
  const d = today();
  data.xpDays[d] = (data.xpDays[d] || 0) + (score - data.xpBase);
  data.xpBase = score;
  const keep = Object.keys(data.xpDays).map(Number).sort((a, b) => b - a).slice(0, 400);
  data.xpDays = Object.fromEntries(keep.map(k => [k, data.xpDays[k]]));
}

const xpOn = (days, d) => Number(days?.[d]) || 0;

// Consecutive days (ending today, or yesterday if today is not done yet) where everyone reached the goal.
export function streak(daysList) {
  if (!daysList.length) return { count: 0, aliveToday: false };
  const done = d => daysList.every(days => xpOn(days, d) >= GOAL_XP);
  let d = today();
  const aliveToday = done(d);
  if (!aliveToday) d -= 1;
  let count = 0;
  while (done(d)) {
    count++;
    d--;
  }
  return { count, aliveToday };
}

// ---------- Server calls ----------
let state = null; // last pair state from the server
let lastSync = 0;
let syncTimer = null;
let inflight = null;
let sentTodayXp = 0; // today's XP as last sent to the server
let onUpdate = null; // redraws the couple page when it is open

async function api(body) {
  const res = await fetch('/api/pair', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'same-origin'
  });
  let payload = {};
  try {
    payload = await res.json();
  } catch {}
  return { status: res.status, ...payload };
}

function profile(data) {
  const c = data.couple || {};
  const recent = {};
  for (let d = today() - 6; d <= today(); d++) if (data.xpDays?.[d]) recent[d] = data.xpDays[d];
  return {
    name: c.name,
    emoji: c.emoji,
    days: recent,
    stats: { words: knownVocabCount(data), lessons: (data.watchedVideos || []).length, quizzes: (data.studyHistory || []).length }
  };
}

function toast(text) {
  const el = document.createElement('div');
  el.className = 'couple-toast';
  el.setAttribute('role', 'status');
  el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.classList.add('show'), 20);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 400);
  }, 5000);
}

function updateNavBadge() {
  const btn = document.querySelector('nav button[data-page="couple"]');
  if (!btn) return;
  const s = state && state.members.length === 2 ? streak(state.members.map(m => m.days)) : null;
  btn.innerHTML = `💞 &nbsp;Học cùng nhau${s ? ` <span class="couple-badge">🔥${s.count}</span>` : ''}`;
}

export async function coupleSync(data, save, { force = false } = {}) {
  if (!data.couple?.pairCode || !data.couple?.memberId) return null;
  if (inflight) return inflight;
  const todayXp = xpOn(data.xpDays, today());
  if (todayXp >= GOAL_XP && sentTodayXp < GOAL_XP) force = true; // tell the partner right away when the goal is reached
  if (!force && Date.now() - lastSync < SYNC_GAP_MS) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => coupleSync(data, save), SYNC_GAP_MS);
    return state;
  }
  lastSync = Date.now();
  sentTodayXp = todayXp;
  inflight = (async () => {
    try {
      const r = await api({ action: 'sync', pairCode: data.couple.pairCode, memberId: data.couple.memberId, profile: profile(data) });
      if (r.status === 403 || r.status === 404) {
        // pair was removed (partner left and it was deleted, or code reset): forget it on this device
        delete data.couple;
        state = null;
        save();
      } else if (r.state) {
        state = r.state;
        for (const m of r.inbox || []) toast((MESSAGES[m.kind] || MESSAGES.heart)(m.from));
      }
    } catch {
      // offline: keep the last known state
    } finally {
      inflight = null;
      updateNavBadge();
      const redraw = onUpdate;
      redraw?.();
    }
    return state;
  })();
  return inflight;
}

// ---------- Page ----------
export function renderCouple({ app, data, save, esc, speak }) {
  const c = data.couple;
  onUpdate = () => {
    if (app.querySelector('#couple-root')) renderCouple({ app, data, save, esc, speak });
  };

  if (!c?.pairCode) return drawSetup();

  const members = state?.members || [];
  const me = members.find(m => m.me) || { name: c.name, emoji: c.emoji, days: data.xpDays || {}, stats: profile(data).stats };
  // My own XP is always freshest locally.
  me.days = { ...me.days, ...(data.xpDays || {}) };
  const partner = members.find(m => !m.me);
  const s = partner ? streak([me.days, partner.days]) : { count: 0, aliveToday: false };
  const d0 = today();
  const myToday = xpOn(me.days, d0);
  const partnerToday = partner ? xpOn(partner.days, d0) : 0;
  const hoursLeft = 24 - new Date().getHours();
  const week = Array.from({ length: 7 }, (_, i) => d0 - 6 + i);
  const dayName = d => ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date((d) * DAY_MS).getUTCDay()];

  const personCard = (m, xp, label) => `
    <div class="couple-person">
      <div class="couple-avatar">${esc(m.emoji)}</div>
      <strong>${esc(m.name)}</strong>
      <small>${label}</small>
      <div class="progress-bar"><div class="progress-fill" style="width:${Math.min(100, Math.round((xp / GOAL_XP) * 100))}%"></div></div>
      <span class="couple-xp">${xp >= GOAL_XP ? '✅ Xong hôm nay' : `${xp}/${GOAL_XP} XP`}</span>
    </div>
  `;

  app.innerHTML = `
    <div id="couple-root">
      <span class="eyebrow">💞 HỌC CÙNG NHAU</span>
      <h1>Chuỗi của hai bạn</h1>

      <div class="card couple-hero ${s.aliveToday ? 'lit' : ''}">
        <div class="couple-flame">${partner ? '🔥' : '⏳'}</div>
        <div class="couple-streak">${s.count}</div>
        <p class="couple-streak-label">${partner ? 'ngày liên tiếp cùng học' : 'Đang chờ người ấy nhập mã…'}</p>
        <p class="couple-hint">${!partner
          ? `Gửi mã <strong class="sync-code">${esc(c.pairCode)}</strong> cho người ấy, rồi vào "💞 Học cùng nhau" → "Nhập mã" nhé!`
          : s.aliveToday
            ? '🎉 Cả hai đã học hôm nay – chuỗi được giữ! Mai gặp lại nhé.'
            : `Còn khoảng ${hoursLeft} giờ: mỗi người cần ${GOAL_XP} XP hôm nay để giữ lửa 🔥`}</p>
        <div class="couple-people">
          ${personCard(me, myToday, 'Bạn')}
          <div class="couple-heart">💗</div>
          ${partner ? personCard(partner, partnerToday, 'Người ấy') : `<div class="couple-person waiting"><div class="couple-avatar">❔</div><strong>Chưa vào</strong><small>Mã: ${esc(c.pairCode)}</small></div>`}
        </div>
      </div>

      ${partner ? `
        <div class="row couple-actions">
          <button type="button" class="couple-send" data-kind="heart">💌 Thả tim</button>
          <button type="button" class="couple-send" data-kind="nudge" ${partnerToday >= GOAL_XP ? 'disabled' : ''}>⏰ Nhắc học</button>
          <button type="button" class="couple-send" data-kind="cheer">🎉 Khen</button>
        </div>
        <p id="couple-status" class="muted" role="status" style="text-align:center"></p>

        <h2 class="section">7 ngày gần đây</h2>
        <div class="card couple-week">
          ${week.map(d => {
            const a = xpOn(me.days, d) >= GOAL_XP;
            const b = xpOn(partner.days, d) >= GOAL_XP;
            return `<div class="couple-day ${d === d0 ? 'today' : ''}"><small>${d === d0 ? 'Nay' : dayName(d)}</small><span>${a && b ? '🔥' : a || b ? '🌗' : '·'}</span><small>${a ? me.emoji : '–'} ${b ? partner.emoji : '–'}</small></div>`;
          }).join('')}
        </div>
        <p class="muted">🔥 cả hai cùng học · 🌗 chỉ một người học (chuỗi bị đứt) · Mỗi ngày cần ${GOAL_XP} XP: thuộc 10 từ, làm 2 bài tập, hoặc xem xong 1 video.</p>

        <h2 class="section">🎮 Trò chơi ôn từ</h2>
        <p class="muted">Bạn chơi trước, rồi ${esc(partner.name)} chơi đúng bộ câu đó trên máy của mình. Mỗi ván xong được +5 XP!</p>
        <div class="vocab-topic-grid">
          ${Object.entries(GAMES).map(([key, g]) => `
            <div class="card game-card">
              <h3>${g.title}</h3>
              <p>${g.desc}</p>
              <button type="button" class="primary game-new" data-game="${key}">Thách ${esc(partner.name)}</button>
            </div>
          `).join('')}
        </div>
        ${challengeList()}

        <h2 class="section">So tài vui</h2>
        <div class="card couple-compare">
          ${[['📚 Từ đã thuộc', 'words'], ['🎬 Bài đã học', 'lessons'], ['📝 Bài tập đã làm', 'quizzes']].map(([label, k]) => `
            <div class="couple-row"><span>${esc(me.emoji)} <strong>${me.stats?.[k] ?? 0}</strong></span><span class="muted">${label}</span><span><strong>${partner.stats?.[k] ?? 0}</strong> ${esc(partner.emoji)}</span></div>
          `).join('')}
        </div>
      ` : ''}

      <details class="section">
        <summary>⚙️ Tùy chọn</summary>
        <p class="muted">Mã cặp đôi: <strong class="sync-code">${esc(c.pairCode)}</strong></p>
        <div class="row">
          <button type="button" id="couple-refresh">↻ Cập nhật</button>
          <button type="button" id="couple-leave">Rời cặp đôi</button>
        </div>
      </details>
    </div>
  `;

  // ---------- Games ----------
  function challengeList() {
    const list = (state?.challenges || []).slice().reverse().slice(0, 8);
    if (!list.length) return '';
    return `<div class="card game-list">${list.map(ch => {
      const g = GAMES[ch.game];
      const mine = ch.results.find(r => r.me);
      const theirs = ch.results.find(r => !r.me);
      const line = r => `${esc(r.emoji)} ${ch.game === 'quiz' ? `${r.score}/${r.total} · ` : ''}${formatGameTime(r.timeMs)}`;
      let status;
      if (!mine) status = `<button type="button" class="primary game-play" data-id="${esc(ch.id)}">Chơi ngay</button>`;
      else if (!theirs) status = `<span class="muted">⏳ Chờ ${esc(partner.name)} chơi · Bạn: ${line(mine)}</span>`;
      else {
        const w = winnerOf(ch.game, [mine, theirs]);
        status = `<span>${w ? (w.me ? '🏆 Bạn thắng!' : `🏆 ${esc(w.name)} thắng!`) : '🤝 Hòa!'}</span> <span class="muted">${line(mine)} vs ${line(theirs)}</span>`;
      }
      return `<div class="game-row"><div><strong>${g.title}</strong><small>${ch.byMe ? 'Bạn thách' : `${esc(ch.byName)} thách bạn`}</small></div><div class="game-status">${status}</div></div>`;
    }).join('')}</div>`;
  }

  const back = () => renderCouple({ app, data, save, esc, speak });
  const recordPlay = (game, result) => {
    data.studyHistory ??= [];
    data.studyHistory.push({ skill: 'Trò chơi cặp đôi', title: GAMES[game].title, at: Date.now(), score: result.score, total: result.total });
    save(); // +5 XP towards the couple streak
  };
  const showResult = (game, result, extra) => {
    app.innerHTML = `
      <div class="card vocab-done" id="couple-root-game">
        <div style="font-size:56px">${extra.emoji}</div>
        <h1>${extra.title}</h1>
        <p>Kết quả của bạn: <strong>${game === 'quiz' ? `${result.score}/${result.total} câu đúng · ` : ''}${formatGameTime(result.timeMs)}</strong></p>
        ${extra.html || ''}
        <button type="button" class="primary" id="game-back">← Về trang Học cùng nhau</button>
      </div>
    `;
    app.querySelector('#game-back').onclick = back;
  };

  app.querySelectorAll('.game-new').forEach(b => {
    b.onclick = () => {
      const game = b.dataset.game;
      const words = pickWords(data, GAMES[game].words);
      const seed = newSeed();
      playGame({
        app, esc, speak, game, words, seed, title: GAMES[game].title, onExit: back,
        onDone: async result => {
          recordPlay(game, result);
          showResult(game, result, { emoji: '📨', title: 'Đang gửi thử thách…' });
          const r = await api({ action: 'challenge', pairCode: c.pairCode, memberId: c.memberId, game, words, seed, result }).catch(() => ({ status: 0 }));
          if (r.state) state = r.state;
          showResult(game, result, r.ok
            ? { emoji: '⚔️', title: `Đã thách ${partner.name}!`, html: `<p class="muted">${esc(partner.name)} sẽ nhận được lời thách khi mở app. Xem kết quả ở mục 🎮 nhé.</p>` }
            : { emoji: '📶', title: 'Chưa gửi được thử thách', html: '<p class="muted">Kiểm tra mạng rồi thử lại nhé. XP của ván này vẫn được tính.</p>' });
        }
      });
    };
  });

  app.querySelectorAll('.game-play').forEach(b => {
    b.onclick = () => {
      const ch = (state?.challenges || []).find(x => x.id === b.dataset.id);
      if (!ch) return;
      playGame({
        app, esc, speak, game: ch.game, words: ch.words, seed: ch.seed, title: GAMES[ch.game].title, onExit: back,
        onDone: async result => {
          recordPlay(ch.game, result);
          showResult(ch.game, result, { emoji: '⏳', title: 'Đang chấm…' });
          const r = await api({ action: 'answer', pairCode: c.pairCode, memberId: c.memberId, challengeId: ch.id, result }).catch(() => ({ status: 0 }));
          if (r.state) state = r.state;
          const theirs = ch.results.find(x => !x.me);
          const w = theirs ? winnerOf(ch.game, [{ ...result, me: true }, theirs]) : null;
          const fmt = x => `${ch.game === 'quiz' ? `${x.score}/${x.total} · ` : ''}${formatGameTime(x.timeMs)}`;
          showResult(ch.game, result, r.ok
            ? {
                emoji: w ? (w.me ? '🏆' : '💪') : '🤝',
                title: w ? (w.me ? 'Bạn thắng rồi!' : `${theirs.name} thắng ván này!`) : 'Hòa nhau!',
                html: theirs ? `<p>${esc(theirs.emoji)} ${esc(theirs.name)}: <strong>${fmt(theirs)}</strong></p>` : ''
              }
            : { emoji: '📶', title: 'Chưa gửi được kết quả', html: '<p class="muted">Kiểm tra mạng rồi thử lại nhé.</p>' });
        }
      });
    };
  });

  app.querySelectorAll('.couple-send').forEach(b => {
    b.onclick = async () => {
      b.disabled = true;
      const status = app.querySelector('#couple-status');
      const r = await api({ action: 'send', pairCode: c.pairCode, memberId: c.memberId, kind: b.dataset.kind }).catch(() => ({ status: 0 }));
      status.textContent = r.ok ? `Đã gửi tới ${partner.name}! Họ sẽ thấy khi mở app.` : 'Chưa gửi được, thử lại sau nhé.';
      setTimeout(() => (b.disabled = false), 3000);
    };
  });
  app.querySelector('#couple-refresh').onclick = () => coupleSync(data, save, { force: true });
  app.querySelector('#couple-leave').onclick = async () => {
    if (!confirm('Rời cặp đôi? Chuỗi chung sẽ không còn hiển thị trên máy này.')) return;
    await api({ action: 'leave', pairCode: c.pairCode, memberId: c.memberId }).catch(() => {});
    delete data.couple;
    state = null;
    save();
    updateNavBadge();
    renderCouple({ app, data, save, esc, speak });
  };

  // ---------- Setup (no pair yet) ----------
  function drawSetup() {
    const pick = data.couple?.emoji || EMOJIS[0];
    app.innerHTML = `
      <div id="couple-root">
        <span class="eyebrow">💞 HỌC CÙNG NHAU</span>
        <h1>Học cùng người ấy 🔥</h1>
        <p>Hai bạn học trên hai máy khác nhau vẫn có chung một <strong>chuỗi ngày học</strong>. Chuỗi chỉ tăng khi <strong>cả hai</strong> cùng học mỗi ngày – một người quên là mất chuỗi, nên hãy nhắc nhau nhé!</p>

        <div class="card">
          <label for="couple-name" style="margin-top:0">Tên của bạn</label>
          <input id="couple-name" maxlength="20" placeholder="Ví dụ: Mèo Con" value="${esc(data.couple?.name || '')}">
          <label>Chọn hình đại diện</label>
          <div class="couple-emojis">${EMOJIS.map(e => `<button type="button" class="couple-emoji ${e === pick ? 'primary' : ''}" data-emoji="${e}">${e}</button>`).join('')}</div>
        </div>

        <div class="vocab-topic-grid section">
          <div class="card">
            <h3>✨ Tạo mã mới</h3>
            <p>Bạn tạo mã, rồi gửi mã cho người ấy.</p>
            <button type="button" class="primary" id="couple-create">Tạo mã cặp đôi</button>
          </div>
          <div class="card">
            <h3>🔑 Nhập mã</h3>
            <p>Người ấy đã gửi mã cho bạn? Nhập vào đây.</p>
            <input id="couple-code" maxlength="8" placeholder="VD: AB3D7K" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase;letter-spacing:3px;font-weight:800">
            <button type="button" class="primary" id="couple-join" style="margin-top:10px">Vào học cùng</button>
          </div>
        </div>
        <p id="couple-status" class="muted section" role="status"></p>
      </div>
    `;
    let emoji = pick;
    app.querySelectorAll('.couple-emoji').forEach(b => {
      b.onclick = () => {
        emoji = b.dataset.emoji;
        app.querySelectorAll('.couple-emoji').forEach(x => x.classList.toggle('primary', x === b));
      };
    });
    const status = app.querySelector('#couple-status');
    const nameOf = () => app.querySelector('#couple-name').value.trim().slice(0, 20);
    const ready = () => {
      if (!nameOf()) {
        status.textContent = '✏️ Bạn nhập tên trước nhé.';
        app.querySelector('#couple-name').focus();
        return false;
      }
      data.couple = { name: nameOf(), emoji };
      return true;
    };
    const fail = r =>
      (status.textContent = {
        404: '🔍 Không tìm thấy mã này. Kiểm tra lại từng chữ nhé.',
        409: '🙈 Mã này đã đủ 2 người rồi.',
        429: '⏳ Thử nhiều quá, đợi vài phút rồi thử lại.',
        503: '🛠️ Máy chủ chưa sẵn sàng, thử lại sau.'
      }[r.status] || '📶 Chưa kết nối được, kiểm tra mạng rồi thử lại.');

    app.querySelector('#couple-create').onclick = async () => {
      if (!ready()) return;
      status.textContent = 'Đang tạo mã…';
      const r = await api({ action: 'create', profile: profile(data) }).catch(() => ({ status: 0 }));
      if (!r.pairCode) return fail(r);
      data.couple = { ...data.couple, pairCode: r.pairCode, memberId: r.memberId };
      state = r.state;
      save();
      updateNavBadge();
      renderCouple({ app, data, save, esc, speak });
    };
    app.querySelector('#couple-join').onclick = async () => {
      if (!ready()) return;
      const code = app.querySelector('#couple-code').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code.length !== 6) {
        status.textContent = '🔑 Mã gồm 6 ký tự, bạn kiểm tra lại nhé.';
        return;
      }
      status.textContent = 'Đang kết nối…';
      const r = await api({ action: 'join', pairCode: code, profile: profile(data) }).catch(() => ({ status: 0 }));
      if (!r.memberId) return fail(r);
      data.couple = { ...data.couple, pairCode: code, memberId: r.memberId };
      state = r.state;
      save();
      updateNavBadge();
      toast('💞 Đã kết nối! Chuỗi của hai bạn bắt đầu từ hôm nay.');
      renderCouple({ app, data, save, esc, speak });
    };
  }
}
