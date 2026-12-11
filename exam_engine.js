/**
 * Единый движок финального экзамена по Экономике (AlmaU)
 * - При каждом входе / открытии страницы — чистое окно выбора студента
 * - Только после выбора студента и нажатия «Подтвердить» открываются задания и запускается таймер 50:00
 * - После отправки таймер останавливается
 */

const EXAM_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyQQJhPVp3LaECyqpb8tNnMQuMCLaUcKxChiDQFJbp3KoBLylw15XRN-MUH-Hvb71833A/exec";
const EXAM_DURATION_MS = 50 * 60 * 1000;
const EXAM_STORAGE_KEY = "almau_econ_final_2026_gate_v3";
const EXAM_PENALTY_3_LEAVES = 15;

const STUDENTS_EXAM = [
  { id: 0, name: "Замотина Дарья Астемировна (ТЕСТ)" },
  { id: 1, name: "Абдихай Салтанат Жалғасқызы" },
  { id: 2, name: "Абдрахманов Бабур Хамза улы" },
  { id: 3, name: "Адильхан Надия Берікқызы" },
  { id: 4, name: "Альдада Хебаталла с.м." },
  { id: 5, name: "Бахытов Алимжан Бахыткалиулы" },
  { id: 6, name: "Белачев Нигус Дамте" },
  { id: 7, name: "Жұмажан Осман Дарменұлы" },
  { id: 8, name: "Замотина Дарья Астемировна (Отчислен)" },
  { id: 9, name: "Кабдрахманова Ажар Ниязовна" },
  { id: 10, name: "Ким Есфирь Севастьяновна" },
  { id: 11, name: "Кожахметова Малика Азаматовна" },
  { id: 12, name: "Көшкінбай Айару Арманқызы" },
  { id: 13, name: "Сериккалиева Еңлік Думанқызы" },
  { id: 14, name: "Степанченко Савелий Дмитриевич" },
  { id: 15, name: "Сулейменова Айдана Нурлановна" },
  { id: 16, name: "Толстова Эвелина Евгеньевна" },
  { id: 17, name: "Хирана Касита Путри" },
  { id: 18, name: "Хусаинова Адия Галимовна" },
  { id: 19, name: "Шабанов Анварбек" },
  { id: 20, name: "Югай Ксения Альбертовна" },
  { id: 21, name: "Джұмағұл Әмірлан Мағауияұлы" }
];

const I18N = {
  ru: {
    examBadge: "ЭКЗАМЕН • ЭКОНОМИКА",
    gateTitle: "Вход в экзамен: выбор студента",
    gateDesc: "Сначала выберите свою фамилию из списка и нажмите «Подтвердить». После этого откроются задания и запустится таймер на 50 минут.",
    studentLbl: "Студент:",
    confirmBtn: "Подтвердить",
    notConfirmedPill: "Студент не подтверждён",
    confirmedPill: (id, name) => `#${id} — ${name}`,
    calcBtn: "Калькулятор",
    timeLbl: "Осталось:",
    timeDone: "ОТПРАВЛЕНО",
    proctorNote: "⚠ Выход со вкладки фиксируется системой контроля",
    tabs: ["Задание 1 (Микро)", "Задание 2 (Микро)", "Задание 3 (Макро)", "Задание 4 (Макро)"],
    finalHint: "Заполните все 4 задания во вкладках выше и нажмите единую кнопку отправки в конце экзамена.",
    submitAllTxt: "Завершить экзамен и отправить все ответы",
    selectPlaceholder: "— Выберите свою фамилию из списка —",
    errNeedSelect: "⚠ Сначала выберите фамилию из списка, а затем нажмите «Подтвердить».",
    readyFmt: (n) => `Заполнено: ${n}/4`,
    wordsFmt: (w) => w < 30 ? `${w} слов (мин. 30, цель 30–50)` : w <= 50 ? `${w} слов (оптимально 30–50)` : `${w} слов (засчитывается)`,
    errSelectStudent: "⚠ Сначала выберите свою фамилию и подтвердите вход!",
    sending: "⏳ Отправка итоговой работы в ведомость преподавателя...",
    submittedOk: (done) => `✅ Отправлено в таблицу преподавателя! Заполнено заданий: ${done} из 4.`,
    offlineSaved: (done) => `⚠ Нет интернета: ответы сохранены на устройстве (заполнено ${done}/4). Нажмите отправку повторно при появлении сети.`
  },
  en: {
    examBadge: "FINAL EXAM • ECONOMICS",
    gateTitle: "Exam Entry: Select Student",
    gateDesc: "First select your name from the list and click \"Confirm\". Only then will the tasks open and the 50-minute timer start.",
    studentLbl: "Student:",
    confirmBtn: "Confirm",
    notConfirmedPill: "Student not confirmed",
    confirmedPill: (id, name) => `#${id} — ${name}`,
    calcBtn: "Calculator",
    timeLbl: "Time left:",
    timeDone: "SUBMITTED",
    proctorNote: "⚠ Tab switching is monitored by proctoring",
    tabs: ["Task 1 (Micro)", "Task 2 (Micro)", "Task 3 (Macro)", "Task 4 (Macro)"],
    finalHint: "Complete all 4 tasks in the tabs above and click the single submit button at the end of the exam.",
    submitAllTxt: "Finish Exam & Submit All Answers",
    selectPlaceholder: "— Select your name from the list —",
    errNeedSelect: "⚠ Select your name from the list first, then click \"Confirm\".",
    readyFmt: (n) => `Filled: ${n}/4`,
    wordsFmt: (w) => w < 30 ? `${w} words (min 30, target 30–50)` : w <= 50 ? `${w} words (optimal 30–50)` : `${w} words (accepted)`,
    errSelectStudent: "⚠ Please select your name and confirm entry first!",
    sending: "⏳ Submitting your exam package to the instructor's gradebook...",
    submittedOk: (done) => `✅ Sent to instructor's gradebook! Tasks completed: ${done} of 4.`,
    offlineSaved: (done) => `⚠ No internet: answers saved locally (${done}/4 filled). Click submit again once online.`
  }
};

let examState = {
  lang: 'ru',
  studentId: -1,
  studentName: '',
  confirmed: false,
  lockedStudent: false,
  startTime: null,
  tabLeaves: 0,
  submitted: false,
  drafts: {}
};

let examTimerInterval = null;

function createFreshState(lang = 'ru') {
  return {
    lang: lang === 'en' ? 'en' : 'ru',
    studentId: -1,
    studentName: '',
    confirmed: false,
    lockedStudent: false,
    startTime: null,
    tabLeaves: 0,
    submitted: false,
    drafts: {}
  };
}

function getExamState() {
  return examState;
}

function saveExamState(st) {
  examState = st;
  try {
    localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(st));
  } catch (e) {}
}

function resetForFreshEntry() {
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
  let savedLang = 'ru';
  try {
    const prevRaw = localStorage.getItem(EXAM_STORAGE_KEY);
    if (prevRaw) {
      const prev = JSON.parse(prevRaw);
      if (prev && prev.lang === 'en') savedLang = 'en';
    }
    localStorage.removeItem('almau_econ_final_2026_gate_v1');
    localStorage.removeItem('almau_econ_final_2026_gate_v2');
    localStorage.removeItem(EXAM_STORAGE_KEY);
  } catch (e) {}

  examState = createFreshState(savedLang);
  saveExamState(examState);

  const timerEl = document.getElementById('exam-timer');
  if (timerEl) {
    timerEl.textContent = "50:00";
    timerEl.style.color = "";
  }
  const statusEl = document.getElementById('final-submit-status');
  if (statusEl) statusEl.innerHTML = "";
}

function formatAstanaTime(ms) {
  const d = new Date(Number(ms) + 5 * 60 * 60 * 1000);
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${d.getUTCFullYear()} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

function countWords(text) {
  const cleaned = String(text || '').trim();
  return cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
}

function updateWordBadge(taEl, badgeEl) {
  if (!taEl || !badgeEl) return;
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];
  const w = countWords(taEl.value);
  badgeEl.textContent = dict.wordsFmt(w);
  if (w < 30) {
    badgeEl.style.color = '#f87171';
    badgeEl.style.borderColor = 'rgba(248, 113, 113, 0.4)';
  } else if (w <= 50) {
    badgeEl.style.color = '#34d399';
    badgeEl.style.borderColor = 'rgba(52, 211, 153, 0.4)';
  } else {
    badgeEl.style.color = '#fbbf24';
    badgeEl.style.borderColor = 'rgba(251, 191, 36, 0.4)';
  }
}

function saveDraft(taskKey, dataObj) {
  const st = getExamState();
  if (st.submitted || !st.confirmed) return;
  st.drafts = st.drafts || {};
  st.drafts[taskKey] = Object.assign({}, st.drafts[taskKey] || {}, dataObj);
  saveExamState(st);
  refreshProgressIndicator();
}

function getDraft(taskKey) {
  const st = getExamState();
  return st.drafts ? st.drafts[taskKey] : null;
}

function refreshProgressIndicator() {
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];
  let filled = 0;
  ['task1', 'task2', 'task3', 'task4'].forEach(k => {
    const d = st.drafts && st.drafts[k];
    if (d && (countWords(d.essay) > 0 || (d.numInput !== undefined && String(d.numInput).trim() !== ''))) filled++;
  });
  const badge = document.getElementById('global-progress-badge');
  if (badge) badge.textContent = dict.readyFmt(filled);
}

function syncGateAndWorkspace() {
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];
  const gateCard = document.getElementById('student-gate-card');
  const workspace = document.getElementById('exam-workspace');
  const pill = document.getElementById('ui-active-student-pill');

  const isConfirmed = Boolean(st.confirmed && st.studentId >= 0);

  if (pill) {
    pill.textContent = isConfirmed
      ? dict.confirmedPill(st.studentId, st.studentName)
      : dict.notConfirmedPill;
  }

  if (gateCard) gateCard.classList.toggle('hidden', isConfirmed);
  if (workspace) workspace.classList.toggle('hidden', !isConfirmed);

  if (isConfirmed) {
    renderAllActiveTasks();
  }
}

function renderAllActiveTasks() {
  const st = getExamState();
  if (!st.confirmed || st.studentId < 0) return;

  const sid = st.studentId;
  const lang = st.lang || 'ru';

  const p1 = document.getElementById('task-pane-1');
  const p2 = document.getElementById('task-pane-2');
  const p3 = document.getElementById('task-pane-3');
  const p4 = document.getElementById('task-pane-4');

  if (window.MicroTasks) {
    if (p1) window.MicroTasks.mountMicroSlot(1, p1, sid, lang);
    if (p2) window.MicroTasks.mountMicroSlot(2, p2, sid, lang);
  }
  if (window.MacroTasks) {
    if (p3) window.MacroTasks.mountAdAsTask(p3, sid, lang);
    if (p4) window.MacroTasks.mountMonetaryTask(p4, sid, lang);
  }
}

function applyLanguage(lang) {
  const st = getExamState();
  st.lang = lang;
  saveExamState(st);

  const dict = I18N[lang];
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('ui-exam-badge', dict.examBadge);
  setText('ui-gate-title', dict.gateTitle);
  setText('ui-gate-desc', dict.gateDesc);
  setText('ui-student-lbl', dict.studentLbl);
  setText('ui-confirm-btn', dict.confirmBtn);
  setText('ui-calc-btn', dict.calcBtn);
  setText('ui-time-lbl', dict.timeLbl);
  setText('ui-proctor-note', dict.proctorNote);
  setText('ui-final-hint', dict.finalHint);
  setText('ui-submit-all-txt', dict.submitAllTxt);

  document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
    if (dict.tabs[idx]) btn.textContent = dict.tabs[idx];
  });

  const btnRu = document.getElementById('lang-ru');
  const btnEn = document.getElementById('lang-en');
  if (btnRu && btnEn) {
    if (lang === 'ru') {
      btnRu.className = "px-2 py-0.5 rounded-md font-bold bg-amber-500 text-slate-950 transition cursor-pointer";
      btnEn.className = "px-2 py-0.5 rounded-md font-bold text-slate-400 hover:text-white transition cursor-pointer";
    } else {
      btnEn.className = "px-2 py-0.5 rounded-md font-bold bg-amber-500 text-slate-950 transition cursor-pointer";
      btnRu.className = "px-2 py-0.5 rounded-md font-bold text-slate-400 hover:text-white transition cursor-pointer";
    }
  }

  initStudentDropdown();
  refreshProgressIndicator();
  syncGateAndWorkspace();
}

function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.task-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(b => {
        b.className = "tab-btn px-3 py-1.5 rounded-lg text-xs transition bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700 cursor-pointer";
      });
      btn.className = "tab-btn px-3 py-1.5 rounded-lg text-xs transition bg-sky-500 text-slate-950 font-bold shadow-lg shadow-sky-500/20 cursor-pointer";

      panes.forEach(p => p.classList.add('hidden'));
      const activePane = document.getElementById(`task-pane-${target}`);
      if (activePane) activePane.classList.remove('hidden');
    });
  });
}

function initStudentDropdown() {
  const sel = document.getElementById('student-select');
  if (!sel) return;
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];

  sel.innerHTML =
    `<option value="-1" ${st.studentId < 0 ? 'selected' : ''} disabled>${dict.selectPlaceholder}</option>` +
    STUDENTS_EXAM.map(s => `<option value="${s.id}" ${s.id === st.studentId ? 'selected' : ''}>#${s.id} — ${s.name}</option>`).join('');

  sel.disabled = false;
}

function confirmStudentEntry() {
  const sel = document.getElementById('student-select');
  const statusEl = document.getElementById('gate-status');
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];

  const id = sel ? Number(sel.value) : -1;
  const found = STUDENTS_EXAM.find(s => s.id === id);
  if (!found || id < 0) {
    if (statusEl) {
      statusEl.innerHTML = `<span class="text-red-400 font-bold">${dict.errNeedSelect}</span>`;
    }
    return;
  }

  st.studentId = found.id;
  st.studentName = found.name;
  st.confirmed = true;
  st.lockedStudent = found.id > 0;
  st.submitted = false;
  st.tabLeaves = 0;
  st.startTime = Date.now();
  saveExamState(st);

  if (statusEl) statusEl.innerHTML = "";
  initStudentDropdown();
  syncGateAndWorkspace();
  startTimer50();
}

async function submitFullExam() {
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];
  const statusEl = document.getElementById('final-submit-status');
  const btn = document.getElementById('btn-submit-all');
  if (!statusEl) return;

  if (!st.confirmed || st.studentId < 0) {
    statusEl.innerHTML = `<span class="text-red-400 font-bold">${dict.errSelectStudent}</span>`;
    return;
  }

  let doneCount = 0;
  ['task1', 'task2', 'task3', 'task4'].forEach(k => {
    const d = st.drafts && st.drafts[k];
    if (d && (countWords(d.essay) > 0 || (d.numInput !== undefined && String(d.numInput).trim() !== ''))) doneCount++;
  });

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    statusEl.innerHTML = `<span class="text-amber-400 font-bold">${dict.offlineSaved(doneCount)}</span>`;
    return;
  }

  const startMs = st.startTime || Date.now();
  const payload = {
    studentId: st.studentId,
    studentName: st.studentName,
    lang: st.lang || 'ru',
    startTime: formatAstanaTime(startMs),
    startTimeMs: startMs,
    tabLeaves: st.tabLeaves || 0,
    drafts: st.drafts || {}
  };

  if (btn) btn.disabled = true;
  statusEl.innerHTML = `<span class="text-sky-400">${dict.sending}</span>`;

  try {
    await fetch(EXAM_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });

    const fresh = getExamState();
    fresh.submitted = true;
    saveExamState(fresh);

    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
    const timerEl = document.getElementById('exam-timer');
    if (timerEl) {
      timerEl.textContent = dict.timeDone;
      timerEl.style.color = '#34d399';
    }

    statusEl.innerHTML = `<span class="text-emerald-400 font-bold">${dict.submittedOk(doneCount)}</span>`;
  } catch (err) {
    statusEl.innerHTML = `<span class="text-amber-400 font-bold">${dict.offlineSaved(doneCount)}</span>`;
  } finally {
    if (btn) btn.disabled = false;
  }
}

function toggleCalculator() {
  let box = document.getElementById('exam-calc-box');
  if (box) { box.remove(); return; }

  box = document.createElement('div');
  box.id = 'exam-calc-box';
  box.style.cssText = "position:fixed;top:90px;right:24px;z-index:99999;width:270px;background:#14171f;border:1px solid #38bdf8;border-radius:14px;padding:14px;box-shadow:0 16px 40px rgba(0,0,0,0.75);font-family:'JetBrains Mono',monospace;color:#f8fafc;user-select:none;";
  box.innerHTML = `
    <div id="exam-calc-drag" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #262b36;font-size:12px;color:#38bdf8;font-weight:700;cursor:move;">
      <span>⠿ 🧮 CALCULATOR</span>
      <button id="exam-calc-close" type="button" style="background:none;border:none;color:#94a3b8;font-size:16px;cursor:pointer;">✕</button>
    </div>
    <input id="exam-calc-disp" type="text" readonly value="0" style="width:100%;box-sizing:border-box;background:#090d16;border:1px solid #334155;border-radius:8px;padding:8px 10px;text-align:right;font-size:18px;color:#34d399;margin-bottom:8px;" />
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
      ${['C','(',')','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','⌫','='].map(k =>
        `<button type="button" data-k="${k}" style="padding:9px 0;border-radius:7px;border:1px solid #2a303d;background:${k==='='?'#38bdf8':k==='C'?'#7f1d1d':'#1e2430'};color:${k==='='?'#090d16':'#f8fafc'};font-weight:700;font-size:14px;cursor:pointer;">${k}</button>`
      ).join('')}
    </div>
  `;
  document.body.appendChild(box);
  document.getElementById('exam-calc-close').addEventListener('click', () => box.remove());

  const drag = document.getElementById('exam-calc-drag');
  let dragging = false, ox = 0, oy = 0;
  drag.addEventListener('mousedown', (e) => {
    if (e.target.id === 'exam-calc-close') return;
    dragging = true;
    const r = box.getBoundingClientRect();
    box.style.right = 'auto';
    box.style.left = r.left + 'px';
    box.style.top = r.top + 'px';
    ox = e.clientX - r.left;
    oy = e.clientY - r.top;
  });
  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    box.style.left = Math.max(8, Math.min(window.innerWidth - box.offsetWidth - 8, e.clientX - ox)) + 'px';
    box.style.top = Math.max(8, Math.min(window.innerHeight - box.offsetHeight - 8, e.clientY - oy)) + 'px';
  });
  document.addEventListener('mouseup', () => { dragging = false; });

  const disp = document.getElementById('exam-calc-disp');
  let expr = "";
  box.querySelectorAll('button[data-k]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.getAttribute('data-k');
      if (k === 'C') { expr = ""; disp.value = "0"; }
      else if (k === '⌫') { expr = expr.slice(0, -1); disp.value = expr || "0"; }
      else if (k === '=') {
        try {
          if (/^[0-9+\-*/().\s]+$/.test(expr)) {
            const res = Function('"use strict";return (' + expr + ')')();
            expr = String(Math.round(res * 10000) / 10000);
            disp.value = expr;
          }
        } catch (e) { disp.value = "Error"; expr = ""; }
      } else { expr += k; disp.value = expr; }
    });
  });
}

function startTimer50() {
  const timerEl = document.getElementById('exam-timer');
  if (!timerEl) return;

  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }

  const tick = () => {
    const cur = getExamState();
    const dict = I18N[cur.lang || 'ru'];

    if (cur.submitted) {
      timerEl.textContent = dict.timeDone;
      timerEl.style.color = '#34d399';
      if (examTimerInterval) {
        clearInterval(examTimerInterval);
        examTimerInterval = null;
      }
      return;
    }

    if (!cur.confirmed || cur.studentId < 0 || !cur.startTime) {
      timerEl.textContent = "50:00";
      return;
    }

    const rem = Math.max(0, EXAM_DURATION_MS - (Date.now() - cur.startTime));
    const m = Math.floor(rem / 60000);
    const s = Math.floor((rem % 60000) / 1000);
    timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    if (rem <= 5 * 60 * 1000) timerEl.style.color = '#f87171';
    if (rem === 0 && !cur.submitted) submitFullExam();
  };

  tick();
  examTimerInterval = setInterval(tick, 1000);
}

function initProctoring() {
  let lastTs = 0;
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    if (Date.now() - lastTs < 1500) return;
    lastTs = Date.now();

    const st = getExamState();
    if (!st.confirmed || st.studentId <= 0 || st.submitted) return;
    st.tabLeaves = (st.tabLeaves || 0) + 1;
    saveExamState(st);

    alert(
      st.lang === 'en'
        ? `Warning #${st.tabLeaves}: Leaving the exam tab is recorded! At 3 leaves, a -${EXAM_PENALTY_3_LEAVES} pts penalty applies.`
        : `Предупреждение №${st.tabLeaves}: Выход со вкладки экзамена зафиксирован! При 3 выходах начисляется штраф −${EXAM_PENALTY_3_LEAVES} баллов.`
    );
  });
}

function bootExamEngine() {
  resetForFreshEntry();
  initTabs();
  initStudentDropdown();
  startTimer50();
  initProctoring();

  const btnConfirm = document.getElementById('btn-confirm-student');
  const btnRu = document.getElementById('lang-ru');
  const btnEn = document.getElementById('lang-en');
  const btnCalc = document.getElementById('btn-open-calc');
  const btnSubmit = document.getElementById('btn-submit-all');

  if (btnConfirm && !btnConfirm.dataset.boundClick) {
    btnConfirm.dataset.boundClick = "1";
    btnConfirm.addEventListener('click', confirmStudentEntry);
  }
  if (btnRu && !btnRu.dataset.boundClick) {
    btnRu.dataset.boundClick = "1";
    btnRu.addEventListener('click', () => applyLanguage('ru'));
  }
  if (btnEn && !btnEn.dataset.boundClick) {
    btnEn.dataset.boundClick = "1";
    btnEn.addEventListener('click', () => applyLanguage('en'));
  }
  if (btnCalc && !btnCalc.dataset.boundClick) {
    btnCalc.dataset.boundClick = "1";
    btnCalc.addEventListener('click', toggleCalculator);
  }
  if (btnSubmit && !btnSubmit.dataset.boundClick) {
    btnSubmit.dataset.boundClick = "1";
    btnSubmit.addEventListener('click', submitFullExam);
  }

  const st = getExamState();
  applyLanguage(st.lang || 'ru');
}

window.ExamEngine = {
  saveDraft,
  getDraft,
  updateWordBadge,
  initStudentDropdown,
  resetForFreshEntry,
  bootExamEngine
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootExamEngine);
} else {
  bootExamEngine();
}
