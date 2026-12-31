import {
  GRAMMAR_UNITS,
  VOCAB_TOPICS,
  PART1_SVGS,
  LISTENING_LESSONS,
  READING_LESSONS,
  TOEIC_SPEAKING_FRAMES
} from './curriculum.mjs';
import { VIDEO_GROUPS, COURSE_VIDEOS, PDF_LABELS, DRIVE_PDF_IDS } from './videos.mjs';
import { LESSON_QUIZZES } from './lesson_quizzes.mjs';
import { MOCK_TESTS as PDF_MOCK_TESTS } from './mock_tests.mjs';
import { ETS_TESTS } from './ets_tests.mjs';

// Course practice tests in course order, then the full ETS Reading test (hardest, needs every Reading lesson).
const MOCK_TESTS = [...PDF_MOCK_TESTS, ...ETS_TESTS];

// Lessons a test is built on: the lessons that ship its PDF; a full ETS test needs every Reading lesson.
const READING_LESSONS_NUMS = COURSE_VIDEOS.filter(v => v.group === 'grammar' || v.group === 'part7').map(v => v.num);
const testLessons = test => {
  const fromPdf = COURSE_VIDEOS.filter(v => test.source && v.pdfs?.includes(test.source)).map(v => v.num);
  return fromPdf.length ? fromPdf : READING_LESSONS_NUMS;
};
const lessonRange = nums => (nums.length > 2 ? `Bài ${nums[0]}–${nums.at(-1)}` : nums.map(n => `Bài ${n}`).join(', '));
const isTestReady = (test, watched) => testLessons(test).every(n => watched.includes(n));
export const readyTests = data => MOCK_TESTS.filter(t => isTestReady(t, data.watchedVideos || []));

// Lesson number of a saved lesson exercise ("Bài 12" or "B12 · …"), or null.
const historyLesson = h => Number((String(h.skill).match(/^Bài (\d+)$/) || String(h.title).match(/^B(\d+) ·/) || [])[1]) || null;

// Watched lesson to review: one with exercises never done first, else the lowest last score.
function lessonToReview(data) {
  const watched = data.watchedVideos || [];
  const last = new Map();
  for (const h of data.studyHistory || []) {
    const n = historyLesson(h);
    if (n) last.set(n, h.score / h.total);
  }
  const withPractice = COURSE_VIDEOS.filter(v => watched.includes(v.num) && (LESSON_QUIZZES[v.num] || v.grammarIds?.length || v.listeningIds?.length || v.readingIds?.length));
  if (!withPractice.length) return null;
  const never = withPractice.find(v => !last.has(v.num));
  if (never) return { lesson: never, pct: null };
  const worst = withPractice.reduce((a, b) => (last.get(b.num) < last.get(a.num) ? b : a));
  return { lesson: worst, pct: Math.round(last.get(worst.num) * 100) };
}
import { renderVocab, knownVocabCount, TOTAL_WORDS, vocabSnapshot, topicInfo } from './vocab.mjs';
import { lessonTopics, lessonToRevise, groupLabel, PART_GROUP, dayNumber, stages } from './links.mjs';

let activeMockTimer = null;
function clearMockTimer() {
  if (activeMockTimer) {
    clearInterval(activeMockTimer);
    activeMockTimer = null;
  }
}

// ---- Saved quiz state: remembers picked answers and graded results between visits ----
let quizStore = null; // { data, save } set by renderCourse / renderSkill
let restoringQuiz = false; // true while re-grading a saved quiz, so history is not pushed twice

function bindQuizStore(data, save) {
  data.quizState ??= {};
  quizStore = { data, save };
}

function persistQuizForm(form, key, summaryEl) {
  if (!quizStore || !form) return;
  const { data, save } = quizStore;
  const state = () => (data.quizState[key] ??= { answers: {}, submitted: false });

  form.addEventListener('change', e => {
    if (e.target.type !== 'radio') return;
    state().answers[e.target.name] = e.target.value;
    save();
  });

  form.addEventListener('submit', () => {
    state().submitted = true;
    save();
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn && !form.querySelector('.quiz-retry')) {
      submitBtn.insertAdjacentHTML('afterend', '<button type="button" class="quiz-retry section" style="margin-left:10px">↻ Làm lại</button>');
      form.querySelector('.quiz-retry').onclick = () => {
        delete data.quizState[key];
        save();
        form.reset();
        form.querySelectorAll('.mcq-feedback').forEach(fb => { fb.hidden = true; fb.innerHTML = ''; });
        form.querySelectorAll('input[type="radio"]').forEach(r => { r.disabled = false; });
        submitBtn.disabled = false;
        if (summaryEl) summaryEl.innerHTML = '';
        form.querySelector('.quiz-retry')?.remove();
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }
  });

  const saved = data.quizState[key];
  if (!saved) return;
  for (const [name, value] of Object.entries(saved.answers || {})) {
    const input = form.querySelector(`input[type="radio"][name="${CSS.escape(name)}"][value="${CSS.escape(String(value))}"]`);
    if (input) input.checked = true;
  }
  if (saved.submitted) {
    restoringQuiz = true;
    try {
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    } finally {
      restoringQuiz = false;
    }
  }
}

export function studySummary(data) {
  const hist = data.studyHistory || [];
  return [
    { key: 'home', label: 'Video bài giảng đã học', count: (data.watchedVideos || []).length, extra: `/ ${COURSE_VIDEOS.length} bài` },
    { key: 'vocab', label: 'Từ vựng đã thuộc', count: knownVocabCount(data), extra: `/ ${TOTAL_WORDS} từ TOEIC` },
    { key: 'home', label: 'Bài tập Ngữ/Nghe/Đọc', count: hist.length, extra: 'lượt làm đã lưu' },
    { key: 'speaking', label: 'Speaking bổ trợ', count: (data.history || []).length, extra: 'buổi hội thoại' }
  ];
}

function renderMcqList({ container, questions, esc, namePrefix, submitLabel, onComplete }) {
  container.innerHTML = `<form class="mcq-form">${questions.map((item, qi) => `
    <div class="mcq-group" data-qi="${qi}">
      <p class="mcq-title" lang="en">${esc(item.q)}</p>
      <div class="mcq-options">
        ${item.options.map((opt, oi) => `
          <label class="mcq-option">
            <input type="radio" name="${namePrefix}-${qi}" value="${oi}" required>
            <span lang="en"><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</span>
          </label>
        `).join('')}
      </div>
      <div class="mcq-feedback" hidden></div>
    </div>
  `).join('')}
  <button type="submit" class="primary section">${esc(submitLabel || 'Kiểm tra & lưu kết quả')}</button>
  </form><div class="mcq-summary section" role="status"></div>`;

  const form = container.querySelector('.mcq-form');
  form.onsubmit = e => {
    e.preventDefault();
    const answers = questions.map((_, qi) => {
      const checked = form.querySelector(`input[name="${namePrefix}-${qi}"]:checked`);
      return checked ? Number(checked.value) : -1;
    });
    let score = 0;
    questions.forEach((item, qi) => {
      const ok = answers[qi] === item.answer;
      if (ok) score++;
      const fb = form.querySelector(`.mcq-group[data-qi="${qi}"] .mcq-feedback`);
      fb.hidden = false;
      fb.className = `mcq-feedback explain-box${ok ? '' : ' wrong'}`;
      const correctLetter = String.fromCharCode(65 + item.answer);
      fb.innerHTML = `<p><span class="${ok ? 'correct-tag' : 'wrong-tag'}">${ok ? '✓ Chính xác' : `○ Chưa đúng (Đáp án: ${correctLetter})`}</span></p><p>${esc(item.explain)}</p>`;
    });
    form.querySelector('button[type="submit"]').disabled = true;
    const summary = container.querySelector('.mcq-summary');
    summary.innerHTML = `<div class="explain-box"><strong>Kết quả: ${score}/${questions.length} câu đúng</strong> · Đã lưu vào Tiến bộ.</div>`;
    if (!restoringQuiz) onComplete?.({ score, total: questions.length, answers });
  };
  persistQuizForm(form, namePrefix, container.querySelector('.mcq-summary'));
}

function renderInlinePractice({ container, lesson, data, save, esc, speak, speakSequence }) {
  const sections = [];
  const lessonQuiz = LESSON_QUIZZES[lesson.num];
  const grammarList = (lesson.grammarIds || []).map(id => GRAMMAR_UNITS.find(g => g.id === id)).filter(Boolean);
  const vocabList = (lesson.vocabIds || []).map(id => VOCAB_TOPICS.find(v => v.id === id)).filter(Boolean);
  const listeningList = (lesson.listeningIds || []).map(id => LISTENING_LESSONS.find(l => l.id === id)).filter(Boolean);
  const readingList = (lesson.readingIds || []).map(id => READING_LESSONS.find(r => r.id === id)).filter(Boolean);

  container.innerHTML = '';

  if (lessonQuiz) {
    const qEl = document.createElement('section');
    qEl.className = 'card section';
    qEl.innerHTML = `
      <span class="badge">BÀI TẬP RIÊNG CHO BÀI ${lesson.num} · ${lessonQuiz.questions.length} CÂU</span>
      <h3>${esc(lessonQuiz.title)}</h3>
      <div class="inline-quiz section"></div>
    `;
    renderMcqList({
      container: qEl.querySelector('.inline-quiz'),
      questions: lessonQuiz.questions,
      esc,
      namePrefix: `b${lesson.num}-own`,
      submitLabel: `Chấm điểm Bài ${lesson.num} & lưu`,
      onComplete: ({ score, total, answers }) => {
        data.studyHistory.push({ skill: `Bài ${lesson.num}`, title: lessonQuiz.title, at: Date.now(), score, total, answers });
        save();
      }
    });
    container.append(qEl);
  }

  if (!lessonQuiz && !grammarList.length && !vocabList.length && !listeningList.length && !readingList.length) {
    container.innerHTML = `
      <div class="card section">
        <h3>Ghi chú &amp; luyện tập cho ${esc(lesson.title)}</h3>
        <p class="muted">${esc(lesson.summary || 'Hãy xem kỹ video bài giảng ở trên, ghi lại từ mới hoặc cấu trúc hay gặp, sau đó đánh dấu đã học xong để chuyển sang bài tiếp theo.')}</p>
      </div>
    `;
    return;
  }

  grammarList.forEach(unit => {
    const el = document.createElement('section');
    el.className = 'card section';
    el.innerHTML = `
      <span class="badge">NGỮ PHÁP KÈM BÀI · ${esc(unit.stage)}</span>
      <h3>${esc(unit.title)}</h3>
      <p>${esc(unit.summary)}</p>
      <ul class="rule-list">${unit.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      ${unit.examples.map((ex, i) => `
        <div class="explain-box">
          <div class="row" style="justify-content:space-between">
            <strong lang="en">${esc(ex.en)}</strong>
            <button type="button" class="play-ex" data-ex="${i}">▶ Nghe</button>
          </div>
          <p class="muted" style="margin:6px 0 0">${esc(ex.vi)}</p>
        </div>
      `).join('')}
      <div class="inline-quiz section"></div>
    `;
    el.querySelectorAll('.play-ex').forEach(btn => {
      btn.onclick = () => speak(unit.examples[Number(btn.dataset.ex)].en, 0.85);
    });
    renderMcqList({
      container: el.querySelector('.inline-quiz'),
      questions: unit.quiz,
      esc,
      namePrefix: `b${lesson.num}-g-${unit.id}`,
      submitLabel: 'Chấm điểm ngữ pháp & lưu',
      onComplete: ({ score, total, answers }) => {
        data.studyHistory.push({ skill: 'Ngữ pháp', title: `B${lesson.num} · ${unit.title}`, at: Date.now(), score, total, answers });
        save();
      }
    });
    container.append(el);
  });

  vocabList.forEach(topic => {
    const el = document.createElement('section');
    el.className = 'card section';
    const knownSet = new Set(data.knownWords || []);
    el.innerHTML = `
      <span class="badge">TỪ VỰNG KÈM BÀI · ${esc(topic.stage)}</span>
      <h3>${esc(topic.title)}</h3>
      <div class="vocab-grid section">
        ${topic.words.map((w, wi) => {
          const known = knownSet.has(w.word);
          return `
            <div class="card">
              <div class="row" style="justify-content:space-between">
                <div><span class="vocab-word" lang="en">${esc(w.word)}</span> <span class="badge">${esc(w.pos)}</span><div class="vocab-ipa">${esc(w.ipa)}</div></div>
                <button type="button" class="play-word" data-wi="${wi}">▶</button>
              </div>
              <p style="margin:10px 0 4px"><strong>${esc(w.meaning)}</strong></p>
              <p class="muted" lang="en" style="margin:0 0 10px">${esc(w.ex)}</p>
              <button type="button" class="${known ? 'primary' : ''} mark-known" data-word="${esc(w.word)}">${known ? '✓ Đã thuộc' : 'Đánh dấu thuộc'}</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    el.querySelectorAll('.play-word').forEach(btn => {
      btn.onclick = () => {
        const w = topic.words[Number(btn.dataset.wi)];
        speak(`${w.word}. ${w.ex}`, 0.85);
      };
    });
    el.querySelectorAll('.mark-known').forEach(btn => {
      btn.onclick = () => {
        const w = btn.dataset.word;
        if (data.knownWords.includes(w)) data.knownWords = data.knownWords.filter(x => x !== w);
        else data.knownWords.push(w);
        save();
        const nowKnown = data.knownWords.includes(w);
        btn.classList.toggle('primary', nowKnown);
        btn.textContent = nowKnown ? '✓ Đã thuộc' : 'Đánh dấu thuộc';
      };
    });
    container.append(el);
  });

  listeningList.forEach(item => {
    const el = document.createElement('section');
    el.className = 'card section';
    const isPassage = Boolean(item.questions[0]?.multiQuestions);
    let rate = 0.75;
    if (isPassage) {
      const passage = item.questions[0];
      el.innerHTML = `
        <span class="badge">LUYỆN NGHE KÈM BÀI · ${esc(item.part)}</span>
        <h3>${esc(item.title)}</h3>
        <p class="notice">${esc(item.guide)}</p>
        <div class="row">
          <button type="button" class="primary play-passage">▶ Nghe đoạn audio</button>
          <button type="button" class="stop-audio">Dừng</button>
          <button type="button" class="rate-btn" data-rate="0.75">0.75×</button>
          <button type="button" class="rate-btn" data-rate="1">1×</button>
        </div>
        <details class="section"><summary>Xem bản chép lời (Transcript)</summary><div class="passage-box" lang="en">${passage.audioSegments.map(s => esc(s.text)).join('\n')}</div></details>
        <div class="inline-quiz section"></div>
      `;
      el.querySelector('.play-passage').onclick = () => speakSequence(passage.audioSegments, rate);
      el.querySelector('.stop-audio').onclick = () => window.speechSynthesis?.cancel();
      el.querySelectorAll('.rate-btn').forEach(b => (b.onclick = () => (rate = Number(b.dataset.rate))));
      renderMcqList({
        container: el.querySelector('.inline-quiz'),
        questions: passage.multiQuestions,
        esc,
        namePrefix: `b${lesson.num}-l-${item.id}`,
        submitLabel: 'Chấm bài nghe & lưu',
        onComplete: ({ score, total, answers }) => {
          data.studyHistory.push({ skill: 'Listening', title: `B${lesson.num} · ${item.title}`, at: Date.now(), score, total, answers });
          save();
        }
      });
    } else {
      el.innerHTML = `
        <span class="badge">LUYỆN NGHE KÈM BÀI · ${esc(item.part)}</span>
        <h3>${esc(item.title)}</h3>
        <p class="notice">${esc(item.guide)}</p>
        <div class="row" style="margin-bottom:10px">
          <button type="button" class="stop-audio">Dừng âm thanh</button>
          <span class="muted">Tốc độ:</span>
          <button type="button" class="rate-btn primary" data-rate="0.75">0.75× Chậm</button>
          <button type="button" class="rate-btn" data-rate="1">1× Chuẩn</button>
        </div>
        <form class="l-form">
          ${item.questions.map((q, qi) => `
            <div class="mcq-group" data-qi="${qi}">
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <strong>Câu ${qi + 1}</strong>
                <button type="button" class="primary play-q" data-qi="${qi}">▶ Nghe câu ${qi + 1}</button>
              </div>
              ${q.scene && PART1_SVGS[q.scene] ? PART1_SVGS[q.scene] : ''}
              ${q.sceneText ? `<p class="muted">${esc(q.sceneText)}</p>` : ''}
              <div class="mcq-options">
                ${q.options.map((opt, oi) => `<label class="mcq-option"><input type="radio" name="b${lesson.num}-lq-${qi}" value="${oi}" required><span lang="en">${esc(opt)}</span></label>`).join('')}
              </div>
              <div class="mcq-feedback" hidden></div>
            </div>
          `).join('')}
          <button type="submit" class="primary section">Chấm bài nghe &amp; lưu</button>
        </form>
        <div class="l-summary section" role="status"></div>
      `;
      el.querySelector('.stop-audio').onclick = () => window.speechSynthesis?.cancel();
      el.querySelectorAll('.rate-btn').forEach(b => {
        b.onclick = () => {
          rate = Number(b.dataset.rate);
          el.querySelectorAll('.rate-btn').forEach(x => x.classList.toggle('primary', Number(x.dataset.rate) === rate));
        };
      });
      el.querySelectorAll('.play-q').forEach(b => {
        b.onclick = () => speakSequence(item.questions[Number(b.dataset.qi)].audioSegments, rate);
      });
      const form = el.querySelector('.l-form');
      form.onsubmit = e => {
        e.preventDefault();
        const answers = item.questions.map((_, qi) => {
          const checked = form.querySelector(`input[name="b${lesson.num}-lq-${qi}"]:checked`);
          return checked ? Number(checked.value) : -1;
        });
        let score = 0;
        item.questions.forEach((q, qi) => {
          const ok = answers[qi] === q.answer;
          if (ok) score++;
          const fb = form.querySelector(`.mcq-group[data-qi="${qi}"] .mcq-feedback`);
          fb.hidden = false;
          fb.className = `mcq-feedback explain-box${ok ? '' : ' wrong'}`;
          fb.innerHTML = `<p><span class="${ok ? 'correct-tag' : 'wrong-tag'}">${ok ? '✓ Chính xác' : `○ Chưa đúng (Đáp án: ${q.options[q.answer]})`}</span></p><p>${esc(q.explain)}</p><pre class="passage-box" lang="en" style="margin:8px 0 0;padding:10px">${esc(q.transcript)}</pre>`;
        });
        form.querySelector('button[type="submit"]').disabled = true;
        if (!restoringQuiz) {
          data.studyHistory.push({ skill: 'Listening', title: `B${lesson.num} · ${item.title}`, at: Date.now(), score, total: item.questions.length, answers });
          save();
        }
        el.querySelector('.l-summary').innerHTML = `<div class="explain-box"><strong>Kết quả: ${score}/${item.questions.length} câu đúng</strong> · Đã lưu vào Tiến bộ.</div>`;
      };
      persistQuizForm(form, `b${lesson.num}-lq-${item.id}`, el.querySelector('.l-summary'));
    }
    container.append(el);
  });

  readingList.forEach(item => {
    const el = document.createElement('section');
    el.className = 'card section';
    el.innerHTML = `
      <span class="badge">LUYỆN ĐỌC KÈM BÀI · ${esc(item.part)}</span>
      <h3>${esc(item.title)}</h3>
      <p class="notice">${esc(item.guide)}</p>
      ${item.passage ? `<div class="passage-box" lang="en">${esc(item.passage)}</div>` : ''}
      <div class="inline-quiz section"></div>
    `;
    renderMcqList({
      container: el.querySelector('.inline-quiz'),
      questions: item.questions,
      esc,
      namePrefix: `b${lesson.num}-r-${item.id}`,
      submitLabel: 'Chấm bài đọc & lưu',
      onComplete: ({ score, total, answers }) => {
        data.studyHistory.push({ skill: 'Reading', title: `B${lesson.num} · ${item.title}`, at: Date.now(), score, total, answers });
        save();
      }
    });
    container.append(el);
  });

  return sections;
}

export function renderCourse({ app, data, save, esc, speak, speakSequence }) {
  bindQuizStore(data, save);
  data.watchedVideos ??= [];
  data.studyHistory ??= [];
  data.knownWords ??= [];

  const firstUnwatched = COURSE_VIDEOS.find(v => !data.watchedVideos.includes(v.num));
  let selectedNum = data.lastVideoNum || (firstUnwatched ? firstUnwatched.num : COURSE_VIDEOS[0].num);
  let activeGroup = 'all';
  let playbackRate = 1;
  const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  let videoRetry = 0;
  let renderedVideoNum = null;

  const draw = () => {
    const watchedSet = new Set(data.watchedVideos);
    const pct = Math.round((watchedSet.size / COURSE_VIDEOS.length) * 100);
    const current = COURSE_VIDEOS.find(v => v.num === selectedNum) || COURSE_VIDEOS[0];
    if (renderedVideoNum !== current.num) {
      renderedVideoNum = current.num;
      videoRetry = 0;
    }
    const currentIdx = COURSE_VIDEOS.findIndex(v => v.num === current.num);
    const isWatched = watchedSet.has(current.num);
    const groupObj = VIDEO_GROUPS.find(g => g.id === current.group);
    const filtered = activeGroup === 'all' ? COURSE_VIDEOS : COURSE_VIDEOS.filter(v => v.group === activeGroup);
    // Localhost plays the MP4s from /videos; the deployed site streams them via the /api/video edge proxy
    // (Google Drive blocks direct cross-site <video> playback and its embedded mobile viewer renders tiny).
    const useStream = !isLocalHost && Boolean(current.driveId);
    const videoMissing = !isLocalHost && !current.driveId; // not uploaded to the course Drive folder yet
    const videoUrl = useStream
      ? `/api/video?id=${encodeURIComponent(current.driveId)}${videoRetry ? `&r=${videoRetry}` : ''}`
      : `/videos/${encodeURIComponent(current.file)}`;
    const videoPoster = useStream ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(current.driveId)}&sz=w1280` : '';
    const hasPractice = Boolean(LESSON_QUIZZES[current.num] || current.grammarIds?.length || current.vocabIds?.length || current.listeningIds?.length || current.readingIds?.length);

    app.innerHTML = `
      <div class="top">
        <span>NSTH · TOEIC THẦN TỐC CHO NGƯỜI MẤT GỐC</span>
        <span class="pill">✦ ${watchedSet.size}/${COURSE_VIDEOS.length} bài (${pct}%)</span>
      </div>
      <span class="eyebrow">🎬 XEM VIDEO → 📄 ĐỌC TÀI LIỆU → ✏️ LÀM BÀI</span>
      <h1>Cùng học tiếng Anh nào! 🚀</h1>
      <p>Chọn một bài, xem video rồi làm bài tập ngay bên dưới. Học xong bấm “Đánh dấu đã học xong” để nhận dấu ✓ nhé!</p>

      ${todayPlan(data, esc)}

      <div class="card">
        <div class="row" style="justify-content:space-between">
          <div>
            <span class="eyebrow">⭐ HÀNH TRÌNH CỦA BẠN</span>
            <h3 style="margin:6px 0">${watchedSet.size} / ${COURSE_VIDEOS.length} bài hoàn thành · ${knownVocabCount(data)} từ đã thuộc</h3>
          </div>
          <button type="button" id="toggle-watched" class="${isWatched ? 'primary' : ''}">${isWatched ? '🎉 Đã học xong bài này' : '✅ Đánh dấu đã học xong'}</button>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <section class="card section video-player-card">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <div>
            <span class="badge">${esc(groupObj?.label || '')}</span>
            <h2 style="margin:10px 0 4px">${esc(current.title)}</h2>
            <p class="muted" style="margin:0">${current.sizeMB} MB${hasPractice ? ' · Có bài luyện ngay bên dưới' : ''}</p>
          </div>
          <div class="row">
            <button type="button" id="prev-video" ${currentIdx <= 0 ? 'disabled' : ''}>← Bài trước</button>
            <button type="button" id="next-video" ${currentIdx >= COURSE_VIDEOS.length - 1 ? 'disabled' : ''}>Bài tiếp →</button>
          </div>
        </div>

        ${videoMissing ? `
          <div class="video-coming-soon">
            <div style="font-size:48px">🎬</div>
            <strong>Video bài này đang được cập nhật</strong>
            <span>Bạn vẫn có thể làm bài tập bên dưới nhé! ✏️</span>
            ${hasPractice ? `<button type="button" id="jump-practice" style="margin-top:12px">↓ Xuống bài tập kèm theo</button>` : ''}
          </div>
        ` : `
          <video id="course-video" class="course-video" controls playsinline preload="metadata" controlslist="nodownload noremoteplayback" disablepictureinpicture oncontextmenu="return false" src="${videoUrl}"${videoPoster ? ` poster="${videoPoster}"` : ''}>
            Trình duyệt của bạn không hỗ trợ phát video MP4.
          </video>

          <div class="row" style="justify-content:space-between;margin-top:12px">
            <div class="row">
              <span class="muted">Tốc độ:</span>
              ${[0.75, 1, 1.25, 1.5, 2].map(r => `<button type="button" class="video-speed ${playbackRate === r ? 'primary' : ''}" data-rate="${r}">${r}×</button>`).join('')}
            </div>
            ${hasPractice ? `<button type="button" id="jump-practice">↓ Xuống bài tập kèm theo</button>` : ''}
          </div>
        `}

        ${current.pdfs?.length ? `
          <div class="explain-box section">
            <strong>Tài liệu PDF đi kèm bài này:</strong>
            <div class="row" style="margin-top:8px">
              ${current.pdfs.map(pdf => {
                const pdfUrl = !isLocalHost && DRIVE_PDF_IDS[pdf]
                  ? `https://drive.google.com/file/d/${DRIVE_PDF_IDS[pdf]}/view`
                  : `/attachments/${encodeURIComponent(pdf)}`;
                return `<a class="pdf-link" href="${pdfUrl}" target="_blank" rel="noopener">▤ ${esc(PDF_LABELS[pdf] || pdf)}</a>`;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </section>

      ${lessonWordsCard(data, current, esc)}

      <div id="inline-practice"></div>

      <h2 class="section">Danh sách 50 bài học</h2>
      <p class="muted">Bộ khóa học gốc đánh số từ Bài 1 đến Bài 55 nhưng không có Bài 20, 26, 33, 41 và 49, nên tổng cộng là 50 bài.</p>
      <div class="tabs" role="tablist">
        <button type="button" class="tab ${activeGroup === 'all' ? 'active' : ''}" data-group="all">Tất cả (${COURSE_VIDEOS.length})</button>
        ${VIDEO_GROUPS.map(g => {
          const count = COURSE_VIDEOS.filter(v => v.group === g.id).length;
          return `<button type="button" class="tab ${activeGroup === g.id ? 'active' : ''}" data-group="${g.id}">${esc(g.label)} (${count})</button>`;
        }).join('')}
      </div>

      <div class="video-list">
        ${filtered.map(v => {
          const active = v.num === current.num;
          const done = watchedSet.has(v.num);
          const tags = [];
          if (LESSON_QUIZZES[v.num]) tags.push(`${LESSON_QUIZZES[v.num].questions.length} câu BT`);
          if (v.pdfs?.length) tags.push(`${v.pdfs.length} PDF`);
          if (v.grammarIds?.length) tags.push('Ngữ pháp');
          if (v.vocabIds?.length || lessonTopics(v.num).length) tags.push('Từ vựng');
          if (v.listeningIds?.length) tags.push('Nghe');
          if (v.readingIds?.length) tags.push('Đọc');
          return `
            <button type="button" class="video-item ${active ? 'active' : ''} ${done ? 'done' : ''}" data-num="${v.num}">
              <span class="video-check">${done ? '✓' : active ? '▶' : String(v.num).padStart(2, '0')}</span>
              <span class="video-meta">
                <strong>${esc(v.title)}</strong>
                <small>${v.sizeMB} MB${tags.length ? ` · ${tags.join(' + ')}` : ''}</small>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    renderInlinePractice({
      container: app.querySelector('#inline-practice'),
      lesson: current,
      data,
      save,
      esc,
      speak,
      speakSequence
    });

    const videoEl = app.querySelector('#course-video');
    if (videoEl) {
      videoEl.playbackRate = playbackRate;
      data.videoPos ??= {};
      videoEl.onloadedmetadata = () => {
        videoEl.playbackRate = playbackRate;
        const pos = Number(data.videoPos[current.num]) || 0;
        if (pos > 5 && pos < videoEl.duration - 10) videoEl.currentTime = pos;
      };
      let lastSavedPos = 0;
      videoEl.ontimeupdate = () => {
        const t = videoEl.currentTime;
        if (Math.abs(t - lastSavedPos) >= 5) {
          lastSavedPos = t;
          data.videoPos[current.num] = Math.floor(t);
          save();
        }
        // Kids rarely press the "done" button: mark the lesson finished once 95% has been watched.
        if (videoEl.duration && t / videoEl.duration >= 0.95 && !data.watchedVideos.includes(current.num)) {
          data.watchedVideos.push(current.num);
          save();
          const toggle = app.querySelector('#toggle-watched');
          if (toggle) {
            toggle.textContent = '🎉 Đã học xong bài này';
            toggle.classList.add('primary');
          }
        }
      };
      videoEl.onended = () => {
        delete data.videoPos[current.num];
        save();
      };
      videoEl.onerror = () => {
        if (useStream && videoRetry < 1) {
          videoRetry += 1;
          draw();
          return;
        }
        if (videoEl.parentElement?.querySelector('.video-offline-note')) return;
        videoEl.insertAdjacentHTML('afterend', `
          <div class="explain-box wrong video-offline-note" style="margin-top:14px">
            <strong>Chưa tải được video bài này.</strong>
            <span>Kiểm tra kết nối mạng rồi thử lại sau ít phút.</span>
            <div style="margin-top:8px"><button type="button" id="retry-video">↻ Tải lại video</button></div>
          </div>
        `);
        app.querySelector('#retry-video')?.addEventListener('click', () => {
          videoRetry += 1;
          draw();
        });
      };
    }

    app.querySelectorAll('.video-speed').forEach(btn => {
      btn.onclick = () => {
        playbackRate = Number(btn.dataset.rate);
        if (videoEl) videoEl.playbackRate = playbackRate;
        app.querySelectorAll('.video-speed').forEach(b => b.classList.toggle('primary', Number(b.dataset.rate) === playbackRate));
      };
    });

    const jumpBtn = app.querySelector('#jump-practice');
    if (jumpBtn) {
      jumpBtn.onclick = () => app.querySelector('#inline-practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    app.querySelector('#toggle-watched').onclick = () => {
      if (data.watchedVideos.includes(current.num)) {
        data.watchedVideos = data.watchedVideos.filter(n => n !== current.num);
        if (data.daily) data.daily.lessons = data.daily.lessons.filter(n => n !== current.num);
      } else {
        data.watchedVideos.push(current.num);
        const day = dayNumber();
        if (data.daily?.day !== day) data.daily = { day, lessons: [] };
        if (!data.daily.lessons.includes(current.num)) data.daily.lessons.push(current.num);
      }
      save();
      draw();
    };

    const prevBtn = app.querySelector('#prev-video');
    if (prevBtn && currentIdx > 0) {
      prevBtn.onclick = () => {
        selectedNum = COURSE_VIDEOS[currentIdx - 1].num;
        data.lastVideoNum = selectedNum;
        save();
        draw();
      };
    }
    const nextBtn = app.querySelector('#next-video');
    if (nextBtn && currentIdx < COURSE_VIDEOS.length - 1) {
      nextBtn.onclick = () => {
        selectedNum = COURSE_VIDEOS[currentIdx + 1].num;
        data.lastVideoNum = selectedNum;
        save();
        draw();
      };
    }

    app.querySelectorAll('.tabs .tab').forEach(btn => {
      btn.onclick = () => {
        activeGroup = btn.dataset.group;
        draw();
      };
    });

    app.querySelectorAll('.video-item').forEach(btn => {
      btn.onclick = () => {
        selectedNum = Number(btn.dataset.num);
        data.lastVideoNum = selectedNum;
        save();
        draw();
        app.querySelector('.video-player-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  };

  draw();
}

// ---------- "Hôm nay học gì": lesson → vocabulary → weakest Part ----------
function todayPlan(data, esc) {
  const day = dayNumber();
  const isToday = ts => Math.floor(ts / 86400000) === day;
  const daily = data.daily?.day === day ? data.daily : { day, lessons: [] };
  const watched = data.watchedVideos || [];

  const next = COURSE_VIDEOS.find(v => !watched.includes(v.num));
  const doneLesson = daily.lessons.length ? COURSE_VIDEOS.find(v => v.num === daily.lessons.at(-1)) : null;
  const lesson = doneLesson || next;

  const v = vocabSnapshot(data);
  const topics = lessonTopics(lesson?.num);
  const vocabDone = v.due === 0 && v.newToday >= v.dailyGoal;
  const vocabText = [v.due ? `ôn ${v.due} từ đến hạn` : '', v.newToday < v.dailyGoal ? `học ${v.dailyGoal - v.newToday} từ mới` : ''].filter(Boolean).join(' + ');
  const vocabAttrs = !v.due && topics.length && lesson ? `data-go="vocab" data-vocab-topics="${topics.join(',')}" data-from="${lesson.num}"` : 'data-go="vocab"';

  const weak = weakestPart(data);
  const ready = readyTests(data);
  // Before any test matches what was learned, the third task is reviewing exercises of learned lessons.
  const review = ready.length ? null : lessonToReview(data);
  const practiced = (data.studyHistory || []).some(h => isToday(h.at) && (h.testId || (!ready.length && historyLesson(h))));
  const firstTest = MOCK_TESTS[0];
  const practiceItem = ready.length
    ? {
        title: practiced ? 'Đã luyện đề hôm nay' : weak ? `Luyện ${weak.part} – phần yếu nhất (${weak.pct}% đúng gần đây)` : `Làm đề ${ready[0].title}`,
        sub: weak ? `Lấy từ ${weak.total} câu ${weak.part} ở các lần làm đề gần nhất · không giới hạn giờ` : 'Đề này khớp với các bài bạn đã học. Sau khi làm, app sẽ gợi ý Part bạn sai nhiều nhất.',
        btn: practiced ? '' : weak ? `<button type="button" data-go="mock" data-mock-part="${esc(weak.part)}">Luyện ${esc(weak.part)} →</button>` : '<button type="button" data-go="mock">Làm đề →</button>'
      }
    : {
        title: practiced ? 'Đã ôn bài tập hôm nay' : review ? `Ôn lại bài tập ${review.lesson.title}` : `Làm bài tập ngay dưới video ${lesson ? `Bài ${lesson.num}` : ''}`,
        sub: review
          ? `${review.pct === null ? 'Bạn chưa làm bài tập của bài này' : `Lần gần nhất đúng ${review.pct}%`} · đề thi thử sẽ mở khi bạn học tới ${lessonRange(testLessons(firstTest))}`
          : `Đề thi thử là Reading Part 5–7, hợp khi bạn học tới ${lessonRange(testLessons(firstTest))}. Giờ cứ làm bài tập của từng bài.`,
        btn: practiced ? '' : review
          ? `<button type="button" data-go="home" data-lesson="${review.lesson.num}" data-practice="1">Ôn bài ${review.lesson.num} →</button>`
          : lesson ? `<button type="button" data-go="home" data-lesson="${lesson.num}" data-practice="1">Làm bài tập →</button>` : ''
      };

  const items = [
    {
      done: Boolean(doneLesson),
      icon: '🎬',
      title: doneLesson ? `Đã học xong ${doneLesson.title}` : next ? `Học ${next.title}` : 'Bạn đã học hết 50 bài 🎉',
      sub: doneLesson ? 'Muốn học thêm thì chọn bài tiếp theo bên dưới.' : next ? `${groupLabel(next.group)} · xem xong bấm “Đánh dấu đã học xong”` : 'Ôn lại bài cũ hoặc làm đề thi thử.',
      btn: !doneLesson && next ? `<button type="button" class="primary" data-go="home" data-lesson="${next.num}">Xem bài ${next.num} →</button>` : ''
    },
    {
      done: vocabDone,
      icon: '📚',
      title: vocabDone ? 'Đã xong từ vựng hôm nay' : `Từ vựng: ${vocabText}`,
      sub: topics.length ? `Từ mới ưu tiên theo Bài ${lesson.num}: ${topics.map(id => esc(topicInfo(id)?.title || id)).join(', ')}` : `${v.newToday}/${v.dailyGoal} từ mới hôm nay`,
      btn: vocabDone ? '' : `<button type="button" ${vocabAttrs}>${v.due ? 'Ôn tập ngay →' : 'Học từ →'}</button>`
    },
    {
      done: practiced,
      icon: ready.length ? '🎯' : '✏️',
      ...practiceItem
    }
  ];
  const doneCount = items.filter(i => i.done).length;
  return `
    <section class="card today-plan">
      <div class="row" style="justify-content:space-between">
        <div><span class="eyebrow">📅 HÔM NAY HỌC GÌ</span><h3 style="margin:6px 0 0">${doneCount === 3 ? 'Xong cả 3 việc hôm nay – tuyệt vời! 🌟' : `${doneCount}/3 việc đã xong`}</h3></div>
        <span class="pill">${ready.length ? 'Học → Ôn từ → Luyện Part yếu' : 'Học → Ôn từ → Ôn bài tập'}</span>
      </div>
      <ol class="today-list">
        ${items.map(i => `
          <li class="${i.done ? 'done' : ''}">
            <span class="today-tick" aria-hidden="true">${i.done ? '✓' : i.icon}</span>
            <span class="today-text"><strong>${i.title}</strong><small>${i.sub}</small></span>
            ${i.btn}
          </li>`).join('')}
      </ol>
    </section>`;
}

// Vocabulary topics that go with the open lesson.
function lessonWordsCard(data, lesson, esc) {
  const ids = lessonTopics(lesson.num);
  if (!ids.length) return '';
  const snap = vocabSnapshot(data, ids);
  return `
    <section class="card section lesson-words">
      <div class="row" style="justify-content:space-between">
        <div>
          <span class="eyebrow">📚 TỪ VỰNG CỦA BÀI NÀY</span>
          <h3 style="margin:6px 0 4px">${snap.total} từ · ${snap.known} đã thuộc · ${snap.seen} đã học${snap.due ? ` · <span class="due-text">${snap.due} từ cần ôn</span>` : ''}</h3>
        </div>
        <button type="button" class="primary" data-go="vocab" data-vocab-topics="${ids.join(',')}" data-from="${lesson.num}">Học &amp; ôn từ của bài →</button>
      </div>
      <div class="row">${ids.map(id => topicInfo(id)).filter(Boolean).map(t => `<span class="mock-chip">${t.emoji} ${esc(t.title)} <small>${t.count} từ</small></span>`).join('')}</div>
    </section>`;
}

// ---------- Roadmap 0 → 350 → 500 → 650 for the "Tiến bộ" page ----------
export function roadmapMarkup(data, esc) {
  const watched = data.watchedVideos || [];
  const list = stages();
  const currentIdx = Math.max(0, list.findIndex(st => st.lessons.some(n => !watched.includes(n))));
  const reading = latestReadingEstimate(data);
  const weak = weakestPart(data);
  const bar = (n, total) => `<div class="progress-bar"><div class="progress-fill" style="width:${total ? Math.round((n / total) * 100) : 0}%"></div></div>`;
  return `
    <h2 class="section">🗺️ Lộ trình của bạn</h2>
    <p class="muted">Mỗi chặng gồm các bài giảng và từ vựng đi kèm. Điểm Reading lấy từ lần thi thử đề Reading 100 câu gần nhất (ước tính).</p>
    <div class="roadmap">
      ${list.map((st, i) => {
        const done = st.lessons.filter(n => watched.includes(n)).length;
        const words = vocabSnapshot(data, st.topics);
        const next = st.lessons.find(n => !watched.includes(n));
        const state = i < currentIdx ? 'passed' : i === currentIdx ? 'current' : 'later';
        const readingLine = reading
          ? reading.scaled >= st.readingTarget
            ? `✅ Reading ≈ ${reading.scaled}/495 – đạt mục tiêu Reading ~${st.readingTarget} của chặng`
            : `Reading ≈ ${reading.scaled}/495 – còn ~${st.readingTarget - reading.scaled} điểm tới mục tiêu ~${st.readingTarget}`
          : `Mục tiêu Reading ~${st.readingTarget}/495 · làm đề Reading 100 câu để so sánh`;
        return `
          <div class="card roadmap-stage ${state}">
            <div class="row roadmap-head"><span class="badge">${esc(st.badge)}</span>${state === 'current' ? '<span class="roadmap-here">📍 Bạn đang ở đây</span>' : ''}</div>
            <h3 style="margin:10px 0 4px">${esc(st.title)}</h3>
            <p class="muted" style="margin:0 0 10px">${st.groups.map(g => esc(groupLabel(g))).join(' · ')}</p>
            <small>🎬 ${done}/${st.lessons.length} bài đã học</small>${bar(done, st.lessons.length)}
            <small>📚 ${words.known}/${words.total} từ đã thuộc (${words.seen} đã học)</small>${bar(words.known, words.total)}
            <p class="roadmap-reading">${readingLine}</p>
            ${state === 'current' && next ? `<button type="button" class="primary" data-go="home" data-lesson="${next}">Học tiếp Bài ${next} →</button>` : ''}
          </div>`;
      }).join('')}
    </div>
    ${weak ? `<div class="card section row" style="justify-content:space-between"><span>🎯 Part yếu nhất gần đây: <strong>${esc(weak.part)}</strong> (${weak.right}/${weak.total} câu đúng, ${weak.pct}%)</span><span class="row"><button type="button" data-go="mock" data-mock-part="${esc(weak.part)}">Luyện ${esc(weak.part)} →</button>${PART_GROUP[weak.part] ? `<button type="button" data-go="home" data-lesson="${lessonToRevise(weak.part, watched)}">📺 Học lại bài giảng</button>` : ''}</span></div>` : ''}`;
}

// ---------- Mock tests (Study4-style) ----------
// Reading raw score (0–100) → approximate TOEIC Reading scaled range (5–495).
// Unofficial reference table: ETS scales each form differently, so this is only an estimate.
const RC_SCALE = [
  [96, 460, 495], [91, 425, 490], [86, 395, 465], [81, 370, 440], [76, 335, 415],
  [71, 310, 390], [66, 280, 365], [61, 250, 335], [56, 220, 305], [51, 195, 270],
  [46, 165, 240], [41, 140, 215], [36, 115, 180], [31, 95, 145], [26, 75, 120],
  [21, 60, 95], [16, 45, 75], [11, 30, 55], [6, 15, 40], [1, 5, 30], [0, 5, 5]
];
export function estimateReading(raw) {
  const [, low, high] = RC_SCALE.find(([min]) => raw >= min);
  return { low, high, mid: Math.round((low + high) / 10) * 5 };
}

const qNumber = item => Number((item.q.match(/^(\d+)\./) || [])[1]) || null;
const isFullReading = test => test.questions.length === 100 && qNumber(test.questions[0]) === 101;

// Index of the passage each question belongs to (passages sit on the first question of a group).
function passageIndexes(test) {
  let last = null;
  return test.questions.map((q, i) => {
    if (q.passage) last = i;
    return last;
  });
}

// Part of a question: from the official numbering (101–200) when present, else from the test layout.
function partOf(test, qi, passageOf) {
  const n = qNumber(test.questions[qi]);
  if (n >= 101) return n <= 130 ? 'Part 5' : n <= 146 ? 'Part 6' : 'Part 7';
  if (passageOf[qi] === null) return 'Part 5';
  return /Part 7/.test(test.title) && !/Part 6/.test(test.title) ? 'Part 7' : 'Part 6';
}

// Part → question indexes of a test, in order.
function testParts(test) {
  const po = passageIndexes(test);
  const map = new Map();
  test.questions.forEach((_, qi) => {
    const p = partOf(test, qi, po);
    map.set(p, [...(map.get(p) || []), qi]);
  });
  return map;
}

// Weakest Part over the last 3 graded mock attempts (needs at least 3 questions of that Part).
export function weakestPart(data) {
  const ready = new Set(readyTests(data).map(t => t.id));
  const recent = (data.studyHistory || []).filter(h => h.parts && ready.has(h.testId)).slice(-3);
  const sum = {};
  for (const h of recent) {
    for (const [p, [right, total]] of Object.entries(h.parts)) {
      sum[p] ??= [0, 0];
      sum[p][0] += right;
      sum[p][1] += total;
    }
  }
  const rows = Object.entries(sum).filter(([, [, t]]) => t >= 3).map(([p, [r, t]]) => ({ part: `Part ${p}`, right: r, total: t, pct: Math.round((r / t) * 100) }));
  return rows.sort((a, b) => a.pct - b.pct)[0] || null;
}

// Test to practise a Part on: the one with that Part that was attempted least.
function practiceTestIndex(data, part) {
  const tries = id => (data.studyHistory || []).filter(h => h.testId === id).length;
  const watched = data.watchedVideos || [];
  let idx = MOCK_TESTS.map((t, i) => i).filter(i => testParts(MOCK_TESTS[i]).has(part) && isTestReady(MOCK_TESTS[i], watched));
  if (!idx.length) idx = MOCK_TESTS.map((t, i) => i).filter(i => testParts(MOCK_TESTS[i]).has(part));
  return idx.sort((a, b) => tries(MOCK_TESTS[a].id) - tries(MOCK_TESTS[b].id))[0] ?? -1;
}

// Latest Reading estimate from a full timed Reading test.
export function latestReadingEstimate(data) {
  return (data.studyHistory || []).filter(h => h.scaled).at(-1) || null;
}

function renderMockTests({ app, data, save, esc }) {
  clearMockTimer();
  data.studyHistory ??= [];

  const formatTime = sec => {
    const h = Math.floor(sec / 3600);
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return h ? `${h}:${m}:${s}` : `${m}:${s}`;
  };
  const fmtDate = ts => new Date(ts).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const testById = id => MOCK_TESTS.find(t => t.id === id);
  const partsOfTest = testParts; // part -> question indexes, in order

  // Older saved progress stored answers as { 'mq-3': '1' }; normalise to { 3: 1 }.
  const normaliseProgress = p => {
    if (!p) return p;
    p.mode ??= 'exam';
    p.flags ??= [];
    p.elapsedSec ??= 0;
    const answers = {};
    for (const [k, v] of Object.entries(p.answers || {})) answers[String(k).replace(/^mq-/, '')] = Number(v);
    p.answers = answers;
    return p;
  };

  // ---------- Test list ----------
  const drawList = () => {
    clearMockTimer();
    const inProgress = normaliseProgress(data.mockProgress);
    const history = data.studyHistory.filter(h => h.testId && testById(h.testId)).slice(-15).reverse();
    app.innerHTML = `
      <span class="eyebrow">⏱️ THỬ SỨC CÓ BẤM GIỜ</span>
      <h1>Thi thử – bạn làm được! 💪</h1>
      <p>Làm đề như thi thật: đồng hồ đếm ngược, phiếu trả lời để nhảy nhanh tới câu bất kỳ, đánh dấu câu cần xem lại. Nộp bài là có ngay <strong>điểm quy đổi TOEIC</strong> (đề Reading 100 câu), kết quả từng Part và chế độ xem lại câu sai. Muốn luyện nhẹ hơn thì chọn <strong>Luyện theo Part</strong> (không giới hạn giờ).</p>
      ${readyTests(data).length ? '' : `<div class="notice section">📌 Các đề ở đây là <strong>Reading Part 5–7</strong>, dùng kiến thức từ ${lessonRange(testLessons(MOCK_TESTS[0]))} trở đi. Bạn đang học ${(() => { const n = COURSE_VIDEOS.find(v => !(data.watchedVideos || []).includes(v.num)); return n ? `Bài ${n.num}` : 'các bài cuối'; })()}, nên làm bài tập ngay dưới video từng bài sẽ hợp hơn. Đề nào hợp với bài đã học sẽ có dấu ✅.</div>`}
      <div class="skill-grid section">
        ${MOCK_TESTS.map((t, i) => {
          const exams = data.studyHistory.filter(h => h.testId === t.id && (h.mode || 'exam') === 'exam');
          const best = exams.length ? exams.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a)) : null;
          const parts = [...partsOfTest(t).entries()];
          const resume = inProgress?.testId === t.id ? inProgress : null;
          const need = testLessons(t);
          const ready = isTestReady(t, data.watchedVideos || []);
          const missing = need.filter(n => !(data.watchedVideos || []).includes(n));
          return `
            <div class="card mock-card ${ready ? 'ready' : 'not-ready'}">
              <div class="row" style="gap:8px"><span class="badge">${esc(t.level)}</span>${ready ? '<span class="mock-ready">✅ Hợp với bài bạn đã học</span>' : ''}</div>
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.desc)}</p>
              <p class="mock-need">📘 Dùng kiến thức của <strong>${lessonRange(need)}</strong>${ready ? '' : ` · bạn còn ${missing.length} bài chưa học`}</p>
              ${ready ? '' : `<p class="mock-early">Học trước những bài này thì làm đề mới có ích. Vẫn có thể làm thử để biết trình độ.</p><button type="button" class="primary" data-go="home" data-lesson="${missing[0]}" style="margin-bottom:10px">📺 Học Bài ${missing[0]} trước</button>`}
              <p class="muted">Thời gian: <strong>${t.minutes} phút</strong> · ${t.questions.length} câu · ${parts.map(([p, qs]) => `${p}: ${qs.length}`).join(' · ')}</p>
              ${best ? `<p class="mock-best">🏆 Tốt nhất: <strong>${best.score}/${best.total}</strong>${isFullReading(t) ? ` · ≈ <strong>${estimateReading(best.score).mid}</strong>/495 điểm Reading` : ` (${Math.round((best.score / best.total) * 100)}%)`} · ${exams.length} lần thi</p>` : ''}
              <div class="row">
                ${resume ? `<button type="button" class="primary resume-mock" data-idx="${i}">▶ Làm tiếp ${resume.mode === 'exam' ? `(còn ${formatTime(resume.remainingSec)})` : '(luyện tập)'}</button>` : ''}
                <button type="button" class="${resume || !ready ? '' : 'primary'} start-mock" data-idx="${i}">${resume ? 'Thi lại từ đầu' : ready ? 'Thi thật – bấm giờ →' : 'Vẫn làm thử'}</button>
                ${parts.length > 1 || t.questions.length > 20 ? `<button type="button" class="practice-mock" data-idx="${i}">🎯 Luyện theo Part</button>` : ''}
              </div>
              <div class="mock-part-picker" data-idx="${i}" hidden>
                <p class="muted" style="margin:12px 0 6px">Chọn Part muốn luyện (không giới hạn giờ, chấm và giải thích như thi thật):</p>
                <div class="row">
                  ${parts.map(([p, qs]) => `<label class="mock-chip"><input type="checkbox" value="${esc(p)}" checked> ${esc(p)} <small>${qs.length} câu</small></label>`).join('')}
                </div>
                <button type="button" class="primary start-practice" data-idx="${i}" style="margin-top:10px">Bắt đầu luyện →</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <h2 class="section">📈 Lịch sử làm đề</h2>
      ${history.length ? `
        <div class="card mock-history">
          <table>
            <thead><tr><th>Ngày</th><th>Đề</th><th>Chế độ</th><th>Kết quả</th><th>Điểm ước tính</th><th>Thời gian</th></tr></thead>
            <tbody>
              ${history.map(h => `
                <tr>
                  <td>${fmtDate(h.at)}</td>
                  <td>${esc(h.title)}</td>
                  <td>${(h.mode || 'exam') === 'exam' ? 'Thi thật' : 'Luyện tập'}</td>
                  <td><strong>${h.score}/${h.total}</strong> (${Math.round((h.score / h.total) * 100)}%)</td>
                  <td>${h.scaled ? `≈ ${h.scaled}/495` : '–'}</td>
                  <td>${h.spentSec ? formatTime(h.spentSec) : '–'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>` : '<p class="muted">Chưa có lần làm đề nào. Làm đề đầu tiên để thấy tiến bộ ở đây nhé!</p>'}
    `;
    app.querySelectorAll('.resume-mock').forEach(b => (b.onclick = () => startTest(Number(b.dataset.idx))));
    app.querySelectorAll('.start-mock').forEach(b => (b.onclick = () => startTest(Number(b.dataset.idx), { fresh: true, mode: 'exam' })));
    app.querySelectorAll('.practice-mock').forEach(b => {
      b.onclick = () => {
        const picker = app.querySelector(`.mock-part-picker[data-idx="${b.dataset.idx}"]`);
        picker.hidden = !picker.hidden;
      };
    });
    app.querySelectorAll('.start-practice').forEach(b => {
      b.onclick = () => {
        const idx = Number(b.dataset.idx);
        const test = MOCK_TESTS[idx];
        const chosen = [...app.querySelectorAll(`.mock-part-picker[data-idx="${idx}"] input:checked`)].map(i => i.value);
        if (!chosen.length) return;
        const parts = partsOfTest(test);
        const qset = chosen.flatMap(p => parts.get(p)).sort((a, c) => a - c);
        startTest(idx, { fresh: true, mode: 'practice', qset, label: chosen.join(' + ') });
      };
    });
  };

  // ---------- Taking a test ----------
  const startTest = (idx, opts = {}) => {
    clearMockTimer();
    const test = MOCK_TESTS[idx];
    if (opts.fresh || data.mockProgress?.testId !== test.id) {
      data.mockProgress = {
        testId: test.id,
        mode: opts.mode || 'exam',
        qset: opts.qset || null,
        label: opts.label || '',
        answers: {},
        flags: [],
        remainingSec: test.minutes * 60,
        elapsedSec: 0
      };
      save();
    }
    const progress = normaliseProgress(data.mockProgress);
    const exam = progress.mode === 'exam';
    const qset = progress.qset || test.questions.map((_, i) => i);
    const passageOf = passageIndexes(test);
    const flags = new Set(progress.flags);
    let remainingSec = Math.max(1, Number(progress.remainingSec) || test.minutes * 60);
    let elapsedSec = Number(progress.elapsedSec) || 0;
    let paused = false;
    let submitted = false;
    const numberOf = (qi, pos) => qNumber(test.questions[qi]) || pos + 1;
    const title = exam ? test.title : `${test.title} · Luyện ${progress.label || 'tập'}`;

    let shownPassage = null;
    const questionsHtml = qset.map((qi, pos) => {
      const item = test.questions[qi];
      const pidx = passageOf[qi];
      let passageHtml = '';
      if (pidx !== null && pidx !== shownPassage) {
        shownPassage = pidx;
        passageHtml = `<div class="passage-box" data-pbox="${pidx}" lang="en">${esc(test.questions[pidx].passage)}</div>`;
      }
      return `
        ${passageHtml}
        <div class="mcq-group" data-qi="${qi}" data-pg="${pidx ?? ''}" id="mq-${qi}" tabindex="-1">
          <div class="mock-q-head">
            <span class="mock-q-no">Câu ${numberOf(qi, pos)}</span>
            <button type="button" class="mock-flag ${flags.has(qi) ? 'on' : ''}" data-qi="${qi}" aria-pressed="${flags.has(qi)}">🚩 ${flags.has(qi) ? 'Đã đánh dấu' : 'Đánh dấu'}</button>
          </div>
          <p class="mcq-title" lang="en">${esc(item.q)}</p>
          <div class="mcq-options">
            ${item.options.map((opt, oi) => `
              <label class="mcq-option">
                <input type="radio" name="mq-${qi}" value="${oi}" ${progress.answers[qi] === oi ? 'checked' : ''}>
                <span lang="en"><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</span>
              </label>`).join('')}
          </div>
          <div class="mcq-feedback" hidden></div>
        </div>`;
    }).join('');

    app.innerHTML = `
      <div class="mock-top">
        <div>
          <span class="badge">${exam ? esc(test.level) : '🎯 LUYỆN TẬP · KHÔNG GIỚI HẠN GIỜ'}</span>
          <h1 class="mock-title">${esc(title)}</h1>
        </div>
        <div class="row">
          <span class="pill mock-timer" id="mock-timer">⏱ ${formatTime(exam ? remainingSec : elapsedSec)}</span>
          <button type="button" id="mock-pause">Tạm dừng</button>
          <button type="button" id="mock-back">← Danh sách đề</button>
        </div>
      </div>
      <div id="mock-result"></div>
      <div class="mock-layout">
        <form id="mock-form" class="mock-questions">${questionsHtml}</form>
        <aside class="card mock-sheet" aria-label="Phiếu trả lời">
          <h3>Phiếu trả lời</h3>
          <p class="mock-sheet-stats" id="mock-stats"></p>
          <div class="mock-sheet-grid">
            ${qset.map((qi, pos) => `<button type="button" class="sheet-cell" data-qi="${qi}" title="Câu ${numberOf(qi, pos)}">${numberOf(qi, pos)}</button>`).join('')}
          </div>
          <p class="mock-legend" id="mock-legend"><span class="sw answered"></span>Đã làm <span class="sw flagged"></span>Đánh dấu <span class="sw"></span>Chưa làm</p>
          <button type="button" class="primary" id="mock-submit">Nộp bài</button>
        </aside>
      </div>
    `;

    const form = app.querySelector('#mock-form');
    const timerEl = app.querySelector('#mock-timer');
    const pauseBtn = app.querySelector('#mock-pause');
    const sheetCell = qi => app.querySelector(`.sheet-cell[data-qi="${qi}"]`);

    const refreshSheet = () => {
      let done = 0;
      qset.forEach(qi => {
        const answered = progress.answers[qi] !== undefined;
        if (answered) done++;
        const cell = sheetCell(qi);
        cell.classList.toggle('answered', answered);
        cell.classList.toggle('flagged', flags.has(qi));
      });
      app.querySelector('#mock-stats').textContent = `Đã làm ${done}/${qset.length}${flags.size ? ` · 🚩 ${flags.size} câu đánh dấu` : ''}`;
    };
    const persist = () => {
      progress.flags = [...flags];
      progress.remainingSec = remainingSec;
      progress.elapsedSec = elapsedSec;
      save();
    };
    refreshSheet();

    form.addEventListener('change', e => {
      if (e.target.type !== 'radio' || submitted) return;
      progress.answers[e.target.name.slice(3)] = Number(e.target.value);
      refreshSheet();
      persist();
    });
    form.addEventListener('submit', e => e.preventDefault());
    form.querySelectorAll('.mock-flag').forEach(btn => {
      btn.onclick = () => {
        if (submitted) return;
        const qi = Number(btn.dataset.qi);
        flags.has(qi) ? flags.delete(qi) : flags.add(qi);
        btn.classList.toggle('on', flags.has(qi));
        btn.setAttribute('aria-pressed', String(flags.has(qi)));
        btn.textContent = `🚩 ${flags.has(qi) ? 'Đã đánh dấu' : 'Đánh dấu'}`;
        refreshSheet();
        persist();
      };
    });
    app.querySelectorAll('.sheet-cell').forEach(cell => {
      cell.onclick = () => {
        const target = app.querySelector(`#mq-${cell.dataset.qi}`);
        target.hidden = false;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      };
    });

    // ---------- Grading ----------
    const grade = autoExpired => {
      if (submitted) return;
      submitted = true;
      clearMockTimer();
      const results = qset.map(qi => {
        const item = test.questions[qi];
        const val = progress.answers[qi] ?? -1;
        const status = val === -1 ? 'blank' : val === item.answer ? 'right' : 'wrong';
        const fb = form.querySelector(`.mcq-group[data-qi="${qi}"] .mcq-feedback`);
        const letter = String.fromCharCode(65 + item.answer);
        fb.hidden = false;
        fb.className = `mcq-feedback explain-box${status === 'right' ? '' : ' wrong'}`;
        fb.innerHTML = `<p><span class="${status === 'right' ? 'correct-tag' : 'wrong-tag'}">${status === 'right' ? '✓ Chính xác' : status === 'blank' ? `○ Chưa chọn (Đáp án: ${letter})` : `○ Chưa đúng (Đáp án: ${letter})`}</span></p><p>${esc(item.explain)}</p>`;
        const cell = sheetCell(qi);
        cell.classList.remove('answered');
        cell.classList.add(status);
        form.querySelector(`.mcq-group[data-qi="${qi}"]`).dataset.status = status;
        return { qi, val, status, part: partOf(test, qi, passageOf) };
      });
      form.querySelectorAll('input[type="radio"]').forEach(el => (el.disabled = true));
      form.querySelectorAll('.mock-flag').forEach(el => (el.disabled = true));
      pauseBtn.disabled = true;
      app.querySelector('#mock-submit').hidden = true;
      app.querySelector('#mock-legend').innerHTML = '<span class="sw right"></span>Đúng <span class="sw wrong"></span>Sai <span class="sw blank"></span>Bỏ trống';

      const score = results.filter(r => r.status === 'right').length;
      const total = results.length;
      const pct = Math.round((score / total) * 100);
      const spentSec = exam ? test.minutes * 60 - remainingSec : elapsedSec;
      const scaled = exam && isFullReading(test) ? estimateReading(score) : null;

      const byPart = new Map();
      results.forEach(r => {
        const s = byPart.get(r.part) || { right: 0, wrong: 0, blank: 0 };
        s[r.status]++;
        byPart.set(r.part, s);
      });
      data.studyHistory.push({
        skill: exam ? 'Thi thử PDF' : 'Luyện đề',
        parts: Object.fromEntries([...byPart].map(([p, st]) => [p.replace('Part ', ''), [st.right, st.right + st.wrong + st.blank]])),
        testId: test.id,
        title,
        at: Date.now(),
        score,
        total,
        answers: results.map(r => r.val),
        mode: progress.mode,
        spentSec,
        ...(scaled ? { scaled: scaled.mid } : {})
      });
      delete data.mockProgress;
      save();
      const count = st => results.filter(r => r.status === st).length;
      const wrongOrBlank = results.filter(r => r.status !== 'right').map(r => r.qi);

      const resultEl = app.querySelector('#mock-result');
      resultEl.innerHTML = `
        <div class="card mock-score">
          <div class="mock-score-main">
            <div>
              <span class="eyebrow">${autoExpired ? '⏰ HẾT GIỜ · ĐÃ TỰ NỘP BÀI' : '✅ ĐÃ NỘP BÀI'}</span>
              <div class="mock-score-big">${score}<span>/${total}</span></div>
              <p class="muted" style="margin:0">Đúng ${pct}% · Thời gian ${formatTime(spentSec)}${exam ? ` / ${formatTime(test.minutes * 60)}` : ''}</p>
            </div>
            ${scaled ? `
              <div class="mock-scaled">
                <small>Điểm Reading quy đổi</small>
                <strong>≈ ${scaled.mid}</strong><span>/495</span>
                <small>khoảng ${scaled.low}–${scaled.high}</small>
              </div>` : ''}
          </div>
          ${[...byPart.values()].some(st => st.right / (st.right + st.wrong + st.blank) < 0.6) ? '<p class="muted mock-note">Part nào dưới 60% có nút <strong>Học lại</strong>: mở bài giảng đầu tiên của Part đó mà bạn chưa đánh dấu học xong.</p>' : ''}
          ${scaled ? '<p class="muted mock-note">Điểm quy đổi là ước tính theo bảng tham khảo phổ biến; điểm thi thật do ETS chấm theo thang riêng của từng đề.</p>' : ''}
          <table class="mock-parts">
            <thead><tr><th>Phần</th><th>Đúng</th><th>Sai</th><th>Bỏ trống</th><th>Tỉ lệ đúng</th><th></th></tr></thead>
            <tbody>
              ${[...byPart.entries()].map(([p, s]) => {
                const n = s.right + s.wrong + s.blank;
                const r = Math.round((s.right / n) * 100);
                const lesson = r < 60 && PART_GROUP[p] ? lessonToRevise(p, data.watchedVideos || []) : null;
                const fix = lesson ? `<button type="button" class="mini-link" data-go="home" data-lesson="${lesson}" title="${esc(groupLabel(PART_GROUP[p]))}">📺 Học lại Bài ${lesson}</button>` : '';
                return `<tr><td><strong>${p}</strong></td><td>${s.right}</td><td>${s.wrong}</td><td>${s.blank}</td><td><div class="mock-bar"><span style="width:${r}%"></span></div> ${r}%</td><td>${fix}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
          <div class="row mock-filters" role="group" aria-label="Lọc câu khi xem lại">
            <span class="muted">Xem lại:</span>
            <button type="button" class="mock-filter active" data-f="all">Tất cả (${total})</button>
            <button type="button" class="mock-filter" data-f="wrong">Sai (${count('wrong')})</button>
            <button type="button" class="mock-filter" data-f="blank">Bỏ trống (${count('blank')})</button>
            <button type="button" class="mock-filter" data-f="flag">Đã đánh dấu (${flags.size})</button>
          </div>
          <div class="row" style="margin-top:12px">
            ${wrongOrBlank.length ? `<button type="button" class="primary" id="mock-redo-wrong">🔁 Luyện lại ${wrongOrBlank.length} câu sai / bỏ trống</button>` : ''}
            <button type="button" id="mock-retry">Làm lại cả đề</button>
            <button type="button" id="mock-list">Chọn đề khác</button>
          </div>
        </div>
      `;

      const applyFilter = f => {
        resultEl.querySelectorAll('.mock-filter').forEach(b => b.classList.toggle('active', b.dataset.f === f));
        const groups = [...form.querySelectorAll('.mcq-group')];
        groups.forEach(g => {
          const qi = Number(g.dataset.qi);
          g.hidden = !(f === 'all' || (f === 'flag' ? flags.has(qi) : g.dataset.status === f));
        });
        form.querySelectorAll('.passage-box[data-pbox]').forEach(box => {
          box.hidden = !groups.some(g => !g.hidden && g.dataset.pg === box.dataset.pbox);
        });
        app.querySelectorAll('.sheet-cell').forEach(c => {
          const g = form.querySelector(`#mq-${c.dataset.qi}`);
          c.classList.toggle('dim', g.hidden);
        });
      };
      resultEl.querySelectorAll('.mock-filter').forEach(b => (b.onclick = () => applyFilter(b.dataset.f)));
      resultEl.querySelector('#mock-redo-wrong')?.addEventListener('click', () =>
        startTest(idx, { fresh: true, mode: 'practice', qset: wrongOrBlank, label: 'câu sai' }));
      resultEl.querySelector('#mock-retry').onclick = () => startTest(idx, { fresh: true, mode: progress.mode, qset: progress.qset, label: progress.label });
      resultEl.querySelector('#mock-list').onclick = drawList;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    app.querySelector('#mock-submit').onclick = () => {
      const left = qset.filter(qi => progress.answers[qi] === undefined).length;
      const msg = left ? `Bạn còn ${left} câu chưa làm. Vẫn nộp bài?` : 'Nộp bài và xem kết quả?';
      if (window.confirm(msg)) grade(false);
    };
    pauseBtn.onclick = () => {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
      form.classList.toggle('mock-paused', paused);
    };
    app.querySelector('#mock-back').onclick = () => {
      persist();
      drawList();
    };

    activeMockTimer = setInterval(() => {
      if (!document.body.contains(timerEl)) {
        clearMockTimer();
        return;
      }
      if (paused || submitted) return;
      if (exam) remainingSec = Math.max(0, remainingSec - 1);
      else elapsedSec++;
      timerEl.textContent = `⏱ ${formatTime(exam ? remainingSec : elapsedSec)}`;
      if ((exam ? remainingSec : elapsedSec) % 5 === 0 && data.mockProgress === progress) persist();
      if (exam && remainingSec <= 300) timerEl.classList.add('warn');
      if (exam && remainingSec === 0) grade(true);
    }, 1000);
  };

  // Opened from "Hôm nay học gì": go straight to practising one Part (unless a test is in progress).
  const focus = data.mockFocus;
  delete data.mockFocus;
  if (focus?.part && !data.mockProgress) {
    const idx = practiceTestIndex(data, focus.part);
    if (idx >= 0) return startTest(idx, { fresh: true, mode: 'practice', qset: testParts(MOCK_TESTS[idx]).get(focus.part), label: focus.part });
  }
  drawList();
}

export function renderSkill({ page, app, data, save, esc, speak, speakSequence, start }) {
  clearMockTimer();
  bindQuizStore(data, save);
  data.studyHistory ??= [];
  data.knownWords ??= [];
  data.watchedVideos ??= [];

  if (page === 'mock') {
    return renderMockTests({ app, data, save, esc });
  }

  if (page === 'vocab') {
    return renderVocab({ app, data, save, esc, speak });
  }

  if (page === 'speaking') {
    app.insertAdjacentHTML('beforeend', `
      <span class="eyebrow">🎤 LUYỆN NÓI</span>
      <h1>Speaking giao tiếp công sở</h1>
      <p>Luyện nói câu ngắn theo khung mẫu để nhớ từ vựng TOEIC lâu hơn và tự tin giao tiếp nơi làm việc.</p>
      <div class="hero">
        <div>
          <span class="eyebrow">🌱 MỖI NGÀY MỘT CHÚT</span>
          <h2>Nói câu ngắn chuẩn mẫu TOEIC</h2>
          <p>Luyện nói 5–10 phút mỗi ngày giúp nhớ sâu từ vựng và cấu trúc ngữ pháp trong các bài video.</p>
          <button class="primary" id="speaking-start">Bắt đầu nói với Alex ↗</button>
        </div>
        <div class="orb">〰</div>
      </div>
      <section class="card">
        <h3>4 khung câu cho người mất gốc</h3>
        <div class="vocab-grid">
          ${TOEIC_SPEAKING_FRAMES.map(f => `<div class="explain-box"><strong>${esc(f.label)}</strong><p lang="en" style="margin:6px 0 0">${esc(f.frame)}</p></div>`).join('')}
        </div>
      </section>
      <h2 class="section">Tình huống công sở gợi ý</h2>
      <div class="grid">
        ${[
          [0, 'Giới thiệu bản thân', 'Tên, phòng ban và công việc chính bằng thì hiện tại đơn.'],
          [7, 'Làm quen đồng nghiệp', 'Hỏi thăm vai trò và giao tiếp lịch sự nơi công sở.'],
          [13, 'Báo cáo tiến độ', 'Dùng thì quá khứ đơn / hiện tại hoàn thành báo cáo việc đã xong.']
        ].map(([id, title, desc]) => `<div class="card"><h3>${title}</h3><p>${desc}</p><button data-speaking="${id}">Luyện tình huống →</button></div>`).join('')}
      </div>
      <p class="notice section">Sửa câu dùng bộ quy tắc offline trên máy; app chưa chấm điểm phát âm TOEIC Speaking chính thức.</p>
    `);
    app.querySelector('#speaking-start').onclick = () => start(0);
    app.querySelectorAll('[data-speaking]').forEach(b => (b.onclick = () => start(Number(b.dataset.speaking))));
    return;
  }

  return renderCourse({ app, data, save, esc, speak, speakSequence });
}
