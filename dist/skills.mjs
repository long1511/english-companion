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

// Full ETS Reading tests first, then the shorter course practice tests.
const MOCK_TESTS = [...ETS_TESTS, ...PDF_MOCK_TESTS];
import { renderVocab, knownVocabCount, TOTAL_WORDS } from './vocab.mjs';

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
          if (v.vocabIds?.length) tags.push('Từ vựng');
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
      if (data.watchedVideos.includes(current.num)) data.watchedVideos = data.watchedVideos.filter(n => n !== current.num);
      else data.watchedVideos.push(current.num);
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

function renderMockTests({ app, data, save, esc }) {
  clearMockTimer();
  data.studyHistory ??= [];
  let activeTestIdx = null;
  let remainingSec = 0;
  let paused = false;
  let submitted = false;

  const formatTime = sec => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const drawList = () => {
    clearMockTimer();
    activeTestIdx = null;
    app.innerHTML = `
      <span class="eyebrow">⏱️ THỬ SỨC CÓ BẤM GIỜ</span>
      <h1>Thi thử – bạn làm được! 💪</h1>
      <p>Làm đề như thi thật: có đồng hồ đếm ngược, chấm điểm ngay và xem đáp án từng câu. Đề <strong>ETS 기출</strong> là đề Reading đầy đủ 100 câu (75 phút); các đề ngắn bên dưới lấy từ tài liệu của khóa học.</p>
      <div class="skill-grid section">
        ${MOCK_TESTS.map((t, i) => {
          const attempts = (data.studyHistory || []).filter(h => h.testId === t.id);
          const best = attempts.length ? Math.max(...attempts.map(a => Math.round((a.score / a.total) * 100))) : null;
          const inProgress = data.mockProgress?.testId === t.id ? data.mockProgress : null;
          return `
            <div class="card">
              <span class="badge">${esc(t.level)}</span>
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.desc)}</p>
              <p class="muted">Thời gian: <strong>${t.minutes} phút</strong> · Nguồn: ${esc(t.source)}${best !== null ? ` · Cao nhất: <strong>${best}%</strong>` : ''}</p>
              <button type="button" class="primary start-mock" data-idx="${i}">${inProgress ? `▶ Làm tiếp (còn ${formatTime(inProgress.remainingSec)})` : 'Bắt đầu bấm giờ →'}</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    app.querySelectorAll('.start-mock').forEach(btn => {
      btn.onclick = () => startTest(Number(btn.dataset.idx));
    });
  };

  const startTest = (idx, fresh = false) => {
    clearMockTimer();
    activeTestIdx = idx;
    const test = MOCK_TESTS[idx];
    if (fresh || data.mockProgress?.testId !== test.id) {
      data.mockProgress = { testId: test.id, answers: {}, remainingSec: test.minutes * 60 };
      save();
    }
    const progress = data.mockProgress;
    remainingSec = Math.max(1, Number(progress.remainingSec) || test.minutes * 60);
    paused = false;
    submitted = false;

    app.innerHTML = `
      <div class="row" style="justify-content:space-between;align-items:center">
        <div>
          <span class="badge">${esc(test.level)}</span>
          <h1 style="font-size:28px;margin:8px 0 4px">${esc(test.title)}</h1>
        </div>
        <div class="row">
          <span class="pill" id="mock-timer" style="font-size:18px;font-weight:700;color:#284e40">⏱ ${formatTime(remainingSec)}</span>
          <button type="button" id="mock-pause">Tạm dừng</button>
          <button type="button" id="mock-back">← Danh sách đề</button>
        </div>
      </div>

      <form id="mock-form" class="section">
        ${test.questions.map((item, qi) => `
          ${item.passage ? `<div class="passage-box" lang="en">${esc(item.passage)}</div>` : ''}
          <div class="mcq-group" data-qi="${qi}">
            <p class="mcq-title" lang="en">${esc(item.q)}</p>
            <div class="mcq-options">
              ${item.options.map((opt, oi) => `
                <label class="mcq-option">
                  <input type="radio" name="mq-${qi}" value="${oi}">
                  <span lang="en"><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</span>
                </label>
              `).join('')}
            </div>
            <div class="mcq-feedback" hidden></div>
          </div>
        `).join('')}
        <button type="submit" id="mock-submit" class="primary section">Nộp bài &amp; xem giải thích</button>
      </form>
      <div id="mock-result" class="section" role="status"></div>
    `;

    const timerEl = app.querySelector('#mock-timer');
    const pauseBtn = app.querySelector('#mock-pause');
    const form = app.querySelector('#mock-form');

    for (const [name, value] of Object.entries(progress.answers || {})) {
      const input = form.querySelector(`input[name="${CSS.escape(name)}"][value="${CSS.escape(String(value))}"]`);
      if (input) input.checked = true;
    }
    form.addEventListener('change', e => {
      if (e.target.type !== 'radio' || submitted) return;
      progress.answers[e.target.name] = e.target.value;
      progress.remainingSec = remainingSec;
      save();
    });

    const grade = autoExpired => {
      if (submitted) return;
      submitted = true;
      clearMockTimer();
      let score = 0;
      const answers = test.questions.map((item, qi) => {
        const checked = form.querySelector(`input[name="mq-${qi}"]:checked`);
        const val = checked ? Number(checked.value) : -1;
        const ok = val === item.answer;
        if (ok) score++;
        const fb = form.querySelector(`.mcq-group[data-qi="${qi}"] .mcq-feedback`);
        fb.hidden = false;
        fb.className = `mcq-feedback explain-box${ok ? '' : ' wrong'}`;
        const correctLetter = String.fromCharCode(65 + item.answer);
        fb.innerHTML = `<p><span class="${ok ? 'correct-tag' : 'wrong-tag'}">${ok ? '✓ Chính xác' : val === -1 ? `○ Chưa chọn (Đáp án: ${correctLetter})` : `○ Chưa đúng (Đáp án: ${correctLetter})`}</span></p><p>${esc(item.explain)}</p>`;
        return val;
      });
      form.querySelectorAll('input[type="radio"]').forEach(el => (el.disabled = true));
      app.querySelector('#mock-submit').disabled = true;
      pauseBtn.disabled = true;

      const pct = Math.round((score / test.questions.length) * 100);
      const spentSec = test.minutes * 60 - remainingSec;
      data.studyHistory.push({
        skill: 'Thi thử PDF',
        testId: test.id,
        title: test.title,
        at: Date.now(),
        score,
        total: test.questions.length,
        answers
      });
      delete data.mockProgress;
      save();

      app.querySelector('#mock-result').innerHTML = `
        <div class="card">
          <h2>${autoExpired ? 'Hết giờ! ' : ''}Kết quả: ${score}/${test.questions.length} câu đúng (${pct}%)</h2>
          <p class="muted">Thời gian làm bài: ${formatTime(spentSec)} / ${formatTime(test.minutes * 60)} · Đã lưu vào Tiến bộ.</p>
          <div class="row">
            <button type="button" id="mock-retry" class="primary">Làm lại đề này</button>
            <button type="button" id="mock-list">Chọn đề khác</button>
          </div>
        </div>
      `;
      app.querySelector('#mock-retry').onclick = () => startTest(idx, true);
      app.querySelector('#mock-list').onclick = drawList;
      app.querySelector('#mock-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    form.onsubmit = e => {
      e.preventDefault();
      grade(false);
    };

    pauseBtn.onclick = () => {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
    };

    app.querySelector('#mock-back').onclick = drawList;

    activeMockTimer = setInterval(() => {
      if (!document.body.contains(timerEl)) {
        clearMockTimer();
        return;
      }
      if (paused || submitted) return;
      remainingSec = Math.max(0, remainingSec - 1);
      timerEl.textContent = `⏱ ${formatTime(remainingSec)}`;
      if (remainingSec % 5 === 0 && data.mockProgress === progress) {
        progress.remainingSec = remainingSec;
        save();
      }
      if (remainingSec <= 60) timerEl.style.color = '#a83c2b';
      if (remainingSec === 0) grade(true);
    }, 1000);
  };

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
