// "📚 Từ vựng" page: flashcards, spaced review and a quick quiz over the TOEIC word bank.
import { VOCAB_BANK } from './vocab_bank.mjs';
import { VOCAB_TOPICS } from './curriculum.mjs';

const DAY_MS = 86400000;
const DAILY_NEW = 10;
const SESSION_MAX = 10;
const REVIEW_MAX = 30;
const KNOWN_BOX = 3; // a word counts as "đã thuộc" from box 3 (remembered on 3 separate days)
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30]; // next review after moving into box 1..5

// Lesson words (the original 40) become topic "les" so they share the same review system.
const LESSON_TOPIC = {
  id: 'les',
  emoji: '📘',
  title: 'Từ trong bài học',
  en: 'From the lessons',
  words: VOCAB_TOPICS.flatMap(t => t.words.map(w => [w.word, w.pos, w.ipa, w.meaning, w.ex]))
};

export const TOPICS = [LESSON_TOPIC, ...VOCAB_BANK].map(t => ({
  ...t,
  words: t.words.map(([word, pos, ipa, meaning, ex], i) => ({
    id: t.id + i.toString(36).padStart(2, '0'),
    topic: t.id,
    word,
    pos,
    ipa,
    meaning,
    ex
  }))
}));
const ALL_WORDS = TOPICS.flatMap(t => t.words);
const WORD_BY_ID = new Map(ALL_WORDS.map(w => [w.id, w]));
export const TOTAL_WORDS = ALL_WORDS.length;

const today = () => Math.floor(Date.now() / DAY_MS);

// Progress is stored compactly so it fits in the cookie backup:
// 9 characters per word = id (5) + box (1) + due day in base 36 (3).
function loadSrs(data) {
  const map = new Map();
  const raw = typeof data.vocabSrs === 'string' ? data.vocabSrs : '';
  for (let i = 0; i + 9 <= raw.length; i += 9) {
    const id = raw.slice(i, i + 5);
    const box = Number(raw[i + 5]);
    const due = parseInt(raw.slice(i + 6, i + 9), 36);
    if (WORD_BY_ID.has(id) && box >= 1 && box <= 5 && Number.isFinite(due)) map.set(id, { box, due });
  }
  return map;
}

function storeSrs(data, map) {
  let out = '';
  for (const [id, { box, due }] of map) out += id + box + due.toString(36).padStart(3, '0').slice(-3);
  data.vocabSrs = out;
}

// Words counted as learned: reviewed into box 3+, plus words ticked "Đã thuộc" inside lessons.
export function knownVocabCount(data) {
  const known = new Set((data.knownWords || []).map(w => String(w).toLowerCase()));
  for (const [id, { box }] of loadSrs(data)) {
    if (box >= KNOWN_BOX) known.add(WORD_BY_ID.get(id).word.toLowerCase());
  }
  return known.size;
}

const shuffle = arr => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function renderVocab({ app, data, save, esc, speak }) {
  const srs = loadSrs(data);
  data.vocabDaily ??= { day: today(), count: 0 };
  if (data.vocabDaily.day !== today()) data.vocabDaily = { day: today(), count: 0 };

  const commit = () => {
    storeSrs(data, srs);
    save();
  };
  const isKnown = w => (srs.get(w.id)?.box || 0) >= KNOWN_BOX;
  const dueWords = () => ALL_WORDS.filter(w => srs.has(w.id) && srs.get(w.id).due <= today());
  const newWords = topicId => ALL_WORDS.filter(w => !srs.has(w.id) && (!topicId || w.topic === topicId));
  const sayWord = text => speak(text, 0.85);

  // ---------- Overview ----------
  const drawHome = () => {
    const known = knownVocabCount(data);
    const due = dueWords().length;
    const leftToday = Math.max(0, DAILY_NEW - data.vocabDaily.count);
    const pct = Math.round((known / TOTAL_WORDS) * 100);
    app.innerHTML = `
      <span class="eyebrow">📚 KHO TỪ VỰNG TOEIC</span>
      <h1>Mỗi ngày 10 từ mới! 🌱</h1>
      <p>${TOTAL_WORDS} từ hay gặp nhất trong đề TOEIC, chia theo ${TOPICS.length} chủ đề. Học bằng thẻ lật, máy sẽ tự nhắc ôn lại đúng lúc bạn sắp quên.</p>

      <div class="card vocab-hero">
        <div class="vocab-stats">
          <div><span class="stats">${known}</span><small>từ đã thuộc / ${TOTAL_WORDS}</small></div>
          <div><span class="stats">${data.vocabDaily.count}/${DAILY_NEW}</span><small>từ mới hôm nay</small></div>
          <div><span class="stats">${due}</span><small>từ cần ôn hôm nay</small></div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="row" style="margin-top:14px">
          <button type="button" class="primary" id="vocab-new">✨ Học ${leftToday ? `${Math.min(leftToday, SESSION_MAX)} từ mới` : 'thêm từ mới'}</button>
          <button type="button" id="vocab-review" class="${due ? 'vocab-due' : ''}" ${due ? '' : 'disabled'}>🔁 Ôn tập${due ? ` (${Math.min(due, REVIEW_MAX)})` : ' – chưa có từ cần ôn'}</button>
          <button type="button" id="vocab-quiz">🎯 Đố vui 10 câu</button>
        </div>
        ${leftToday ? '' : '<p class="muted" style="margin:10px 0 0">🎉 Bạn đã đạt mục tiêu 10 từ hôm nay! Học thêm cũng được, nhưng nhớ ôn lại các từ cũ nhé.</p>'}
      </div>

      <h2 class="section">Chọn chủ đề</h2>
      <div class="vocab-topic-grid">
        ${TOPICS.map(t => {
          const k = t.words.filter(isKnown).length;
          const seen = t.words.filter(w => srs.has(w.id)).length;
          return `
            <div class="card vocab-topic">
              <div class="vocab-topic-emoji">${t.emoji}</div>
              <h3>${esc(t.title)}</h3>
              <p class="muted" style="margin:0">${esc(t.en)} · ${t.words.length} từ</p>
              <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((k / t.words.length) * 100)}%"></div></div>
              <small style="margin:0 0 10px">${k} đã thuộc · ${seen} đã học</small>
              <div class="row">
                <button type="button" class="primary topic-learn" data-topic="${t.id}" ${seen >= t.words.length ? 'disabled' : ''}>${seen >= t.words.length ? '✓ Đã học hết' : 'Học'}</button>
                <button type="button" class="topic-list" data-topic="${t.id}">Xem từ</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    app.querySelector('#vocab-new').onclick = () => {
      const words = newWords().slice(0, SESSION_MAX);
      if (words.length) startCards(words, 'new');
    };
    app.querySelector('#vocab-review').onclick = () => startCards(shuffle(dueWords()).slice(0, REVIEW_MAX), 'review');
    app.querySelector('#vocab-quiz').onclick = startQuiz;
    app.querySelectorAll('.topic-learn').forEach(b => {
      b.onclick = () => {
        const words = newWords(b.dataset.topic).slice(0, SESSION_MAX);
        if (words.length) startCards(words, 'new');
      };
    });
    app.querySelectorAll('.topic-list').forEach(b => (b.onclick = () => drawList(b.dataset.topic)));
  };

  // ---------- Word list of one topic ----------
  const drawList = topicId => {
    const t = TOPICS.find(x => x.id === topicId);
    app.innerHTML = `
      <button type="button" id="vocab-back">← Quay lại</button>
      <h1 style="margin-top:16px">${t.emoji} ${esc(t.title)}</h1>
      <p>Bấm 🔊 để nghe. Từ có dấu ⭐ là từ bạn đã thuộc.</p>
      <div class="vocab-grid section">
        ${t.words.map(w => `
          <div class="card">
            <div class="row" style="justify-content:space-between">
              <div><span class="vocab-word" lang="en">${isKnown(w) ? '⭐ ' : ''}${esc(w.word)}</span><span class="vocab-ipa">${esc(w.ipa)}</span></div>
              <button type="button" class="say" data-say="${esc(w.word)}" aria-label="Nghe ${esc(w.word)}">🔊</button>
            </div>
            <p style="margin:8px 0 4px"><strong>${esc(w.meaning)}</strong> <span class="muted">(${esc(w.pos)})</span></p>
            <p class="muted" lang="en" style="margin:0">${esc(w.ex)} <button type="button" class="say mini" data-say="${esc(w.ex)}" aria-label="Nghe câu ví dụ">🔊</button></p>
          </div>
        `).join('')}
      </div>
      <div class="row section">
        <button type="button" class="primary" id="list-learn" ${newWords(t.id).length ? '' : 'disabled'}>✨ Học các từ chưa học</button>
      </div>
    `;
    app.querySelector('#vocab-back').onclick = drawHome;
    app.querySelectorAll('.say').forEach(b => (b.onclick = () => sayWord(b.dataset.say)));
    app.querySelector('#list-learn').onclick = () => {
      const words = newWords(t.id).slice(0, SESSION_MAX);
      if (words.length) startCards(words, 'new');
    };
    window.scrollTo({ top: 0 });
  };

  // ---------- Flashcards ----------
  const startCards = (words, mode) => {
    const queue = words.slice();
    const retried = new Set();
    let done = 0;
    let remembered = 0;
    const total = words.length;

    const grade = (w, ok) => {
      const cur = srs.get(w.id);
      if (ok) {
        const box = Math.min(5, (cur?.box || 0) + 1);
        srs.set(w.id, { box, due: today() + INTERVAL_DAYS[box] });
      } else {
        srs.set(w.id, { box: 1, due: today() });
      }
      if (mode === 'new' && !cur) data.vocabDaily.count += 1;
      commit();
    };

    const drawCard = () => {
      if (!queue.length) return drawDone();
      const w = queue[0];
      const t = TOPICS.find(x => x.id === w.topic);
      app.innerHTML = `
        <div class="row" style="justify-content:space-between">
          <button type="button" id="cards-exit">← Thoát</button>
          <span class="pill">${mode === 'review' ? '🔁 Ôn tập' : '✨ Từ mới'} · ${Math.min(done + 1, total)}/${total}</span>
        </div>
        <div class="progress-bar" style="margin-top:14px"><div class="progress-fill" style="width:${Math.round((done / total) * 100)}%"></div></div>
        <button type="button" class="flashcard" id="flashcard" aria-label="Lật thẻ">
          <span class="flash-topic">${t.emoji} ${esc(t.title)}</span>
          <span class="flash-word" lang="en">${esc(w.word)}</span>
          <span class="flash-ipa">${esc(w.ipa)} · ${esc(w.pos)}</span>
          <span class="flash-back" hidden>
            <span class="flash-meaning">${esc(w.meaning)}</span>
            <span class="flash-ex" lang="en">${esc(w.ex)}</span>
          </span>
          <span class="flash-hint">👆 Chạm để xem nghĩa</span>
        </button>
        <div class="row flash-actions">
          <button type="button" id="say-word">🔊 Nghe từ</button>
          <button type="button" id="say-ex">🔊 Nghe câu</button>
        </div>
        <div class="row flash-grade" hidden>
          <button type="button" id="grade-no" class="grade-no">😅 Chưa nhớ</button>
          <button type="button" id="grade-yes" class="grade-yes">😎 Nhớ rồi!</button>
        </div>
      `;
      const card = app.querySelector('#flashcard');
      const flip = () => {
        card.classList.add('flipped');
        card.querySelector('.flash-back').hidden = false;
        card.querySelector('.flash-hint').hidden = true;
        app.querySelector('.flash-grade').hidden = false;
      };
      card.onclick = () => {
        if (!card.classList.contains('flipped')) {
          flip();
          sayWord(w.word);
        }
      };
      app.querySelector('#say-word').onclick = () => sayWord(w.word);
      app.querySelector('#say-ex').onclick = () => sayWord(w.ex);
      app.querySelector('#cards-exit').onclick = drawHome;
      app.querySelector('#grade-yes').onclick = () => {
        queue.shift();
        if (!retried.has(w.id)) {
          grade(w, true);
          remembered++;
        }
        done++;
        drawCard();
      };
      app.querySelector('#grade-no').onclick = () => {
        queue.shift();
        if (!retried.has(w.id)) {
          grade(w, false);
          retried.add(w.id);
          queue.push(w); // see it once more at the end of this session
        } else {
          done++;
        }
        drawCard();
      };
      sayWord(w.word);
    };

    const drawDone = () => {
      app.innerHTML = `
        <div class="card vocab-done">
          <div style="font-size:64px">🎉</div>
          <h1>Giỏi quá!</h1>
          <p>Bạn vừa ${mode === 'review' ? 'ôn' : 'học'} <strong>${total}</strong> từ, nhớ ngay <strong>${remembered}</strong> từ.</p>
          <p class="muted">Các từ sẽ quay lại để ôn sau 1, 3, 7, 14 và 30 ngày – ôn đều là nhớ lâu!</p>
          <div class="row" style="justify-content:center">
            <button type="button" class="primary" id="done-quiz">🎯 Đố vui ngay</button>
            <button type="button" id="done-home">← Về trang từ vựng</button>
          </div>
        </div>
      `;
      app.querySelector('#done-home').onclick = drawHome;
      app.querySelector('#done-quiz').onclick = startQuiz;
    };

    drawCard();
  };

  // ---------- Quiz ----------
  const startQuiz = () => {
    const learned = ALL_WORDS.filter(w => srs.has(w.id));
    const pool = learned.length >= 10 ? learned : ALL_WORDS.filter(w => w.topic === 'les' || srs.has(w.id));
    const questions = shuffle(pool).slice(0, 10).map(w => {
      const toMeaning = Math.random() < 0.6; // word → meaning is easier, so ask it more often
      const sameTopic = ALL_WORDS.filter(x => x.topic === w.topic && x.id !== w.id);
      const others = shuffle(sameTopic.length >= 3 ? sameTopic : ALL_WORDS.filter(x => x.id !== w.id));
      const distractors = [];
      for (const o of others) {
        const label = toMeaning ? o.meaning : o.word;
        if (label !== (toMeaning ? w.meaning : w.word) && !distractors.includes(label)) distractors.push(label);
        if (distractors.length === 3) break;
      }
      const answer = toMeaning ? w.meaning : w.word;
      return { w, toMeaning, answer, options: shuffle([answer, ...distractors]) };
    });
    let qi = 0;
    let score = 0;

    const drawQ = () => {
      if (qi >= questions.length) return drawResult();
      const q = questions[qi];
      app.innerHTML = `
        <div class="row" style="justify-content:space-between">
          <button type="button" id="quiz-exit">← Thoát</button>
          <span class="pill">🎯 Câu ${qi + 1}/${questions.length} · ⭐ ${score}</span>
        </div>
        <div class="card quiz-card">
          <p class="muted" style="margin:0">${q.toMeaning ? 'Từ này nghĩa là gì?' : 'Từ tiếng Anh nào có nghĩa là:'}</p>
          <h2 ${q.toMeaning ? 'lang="en"' : ''}>${esc(q.toMeaning ? q.w.word : q.w.meaning)} ${q.toMeaning ? `<button type="button" id="quiz-say" class="mini">🔊</button>` : ''}</h2>
          <div class="quiz-options">
            ${q.options.map((o, i) => `<button type="button" class="quiz-option" data-i="${i}" ${q.toMeaning ? '' : 'lang="en"'}>${esc(o)}</button>`).join('')}
          </div>
          <div id="quiz-feedback" role="status"></div>
        </div>
      `;
      app.querySelector('#quiz-exit').onclick = drawHome;
      app.querySelector('#quiz-say')?.addEventListener('click', () => sayWord(q.w.word));
      if (q.toMeaning) sayWord(q.w.word);
      app.querySelectorAll('.quiz-option').forEach(b => {
        b.onclick = () => {
          const ok = q.options[Number(b.dataset.i)] === q.answer;
          if (ok) score++;
          app.querySelectorAll('.quiz-option').forEach(x => {
            x.disabled = true;
            if (q.options[Number(x.dataset.i)] === q.answer) x.classList.add('right');
          });
          if (!ok) b.classList.add('wrong');
          app.querySelector('#quiz-feedback').innerHTML = `
            <div class="explain-box${ok ? '' : ' wrong'}" style="margin-top:14px">
              <strong>${ok ? '🎉 Chính xác!' : '💪 Chưa đúng, không sao!'}</strong>
              <span lang="en">${esc(q.w.word)}</span> ${esc(q.w.ipa)} = ${esc(q.w.meaning)}
              <br><span class="muted" lang="en">${esc(q.w.ex)}</span>
            </div>
            <button type="button" class="primary section" id="quiz-next">${qi + 1 < questions.length ? 'Câu tiếp →' : 'Xem kết quả 🏁'}</button>
          `;
          app.querySelector('#quiz-next').onclick = () => {
            qi++;
            drawQ();
          };
        };
      });
    };

    const drawResult = () => {
      data.studyHistory ??= [];
      data.studyHistory.push({ skill: 'Từ vựng', title: 'Đố vui từ vựng', at: Date.now(), score, total: questions.length });
      save();
      const stars = score >= 9 ? '🌟🌟🌟' : score >= 6 ? '🌟🌟' : '🌟';
      app.innerHTML = `
        <div class="card vocab-done">
          <div style="font-size:56px">${stars}</div>
          <h1>${score}/${questions.length} câu đúng!</h1>
          <p>${score >= 9 ? 'Xuất sắc! Bạn nhớ từ rất tốt.' : score >= 6 ? 'Tốt lắm! Ôn thêm chút nữa là nhớ hết.' : 'Cố lên! Hãy ôn lại bằng thẻ lật rồi thử lại nhé.'}</p>
          <div class="row" style="justify-content:center">
            <button type="button" class="primary" id="quiz-again">🔄 Đố tiếp</button>
            <button type="button" id="quiz-home">← Về trang từ vựng</button>
          </div>
        </div>
      `;
      app.querySelector('#quiz-again').onclick = startQuiz;
      app.querySelector('#quiz-home').onclick = drawHome;
    };

    drawQ();
  };

  drawHome();
}
