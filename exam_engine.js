/**
 * Единый движок финального экзамена по Экономике (AlmaU)
 * - Тестовый профиль #0: Замотина Дарья Астемировна (ТЕСТ)
 * - Полный список из 110 студентов (ID 1..110)
 * - Таймер 50:00 + перетаскиваемый калькулятор + античитинг
 * - Переключатель языков RU / EN
 * - Единая кнопка итоговой отправки всех 4 заданий (100 баллов) в Google-таблицу
 */

const EXAM_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxSt6wp-J5vQowpmvs7BIVsS_2oIW5G3GJzy4gOjDbxKOBemB4HWF7FU7KXA8PHoNIK/exec";
const EXAM_DURATION_MS = 50 * 60 * 1000; // 50 минут
const EXAM_STORAGE_KEY = "almau_econ_final_2026_v2";
const EXAM_PENALTY_3_LEAVES = 15;

const STUDENTS_EXAM = [
  { id: 0, name: "Замотина Дарья Астемировна (ТЕСТ)" },
  { id: 1, name: "Азизбеков Максат Арманович" },
  { id: 2, name: "Акимжанов Муслимбек Бекзодұлы" },
  { id: 3, name: "Алпыспаев Мирас Жалғасұлы" },
  { id: 4, name: "Амирханов Даулет Сакенович" },
  { id: 5, name: "Ахметов Андрей Витальевич" },
  { id: 6, name: "Әкімхан Рамазан Қайратұлы" },
  { id: 7, name: "Байдалы Айсер Сабырханұлы" },
  { id: 8, name: "Байдукова Арина Андреевна" },
  { id: 9, name: "Бекешев Дінмухамед Ермекұлы" },
  { id: 10, name: "Гуков Арман Андрейұлы" },
  { id: 11, name: "Долинин Тимур Евгеньевич" },
  { id: 12, name: "Есіркеп Аян Бақытжанұлы" },
  { id: 13, name: "Жалбаслар Дәулет Русланұлы" },
  { id: 14, name: "Жарылгасынова Жасмин Максатовна" },
  { id: 15, name: "Казымов Руслан" },
  { id: 16, name: "Кариева Карина Армановна" },
  { id: 17, name: "Ким Валентин Владиславович" },
  { id: 18, name: "Коваленко Илья Викторович" },
  { id: 19, name: "Конысбаев Айбек Ермаханович" },
  { id: 20, name: "Кошантаев Бексултан Маратович" },
  { id: 21, name: "Масалимов Олжас Ержанович" },
  { id: 22, name: "Медиханов Тимур Фархадович" },
  { id: 23, name: "Морбекова Камилла Ескендеровна" },
  { id: 24, name: "Мусаев Ернур Русланович" },
  { id: 25, name: "Нұржанқызы Балнұр" },
  { id: 26, name: "Омаров Болат Айдосович" },
  { id: 27, name: "Рамазанов Арсен Дауренұлы" },
  { id: 28, name: "Рахимбекова Сагыныш Рахимбековна" },
  { id: 29, name: "Ровнов Владислав Александрович" },
  { id: 30, name: "Сәтпек Нұрлыбек Асланбекұлы" },
  { id: 31, name: "Тастемір Шамиил Қайратұлы" },
  { id: 32, name: "Тәжібай Мухаммедазиз Мұхтарұлы" },
  { id: 33, name: "Терехов Вячеслав Константинович" },
  { id: 34, name: "Титовский Андрей Сергеевич" },
  { id: 35, name: "Тұрсымбай Асқар Сүлейменұлы" },
  { id: 36, name: "Уразалиев Сагит Ильдарович" },
  { id: 37, name: "Филипенко Александр Юрьевич" },
  { id: 38, name: "Хашимова Саида Ренатовна" },
  { id: 39, name: "Хохлов Алексей Игоревич" },
  { id: 40, name: "Шайкенова Камилла Азаматовна" },
  { id: 41, name: "Юсупова Ильнара Дамировна" },
  { id: 42, name: "Яппаров Эмир Фанильевич" },
  { id: 43, name: "Абдрайм Еркежан Беркинбайкызы" },
  { id: 44, name: "Абдулла Нұрислам Бауыржанұлы" },
  { id: 45, name: "Абраев Радмир Ниязович" },
  { id: 46, name: "Акбаралиев Фахридин Алишерович" },
  { id: 47, name: "Амангелді Айдос Даулетұлы" },
  { id: 48, name: "Асанғалиева Әсия Арманқызы" },
  { id: 49, name: "Асланов Алишер Асланович" },
  { id: 50, name: "Ахметов Танирберген Дауренулы" },
  { id: 51, name: "Әбілдаев Нұрым Тәліпханұлы" },
  { id: 52, name: "Әділ Гүлсезім Әсетқызы" },
  { id: 53, name: "Биманов Алишер Бакытович" },
  { id: 54, name: "Власова Валерия Семеновна" },
  { id: 55, name: "Дүйсенбай Әлімхан Дәулетұлы" },
  { id: 56, name: "Избасар Даниял Тауржанұлы" },
  { id: 57, name: "Истамов Изат" },
  { id: 58, name: "Йылмаз Мухаммедали" },
  { id: 59, name: "Кадирханов Жангир Адилетович" },
  { id: 60, name: "Кенжегузин Санжар Ерланұлы" },
  { id: 61, name: "Кенжегулов Нургазы Сергазыевич" },
  { id: 62, name: "Князьбек Нұрбек Нұрланұлы" },
  { id: 63, name: "Коробов Илья Александрович" },
  { id: 64, name: "Кочетов Руслан Юрьевич" },
  { id: 65, name: "Кукушкин Юрий Кириллович" },
  { id: 66, name: "Қабылбек Жантөре Батырбекұлы" },
  { id: 67, name: "Ли Аделина Сергеевна" },
  { id: 68, name: "Мажитов Султан Канатович" },
  { id: 69, name: "Мазат Ерсұлтан Ердосұлы" },
  { id: 70, name: "Мамаев Станислав Алексеевич" },
  { id: 71, name: "Молдыбай Амина Айратқызы" },
  { id: 72, name: "Мусаева Элина Князьевна" },
  { id: 73, name: "Мухтар Бекасыл Асылбекулы" },
  { id: 74, name: "Нурканат Алиар" },
  { id: 75, name: "Нұрбек Нүркен Анарбекұлы" },
  { id: 76, name: "Нұрғали Айсана" },
  { id: 77, name: "Сейтқасым Әкежан Серікұлы" },
  { id: 78, name: "Смайылова Жасмин Рысбекқызы" },
  { id: 79, name: "Тильдахметов Алмат Зайнуллаұлы" },
  { id: 80, name: "Убниев Бекзат Нурсипатович" },
  { id: 81, name: "Шаймухамбетов Алим Асланулы" },
  { id: 82, name: "Азими Шазия" },
  { id: 83, name: "Берікбай Нұрай Нұрғалиқызы" },
  { id: 84, name: "Қалдыбай Алиянұр Ғалымқызы" },
  { id: 85, name: "Қошан Нұрай Нұрланқызы (ДОТ)" },
  { id: 86, name: "Марлен Бақтияр" },
  { id: 87, name: "Мұрат Әмір Олжасұлы" },
  { id: 88, name: "Нурхайдаров Бексултан Айдарович" },
  { id: 89, name: "Төлегенқызы Айгерім" },
  { id: 90, name: "Хамитбек Ажар Ғаниқызы" },
  { id: 91, name: "Абдихай Салтанат Жалғасқызы" },
  { id: 92, name: "Абдрахманов Бабур Хамза улы" },
  { id: 93, name: "Адильхан Надия Берікқызы" },
  { id: 94, name: "Альдада Хебаталла с.м." },
  { id: 95, name: "Бахытов Алимжан Бахыткалиулы" },
  { id: 96, name: "Белачев Нигус Дамте" },
  { id: 97, name: "Жұмажан Осман Дарменұлы" },
  { id: 98, name: "Кабдрахманова Ажар Ниязовна" },
  { id: 99, name: "Ким Есфирь Севастьяновна" },
  { id: 100, name: "Кожахметова Малика Азаматовна" },
  { id: 101, name: "Көшкінбай Айару Арманқызы" },
  { id: 102, name: "Сериккалиева Еңлік Думанқызы" },
  { id: 103, name: "Степанченко Савелий Дмитриевич" },
  { id: 104, name: "Сулейменова Айдана Нурлановна" },
  { id: 105, name: "Толстова Эвелина Евгеньевна" },
  { id: 106, name: "Хирана Касита Путри" },
  { id: 107, name: "Хусаинова Адия Галимовна" },
  { id: 108, name: "Шабанов Анварбек" },
  { id: 109, name: "Югай Ксения Альбертовна" },
  { id: 110, name: "Джұмағұл Әмірлан Мағауияұлы" }
];

const I18N = {
  ru: {
    examBadge: "ЭКЗАМЕН • ЭКОНОМИКА",
    studentLbl: "Студент:",
    calcBtn: "Калькулятор",
    timeLbl: "Осталось:",
    proctorNote: "⚠ Выход со вкладки фиксируется системой контроля",
    tabs: ["Задание 1 (Микро)", "Задание 2 (Микро)", "Задание 3 (Макро)", "Задание 4 (Макро)"],
    finalHint: "Заполните все 4 задания во вкладках выше и нажмите единую кнопку отправки в конце экзамена.",
    submitAllTxt: "Завершить экзамен и отправить все ответы",
    selectPlaceholder: "— Выберите свою фамилию из списка —",
    readyFmt: (n) => `Заполнено: ${n}/4`,
    wordsFmt: (w) => w < 30 ? `${w} слов (мин. 30, цель 30–50)` : w <= 50 ? `${w} слов (оптимально 30–50)` : `${w} слов (засчитывается)`,
    errSelectStudent: "⚠ Сначала выберите свою фамилию в верхнем списке!",
    confirmSubmit: "Вы уверены, что хотите завершить экзамен и отправить все 4 задания? Повторная отправка будет недоступна.",
    sending: "⏳ Отправка итоговой работы в ведомость преподавателя...",
    submittedOk: (done) => `✅ Экзамен завершён и отправлен! Заполнено заданий: ${done} из 4. Данные переданы в Google-таблицу.`
  },
  en: {
    examBadge: "FINAL EXAM • ECONOMICS",
    studentLbl: "Student:",
    calcBtn: "Calculator",
    timeLbl: "Time left:",
    proctorNote: "⚠ Tab switching is monitored by proctoring",
    tabs: ["Task 1 (Micro)", "Task 2 (Micro)", "Task 3 (Macro)", "Task 4 (Macro)"],
    finalHint: "Complete all 4 tasks in the tabs above and click the single submit button at the end of the exam.",
    submitAllTxt: "Finish Exam & Submit All Answers",
    selectPlaceholder: "— Select your name from the list —",
    readyFmt: (n) => `Filled: ${n}/4`,
    wordsFmt: (w) => w < 30 ? `${w} words (min 30, target 30–50)` : w <= 50 ? `${w} words (optimal 30–50)` : `${w} words (accepted)`,
    errSelectStudent: "⚠ Please select your name from the top dropdown first!",
    confirmSubmit: "Are you sure you want to finish the exam and submit all 4 tasks? You will not be able to resubmit.",
    sending: "⏳ Submitting your exam package to the instructor's gradebook...",
    submittedOk: (done) => `✅ Exam submitted successfully! Tasks completed: ${done} of 4. Data recorded in Google Sheets.`
  }
};

function getExamState() {
  try {
    const raw = localStorage.getItem(EXAM_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    lang: 'ru',
    studentId: -1,
    studentName: '',
    lockedStudent: false,
    startTime: null,
    tabLeaves: 0,
    submitted: false,
    drafts: {}
  };
}

function saveExamState(st) {
  try {
    localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(st));
  } catch (e) {}
}

function countWords(text) {
  const cleaned = String(text || '').trim();
  return cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
}

function updateWordBadge(taEl, badgeEl) {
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

function evaluateEssay(essayText, expectedNumbers, keywordGroups, pasteCount) {
  const text = String(essayText || '').trim();
  const lower = text.toLowerCase();
  const words = countWords(text);
  const st = getExamState();

  if (words === 0) {
    return { score: 0, words: 0, aiRisk: 'NO ANSWER' };
  }

  let lengthScore = words >= 28 ? 3 : words >= 20 ? 2 : words >= 10 ? 1 : 0;

  let numMatches = 0;
  const cleanNums = lower.replace(/,/g, '.');
  expectedNumbers.forEach(num => {
    const s1 = String(Math.round(num * 10) / 10);
    const s2 = String(Math.round(num));
    if (cleanNums.includes(s1) || (s2.length >= 2 && cleanNums.includes(s2))) numMatches++;
  });
  const numScore = expectedNumbers.length === 0 ? 3.5 : Math.min(3.5, (numMatches / Math.min(2, expectedNumbers.length)) * 3.5);

  let kwHits = 0;
  keywordGroups.forEach(group => {
    if (group.some(stem => lower.includes(stem))) kwHits++;
  });
  const kwScore = keywordGroups.length === 0 ? 3.5 : Math.min(3.5, (kwHits / keywordGroups.length) * 3.5);

  const score = Math.min(10, Math.round((lengthScore + numScore + kwScore) * 10) / 10);

  const reasons = [];
  if ((st.tabLeaves || 0) >= 3) reasons.push(`PENALTY -${EXAM_PENALTY_3_LEAVES} (${st.tabLeaves} tab leaves)`);
  else if (st.tabLeaves > 0) reasons.push(`tab leaves (${st.tabLeaves}x)`);
  if (pasteCount > 0) reasons.push(`paste (${pasteCount}x)`);
  if (words >= 30 && numMatches === 0) reasons.push('no variant numbers');

  const aiRisk = (st.tabLeaves >= 2 || pasteCount > 0) ? `HIGH (${reasons.join(', ')})`
               : reasons.length > 0 ? `MEDIUM (${reasons.join(', ')})` : 'LOW (Original)';

  return { score, words, aiRisk };
}

function saveDraft(taskKey, dataObj) {
  const st = getExamState();
  st.drafts[taskKey] = dataObj;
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
    const d = st.drafts[k];
    if (d && (countWords(d.essay) > 0 || (d.numInput !== undefined && d.numInput !== ''))) filled++;
  });
  const badge = document.getElementById('global-progress-badge');
  if (badge) badge.textContent = dict.readyFmt(filled);
}

function renderAllActiveTasks() {
  const st = getExamState();
  const sid = st.studentId >= 0 ? st.studentId : 0;
  const lang = st.lang || 'ru';

  if (window.MicroTasks) {
    window.MicroTasks.mountMicroSlot(1, document.getElementById('task-pane-1'), sid, lang);
    window.MicroTasks.mountMicroSlot(2, document.getElementById('task-pane-2'), sid, lang);
  }
  if (window.MacroTasks) {
    window.MacroTasks.mountAdAsTask(document.getElementById('task-pane-3'), sid, lang);
    window.MacroTasks.mountMonetaryTask(document.getElementById('task-pane-4'), sid, lang);
  }
}

function applyLanguage(lang) {
  const st = getExamState();
  st.lang = lang;
  saveExamState(st);

  const dict = I18N[lang];
  document.getElementById('ui-exam-badge').textContent = dict.examBadge;
  document.getElementById('ui-student-lbl').textContent = dict.studentLbl;
  document.getElementById('ui-calc-btn').textContent = dict.calcBtn;
  document.getElementById('ui-time-lbl').textContent = dict.timeLbl;
  document.getElementById('ui-proctor-note').textContent = dict.proctorNote;
  document.getElementById('ui-final-hint').textContent = dict.finalHint;
  document.getElementById('ui-submit-all-txt').textContent = dict.submitAllTxt;

  document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
    btn.textContent = dict.tabs[idx];
  });

  const btnRu = document.getElementById('lang-ru');
  const btnEn = document.getElementById('lang-en');
  if (lang === 'ru') {
    btnRu.className = "px-2 py-0.5 rounded-md font-bold bg-amber-500 text-slate-950 transition cursor-pointer";
    btnEn.className = "px-2 py-0.5 rounded-md font-bold text-slate-400 hover:text-white transition cursor-pointer";
  } else {
    btnEn.className = "px-2 py-0.5 rounded-md font-bold bg-amber-500 text-slate-950 transition cursor-pointer";
    btnRu.className = "px-2 py-0.5 rounded-md font-bold text-slate-400 hover:text-white transition cursor-pointer";
  }

  refreshProgressIndicator();
  renderAllActiveTasks();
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
      document.getElementById(`task-pane-${target}`).classList.remove('hidden');
    });
  });
}

function initStudentDropdown() {
  const sel = document.getElementById('student-select');
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];

  sel.innerHTML = `<option value="-1" ${st.studentId < 0 ? 'selected' : ''} disabled>${dict.selectPlaceholder}</option>` +
    STUDENTS_EXAM.map(s => `<option value="${s.id}" ${s.id === st.studentId ? 'selected' : ''}>#${s.id} — ${s.name}</option>`).join('');

  // Тестовый аккаунт #0 не блокируем для удобства повторных проверок преподавателем
  if (st.lockedStudent && st.studentId > 0) {
    sel.disabled = true;
  }

  sel.addEventListener('change', () => {
    const cur = getExamState();
    if (cur.lockedStudent && cur.studentId > 0) return;
    const id = Number(sel.value);
    const found = STUDENTS_EXAM.find(s => s.id === id);
    if (!found) return;
    cur.studentId = found.id;
    cur.studentName = found.name;
    cur.lockedStudent = found.id > 0;
    if (!cur.startTime) cur.startTime = Date.now();
    saveExamState(cur);
    if (found.id > 0) sel.disabled = true;
    renderAllActiveTasks();
  });
}

async function submitFullExam() {
  const st = getExamState();
  const dict = I18N[st.lang || 'ru'];
  const statusEl = document.getElementById('final-submit-status');

  if (st.studentId < 0) {
    statusEl.innerHTML = `<span class="text-red-400 font-bold">${dict.errSelectStudent}</span>`;
    return;
  }

  if (!confirm(dict.confirmSubmit)) return;

  const t1 = window.MicroTasks.gradeMicroSlot(1, st.studentId);
  const t2 = window.MicroTasks.gradeMicroSlot(2, st.studentId);
  const t3 = window.MacroTasks.gradeAdAsTask(st.studentId);
  const t4 = window.MacroTasks.gradeMonetaryTask(st.studentId);

  const hasPenalty = (st.tabLeaves || 0) >= 3;
  const rawTotal = t1.score + t2.score + t3.score + t4.score;
  const finalTotal = Math.max(0, Math.round((rawTotal - (hasPenalty ? EXAM_PENALTY_3_LEAVES : 0)) * 10) / 10);

  let doneCount = 0;
  [t1, t2, t3, t4].forEach(t => { if (t.score > 0 || t.words > 0) doneCount++; });

  const payload = {
    studentId: st.studentId,
    studentName: st.studentName,
    lang: st.lang,
    totalScore: finalTotal,
    tabLeaves: st.tabLeaves || 0,
    penaltyPoints: hasPenalty ? EXAM_PENALTY_3_LEAVES : 0,
    tasks: { task1: t1, task2: t2, task3: t3, task4: t4 }
  };

  st.submitted = true;
  saveExamState(st);

  const btn = document.getElementById('btn-submit-all');
  if (st.studentId > 0) {
    btn.disabled = true;
    btn.style.opacity = '0.6';
  }
  statusEl.innerHTML = `<span class="text-sky-400">${dict.sending}</span>`;

  try {
    await fetch(EXAM_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    statusEl.innerHTML = `<span class="text-emerald-400 font-bold">${dict.submittedOk(doneCount)}</span>`;
  } catch (err) {
    statusEl.innerHTML = `<span class="text-amber-400">⚠ Saved locally, network error: ${err.message}</span>`;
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
  const st = getExamState();
  if (!st.startTime) {
    st.startTime = Date.now();
    saveExamState(st);
  }
  setInterval(() => {
    const cur = getExamState();
    const rem = Math.max(0, EXAM_DURATION_MS - (Date.now() - cur.startTime));
    const m = Math.floor(rem / 60000);
    const s = Math.floor((rem % 60000) / 1000);
    timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    if (rem <= 5 * 60 * 1000) timerEl.style.color = '#f87171';
    if (rem === 0 && !cur.submitted) submitFullExam();
  }, 1000);
}

function initProctoring() {
  let lastTs = 0;
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    if (Date.now() - lastTs < 1500) return;
    lastTs = Date.now();

    const st = getExamState();
    if (st.studentId <= 0) return; // Не штрафуем тестовый профиль #0
    st.tabLeaves = (st.tabLeaves || 0) + 1;
    saveExamState(st);

    alert(
      st.lang === 'en'
        ? `Warning #${st.tabLeaves}: Leaving the exam tab is recorded! At 3 leaves, a -${EXAM_PENALTY_3_LEAVES} pts penalty applies.`
        : `Предупреждение №${st.tabLeaves}: Выход со вкладки экзамена зафиксирован! При 3 выходах начисляется штраф −${EXAM_PENALTY_3_LEAVES} баллов.`
    );
  });
}

window.ExamEngine = {
  saveDraft,
  getDraft,
  updateWordBadge,
  evaluateEssay
};

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initStudentDropdown();
  startTimer50();
  initProctoring();

  document.getElementById('lang-ru').addEventListener('click', () => applyLanguage('ru'));
  document.getElementById('lang-en').addEventListener('click', () => applyLanguage('en'));
  document.getElementById('btn-open-calc').addEventListener('click', toggleCalculator);
  document.getElementById('btn-submit-all').addEventListener('click', submitFullExam);

  const st = getExamState();
  applyLanguage(st.lang || 'ru');
});
