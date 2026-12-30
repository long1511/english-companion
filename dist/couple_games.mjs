// Couple vocabulary games. Both partners play the exact same game: questions, options and card
// layout come from the shared word list + seed, so the challenge is fair on two devices.
import { TOPICS } from './vocab.mjs';

export const GAMES = {
  quiz: { words: 10, title: '⚔️ Đố từ', desc: '10 câu: chọn nghĩa, chọn từ, nghe chọn từ. Đúng nhiều hơn thì thắng, bằng điểm thì ai nhanh hơn thắng.' },
  match: { words: 6, title: '🃏 Ghép thẻ', desc: 'Ghép 6 từ với nghĩa. Ghép sai bị cộng 3 giây. Ai xong nhanh hơn thì thắng.' }
};
const MATCH_PENALTY_MS = 3000;

const WORDS = new Map(TOPICS.flatMap(t => t.words).map(w => [w.id, w]));
const LESSON_WORDS = TOPICS.find(t => t.id === 'les').words.map(w => w.id);

// Small deterministic random generator (mulberry32).
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffleWith = (arr, rand) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const newSeed = () => Math.floor(Math.random() * 2 ** 31);

// Words for a new challenge: mostly from what this learner studied most recently.
export function pickWords(data, count) {
  const srs = typeof data.vocabSrs === 'string' ? data.vocabSrs : '';
  const learned = [];
  for (let i = 0; i + 9 <= srs.length; i += 9) learned.push(srs.slice(i, i + 5));
  const recent = learned.reverse().filter(id => WORDS.has(id)).slice(0, 30);
  const rand = rng(newSeed());
  const chosen = shuffleWith(recent, rand).slice(0, count);
  for (const id of shuffleWith(LESSON_WORDS, rand)) {
    if (chosen.length >= count) break;
    if (!chosen.includes(id)) chosen.push(id);
  }
  return chosen;
}

const fmtTime = ms => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')}`;
export const formatGameTime = fmtTime;

// Decide who won a finished challenge. Returns the winning result, or null for a draw.
export function winnerOf(game, results) {
  if (results.length < 2) return null;
  const [a, b] = results;
  if (game === 'quiz' && a.score !== b.score) return a.score > b.score ? a : b;
  if (a.timeMs === b.timeMs) return null;
  return a.timeMs < b.timeMs ? a : b;
}

export function playGame({ app, esc, speak, game, words, seed, title, onDone, onExit }) {
  const list = words.map(id => WORDS.get(id)).filter(Boolean);
  const rand = rng(seed);
  const started = Date.now();
  const say = text => speak?.(text, 0.85);
  let timerId = null;
  const stopTimer = () => clearInterval(timerId);
  const tick = extra => {
    const el = app.querySelector('#game-time');
    if (el) el.textContent = `⏱ ${fmtTime(Date.now() - started + extra())}`;
    else stopTimer();
  };
  const header = (progress, label) => `
    <div class="row" style="justify-content:space-between">
      <button type="button" id="game-exit">← Thoát</button>
      <span class="pill" id="game-time">⏱ 0:00</span>
    </div>
    <h2 class="prac-title">${esc(title)}</h2>
    <p class="muted" style="text-align:center;margin:4px 0 0">${label}</p>
    <div class="progress-bar" style="margin-top:10px"><div class="progress-fill" style="width:${progress}%"></div></div>
  `;
  const bindExit = () => {
    app.querySelector('#game-exit').onclick = () => {
      if (!confirm('Thoát ván này? Kết quả sẽ không được tính.')) return;
      stopTimer();
      onExit?.();
    };
  };

  if (game === 'quiz') {
    // Same question types, options and order for both partners.
    const questions = list.map(w => {
      const kind = ['meaning', 'word', 'listen'][Math.floor(rand() * 3)];
      const field = kind === 'meaning' ? 'meaning' : 'word';
      const pool = shuffleWith(TOPICS.find(t => t.id === w.topic).words.filter(x => x.id !== w.id), rand);
      const options = [w[field]];
      for (const o of pool) {
        if (!options.includes(o[field])) options.push(o[field]);
        if (options.length === 4) break;
      }
      return { w, kind, field, options: shuffleWith(options, rand) };
    });
    let qi = 0;
    let score = 0;
    timerId = setInterval(() => tick(() => 0), 500);

    const draw = () => {
      if (qi >= questions.length) {
        stopTimer();
        return onDone({ score, total: questions.length, timeMs: Date.now() - started });
      }
      const q = questions[qi];
      const listen = q.kind === 'listen' && window.speechSynthesis;
      const prompt = q.kind === 'meaning'
        ? `<p class="muted" style="margin:0">Từ này nghĩa là gì?</p><h2 class="prac-prompt" lang="en">${esc(q.w.word)}</h2>`
        : listen
          ? `<p class="muted" style="margin:0">Nghe và chọn từ đúng</p><button type="button" class="prac-listen" id="game-say">🔊</button>`
          : `<p class="muted" style="margin:0">Từ tiếng Anh nào có nghĩa là:</p><h2 class="prac-prompt">${esc(q.w.meaning)}</h2>`;
      app.innerHTML = `
        ${header(Math.round((qi / questions.length) * 100), `Câu ${qi + 1}/${questions.length} · ⭐ ${score}`)}
        <div class="card quiz-card">
          ${prompt}
          <div class="quiz-options">
            ${q.options.map((o, i) => `<button type="button" class="quiz-option" data-i="${i}" ${q.field === 'word' ? 'lang="en"' : ''}>${esc(o)}</button>`).join('')}
          </div>
        </div>
      `;
      bindExit();
      tick(() => 0);
      if (listen) {
        say(q.w.word);
        app.querySelector('#game-say').onclick = () => say(q.w.word);
      }
      app.querySelectorAll('.quiz-option').forEach(b => {
        b.onclick = () => {
          const ok = q.options[Number(b.dataset.i)] === q.w[q.field];
          if (ok) score++;
          app.querySelectorAll('.quiz-option').forEach(x => {
            x.disabled = true;
            if (q.options[Number(x.dataset.i)] === q.w[q.field]) x.classList.add('right');
          });
          if (!ok) b.classList.add('wrong');
          setTimeout(() => {
            if (!app.querySelector('#game-exit')) return;
            qi++;
            draw();
          }, ok ? 500 : 1100);
        };
      });
    };
    return draw();
  }

  // ---------- Match pairs ----------
  const cards = shuffleWith(list.flatMap(w => [{ id: w.id, text: w.word, en: true }, { id: w.id, text: w.meaning, en: false }]), rand);
  const matched = new Set();
  let penalty = 0;
  let picked = null;
  let busy = false;
  timerId = setInterval(() => tick(() => penalty), 500);

  app.innerHTML = `
    ${header(0, 'Chạm 1 thẻ tiếng Anh và 1 thẻ nghĩa giống nhau')}
    <div class="match-grid">
      ${cards.map((c, i) => `<button type="button" class="match-card ${c.en ? 'en' : ''}" data-i="${i}" ${c.en ? 'lang="en"' : ''}>${esc(c.text)}</button>`).join('')}
    </div>
    <p id="match-note" class="muted" style="text-align:center" role="status"></p>
  `;
  bindExit();
  const note = app.querySelector('#match-note');
  const btns = [...app.querySelectorAll('.match-card')];
  btns.forEach(b => {
    b.onclick = () => {
      const i = Number(b.dataset.i);
      const c = cards[i];
      if (busy || matched.has(c.id) || picked === i) return;
      if (c.en) say(c.text);
      if (picked === null) {
        picked = i;
        b.classList.add('picked');
        return;
      }
      const first = cards[picked];
      const firstBtn = btns[picked];
      picked = null;
      if (first.id === c.id && first.en !== c.en) {
        matched.add(c.id);
        firstBtn.classList.remove('picked');
        firstBtn.classList.add('done');
        b.classList.add('done');
        firstBtn.disabled = b.disabled = true;
        note.textContent = '🎉 Đúng rồi!';
        app.querySelector('.progress-fill').style.width = `${Math.round((matched.size / list.length) * 100)}%`;
        if (matched.size === list.length) {
          stopTimer();
          setTimeout(() => onDone({ score: list.length, total: list.length, timeMs: Date.now() - started + penalty }), 500);
        }
        return;
      }
      penalty += MATCH_PENALTY_MS;
      busy = true;
      firstBtn.classList.add('bad');
      b.classList.add('bad');
      note.textContent = '😅 Chưa đúng, +3 giây';
      setTimeout(() => {
        firstBtn.classList.remove('picked', 'bad');
        b.classList.remove('bad');
        busy = false;
      }, 700);
    };
  });
}
