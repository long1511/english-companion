import { checkSentence } from './corrections.mjs';
import { renderCourse, renderSkill, studySummary } from './skills.mjs';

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

let stored;
try {
  stored = JSON.parse(localStorage.getItem('companion-local'));
} catch {}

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

let page = 'home';
let session = null;
let recognition = null;
let slow = false;
let captions = true;

const app = document.querySelector('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function save() {
  try {
    localStorage.setItem('companion-local', JSON.stringify(data));
  } catch {
    alert('Trình duyệt không cho lưu dữ liệu.');
  }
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
    <h1>Tiến độ chinh phục TOEIC ${esc(data.targetScore || '650')}.</h1>
    <p>Dữ liệu học tập được lưu cục bộ trên trình duyệt này. Ôn lại câu sai và phần giải thích để lên điểm bền vững.</p>
    <div class="skill-grid">
      ${summary.map(s => `
        <div class="card">
          <h3>${esc(s.label)}</h3>
          <p class="stats" style="margin:8px 0">${s.count}</p>
          <p class="muted">${s.extra ? esc(s.extra) : 'lượt luyện đã lưu'}</p>
        </div>
      `).join('')}
    </div>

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
    <h1>Thiết lập lộ trình học.</h1>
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
      <h2>Dữ liệu của bạn</h2>
      <p>Lịch sử bài làm, từ vựng đã thuộc và hội thoại lưu tại trình duyệt này. App không lưu bản ghi âm.</p>
      <button id="clear">Xóa toàn bộ lịch sử học</button>
    </div>
  `;
  document.querySelector('#settings').onsubmit = e => {
    e.preventDefault();
    Object.assign(data, Object.fromEntries(new FormData(e.target)));
    save();
    document.querySelector('#saved').textContent = 'Đã lưu thiết lập lộ trình TOEIC.';
  };
  document.querySelector('#clear').onclick = () => {
    if (confirm('Xóa toàn bộ kết quả Lấy gốc, Listening, Reading, từ vựng đã thuộc và lịch sử Speaking?')) {
      data.history = [];
      data.studyHistory = [];
      data.knownWords = [];
      data.watchedVideos = [];
      data.lastVideoNum = 1;
      save();
      render();
    }
  };
}

function render() {
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  app.innerHTML = `<div class="top"><span>GIÁO TRÌNH TOEIC ${esc(data.targetScore || '650')}</span><span class="pill">✦ ${data.duration} phút / ngày</span></div>`;

  if (page === 'home') renderHome();
  else if (page === 'topics') {
    app.innerHTML += `<h1>Hội thoại công sở &amp; đời sống.</h1><p>20 tình huống bổ trợ phản xạ nói và dùng từ vựng TOEIC.</p><div class="grid">${topics.map((_, i) => topicCard(i)).join('')}</div>`;
  } else if (page === 'chat') {
    app.innerHTML += `<span class="eyebrow">SPEAKING BỔ TRỢ CÙNG ALEX</span><h1>${esc(topics[session.topic])}</h1><p>Mục tiêu cho người mất gốc: nói 1–2 câu đơn rõ chủ ngữ &amp; động từ, sau đó mở rộng với "because...".</p><div class="card"><div class="row"><span class="pill">Alex · English companion</span><button id="captions">${captions ? 'Ẩn' : 'Hiện'} phụ đề</button><button id="speed">${slow ? '0.75×' : '1×'} tốc độ</button><button id="replay">↻ Nghe lại</button></div><div class="chat" aria-live="polite">${session.messages.map(m => `<div class="bubble ${m.role}">${m.role === 'user' || captions ? esc(m.text) : '♫ Alex đang nói — bấm nghe lại để nghe.'}</div>`).join('')}</div><label for="draft">Lời của bạn — có thể sửa trước khi gửi</label><textarea id="draft" placeholder="Nói bằng micro hoặc nhập câu trả lời tiếng Anh…"></textarea><p id="status" role="status" class="muted">Micro tùy thuộc hỗ trợ của trình duyệt.</p><div class="row"><button id="mic" class="mic">◉ Giữ để nói</button><button id="send" class="primary">Gửi câu trả lời ↗</button><button id="hint">Tôi bị bí</button><button id="translate">Gợi ý tiếng Việt</button></div><div id="help"></div></div><div class="row section"><button id="finish">Kết thúc &amp; lưu buổi học</button><span class="muted">${session.messages.filter(m => m.role === 'user').length} lượt trả lời</span></div>`;
    bindChat();
    showCorrections();
  } else if (page === 'progress') {
    renderProgress();
  } else if (page === 'settings') {
    renderSettings();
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

document.querySelectorAll('nav button').forEach(b => {
  b.onclick = () => {
    recognition?.abort();
    window.speechSynthesis?.cancel();
    page = b.dataset.page;
    render();
  };
});

render();
