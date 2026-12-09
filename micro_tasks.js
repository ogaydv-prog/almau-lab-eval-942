/**
 * Модуль микроэкономических заданий (RU / EN)
 * 4 модели без подсказок:
 * 1) Monopoly (Монополия — без карточки прибыли и без блока подсказок)
 * 2) Cournot (Дуополия Курно — кривые реакции BR1/BR2 без числовых координат Nash, без карточек прибыли)
 * 3) Regulation (Антимонопольное регулирование — зоны CS/PS/DWL без чисел внутри, с проекциями точек на оси)
 * 4) MPL (Предельный продукт труда — таблица без столбцов MPL/VMPL, без подсветки строки, живой график Q(L))
 */

const MICRO_TICKET_PAIRS = [
  ['monopoly', 'cournot'],
  ['monopoly', 'regulation'],
  ['monopoly', 'mpl'],
  ['cournot', 'regulation'],
  ['cournot', 'mpl'],
  ['regulation', 'mpl']
];

function getStudentMicroPair(studentId) {
  const sid = Math.max(0, Number(studentId) || 0);
  return MICRO_TICKET_PAIRS[sid % MICRO_TICKET_PAIRS.length];
}

// ============================================================================
// 1. МОНОПОЛИЯ (MONOPOLY)
// ============================================================================
const MONOPOLY_SCENARIOS = [
  { ru: "Единый оператор скоростного интернет-канала в закрытом наукограде", en: "Sole high-speed fiber internet operator in a closed tech park" },
  { ru: "Единственная паромная переправа через горное водохранилище", en: "Sole ferry crossing across a mountain reservoir" },
  { ru: "Эксклюзивный поставщик специализированного ПО для биржевых терминалов", en: "Exclusive provider of specialized software for exchange terminals" },
  { ru: "Владелец патента на редкий промышленный катализатор", en: "Patent holder for a rare industrial catalyst" },
  { ru: "Единственный аэропорт-хаб в высокогорном туристическом регионе", en: "Sole hub airport in a high-altitude tourist region" },
  { ru: "Монопольный производитель высокоточных оптических линз", en: "Monopoly manufacturer of high-precision optical lenses" },
  { ru: "Единственный поставщик геотермальной энергии в островном посёлке", en: "Sole supplier of geothermal energy in an island settlement" },
  { ru: "Оператор единственной канатной дороги на высокогорное плато", en: "Operator of the sole cable car to a high-mountain plateau" },
  { ru: "Эксклюзивный дистрибьютор редкого медицинского изотопа", en: "Exclusive distributor of a rare medical isotope" },
  { ru: "Единственный ледокольный проводник в арктическом порту", en: "Sole icebreaker escort service in an Arctic port" },
  { ru: "Владелец единственного зернового элеватора в степном районе", en: "Owner of the sole grain elevator in a steppe district" },
  { ru: "Монопольный поставщик опреснённой воды на курортном острове", en: "Monopoly supplier of desalinated water on a resort island" },
  { ru: "Единственный оператор платного горного тоннеля", en: "Sole operator of a toll mountain tunnel" },
  { ru: "Эксклюзивный производитель криогенных резервуаров", en: "Exclusive manufacturer of cryogenic storage tanks" },
  { ru: "Единственный провайдер спутниковой связи для морских судов", en: "Sole satellite communications provider for maritime vessels" },
  { ru: "Владелец патента на биоразлагаемую полимерную мембрану", en: "Patent holder for a biodegradable polymer membrane" },
  { ru: "Единственный центр сертификации авиационных тренажёров", en: "Sole certification center for flight simulators" },
  { ru: "Монопольный поставщик специализированных буровых коронок", en: "Monopoly supplier of specialized drilling bits" },
  { ru: "Единственный оператор автоматизированного контейнерного терминала", en: "Sole operator of an automated container terminal" },
  { ru: "Владелец единственного магистрального нефтепродуктопровода в регионе", en: "Owner of the sole regional refined-oil pipeline" }
];

function getMonopolyVariant(studentId) {
  const idx = Math.max(0, Number(studentId) || 0);
  const scenario = MONOPOLY_SCENARIOS[idx % MONOPOLY_SCENARIOS.length];
  const aPool = [80, 90, 100, 110, 120, 130, 140];
  const mcPool = [10, 20, 30, 40, 50];
  const fcPool = [180, 220, 260, 300, 340, 380, 420, 480, 540, 600, 660, 720];

  const a = aPool[(idx * 3 + Math.floor(idx / 7)) % aPool.length];
  let mc = mcPool[(idx * 2 + Math.floor(idx / 5)) % mcPool.length];
  if (mc >= a - 30) mc = 20;
  if ((a - mc) % 2 !== 0) mc += 10;
  const fc = fcPool[(idx * 5 + Math.floor(idx / 3)) % fcPool.length];

  return {
    id: idx + 1,
    titleRu: `${idx + 1}. ${scenario.ru}`,
    titleEn: `${idx + 1}. ${scenario.en}`,
    a, fc, mc
  };
}

function mountMonopoly(containerEl, slotNum, studentId, lang) {
  const v = getMonopolyVariant(studentId);
  const isEn = lang === 'en';
  const draftKey = `task${slotNum}`;
  const saved = window.ExamEngine.getDraft(draftKey) || {};

  const initA = saved.a ?? 60;
  const initFc = saved.fc ?? 100;
  const initMc = saved.mc ?? 10;
  const initQ = saved.q ?? 0;
  const initDwl = saved.numInput ?? '';
  const initEssay = saved.essay ?? '';

  containerEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section class="lg:col-span-5 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <h1 class="text-sm font-extrabold text-amber-400 uppercase tracking-wide">
              ${isEn ? `Task ${slotNum} (25 pts): Monopoly Pricing` : `Задание ${slotNum} (25 баллов): Монопольная власть`}
            </h1>
            <span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">#${v.id}</span>
          </div>

          <div class="bg-[#0e1015] border-l-4 border-amber-400 rounded-r-lg p-3 mb-3 text-xs leading-relaxed">
            <div class="font-bold text-amber-300 mb-1">${isEn ? v.titleEn : v.titleRu}</div>
            <p class="text-slate-300 mb-2">
              ${isEn
                ? 'Sole seller with linear demand P = a − Q and constant marginal cost MC. Set your parameters and find profit-maximizing output Q*.'
                : 'Единственный продавец на рынке с линейным спросом P = a − Q и постоянными предельными издержками MC. Установите параметры и найдите оптимальный выпуск Q*.'}
            </p>
            <div class="grid grid-cols-2 gap-1.5 bg-[#151922] p-2 rounded border border-slate-800 font-mono text-[11px]">
              <div>${isEn ? 'Demand:' : 'Спрос:'} <span class="text-sky-400 font-bold">a = ${v.a}</span></div>
              <div>${isEn ? 'Fixed Cost:' : 'Пост. изд.:'} <span class="text-amber-400 font-bold">FC = ${v.fc}</span></div>
              <div>${isEn ? 'Marginal Cost:' : 'Пред. изд.:'} <span class="text-emerald-400 font-bold">MC = ${v.mc}</span></div>
              <div>${isEn ? 'Goal:' : 'Цель:'} <span class="text-red-400 font-bold">max π</span></div>
            </div>
          </div>

          <div class="space-y-2.5 text-xs">
            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '1. Max Demand Price (a):' : '1. Макс. цена спроса (a):'}</span>
                <span class="mono font-bold text-sky-400" id="m1-${slotNum}-val-a">${initA}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m1-${slotNum}-sl-a" class="retro-range" min="60" max="150" step="2" value="${initA}">
            </div>

            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '2. Fixed Costs (FC):' : '2. Постоянные издержки (FC):'}</span>
                <span class="mono font-bold text-amber-400" id="m1-${slotNum}-val-fc">${initFc}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m1-${slotNum}-sl-fc" class="retro-range" min="100" max="900" step="20" value="${initFc}">
            </div>

            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '3. Marginal Cost (MC):' : '3. Предельные издержки (MC):'}</span>
                <span class="mono font-bold text-emerald-400" id="m1-${slotNum}-val-mc">${initMc}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m1-${slotNum}-sl-mc" class="retro-range" min="10" max="60" step="2" value="${initMc}">
            </div>

            <div class="retro-box border-red-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-red-300">${isEn ? '4. Monopolist Output (Q):' : '4. Выпуск монополиста (Q):'}</span>
                <span class="mono font-bold text-red-400" id="m1-${slotNum}-val-q">${initQ}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m1-${slotNum}-sl-q" class="retro-range" min="0" max="80" step="1" value="${initQ}">
            </div>
          </div>
        </div>
      </section>

      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'Monopoly Equilibrium Graph (D, MR, MC, ATC)' : 'График монопольного равновесия (D, MR, MC, ATC)'}
            </h2>
            <div class="flex gap-3 text-[10px] font-mono">
              <span class="text-sky-400">■ D</span>
              <span class="text-red-400">┄ MR</span>
              <span class="text-emerald-400">■ MC</span>
              <span class="text-purple-400">■ ATC</span>
            </div>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m1-${slotNum}-svg" viewBox="0 0 540 250" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-3 gap-2.5 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Price P(Q)' : 'Цена P(Q)'}</div>
              <div class="mono text-sm font-bold text-sky-400" id="m1-${slotNum}-kpi-p">—</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Marginal Revenue MR' : 'Пред. выручка MR'}</div>
              <div class="mono text-sm font-bold text-amber-300" id="m1-${slotNum}-kpi-mr">—</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Average Cost ATC' : 'Средние издержки ATC'}</div>
              <div class="mono text-sm font-bold text-purple-300" id="m1-${slotNum}-kpi-atc">—</div>
            </div>
          </div>
        </div>

        <div class="bg-[#0e1015] border border-slate-700/80 rounded-xl p-3 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-1 border-b border-slate-800 pb-1.5">
            <span class="font-bold text-emerald-400 uppercase tracking-wide">
              ${isEn ? `Answer — Task ${slotNum} (25 pts):` : `Ответ — Задание ${slotNum} (25 баллов):`}
            </span>
            <span class="text-[11px] text-sky-300 font-semibold">
              ${isEn ? 'Step 1 (10 pts): Set parameters & optimal Q* on sliders' : 'Шаг 1 (10 б.): Установите параметры и оптимальный Q* на ползунках'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn
                  ? 'Step 2 (5 pts): Calculate Deadweight Loss (DWL):'
                  : 'Шаг 2 (5 б.): Рассчитайте чистые общественные потери (DWL):'}
              </label>
              <input type="number" step="0.1" id="m1-${slotNum}-num" value="${initDwl}"
                     placeholder="${isEn ? 'Enter numeric value' : 'Введите число'}"
                     class="w-full bg-[#161a23] border border-slate-700 rounded-lg px-3 py-2 mono text-sm text-white focus:outline-none focus:border-sky-400">
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] text-slate-300 font-semibold">
                  ${isEn ? 'Step 3 (10 pts): Conclusion (30–50 words):' : 'Шаг 3 (10 б.): Вывод (30–50 слов):'}
                </label>
                <span id="m1-${slotNum}-wb" class="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">0</span>
              </div>
              <textarea id="m1-${slotNum}-essay"
                        placeholder="${isEn ? 'Formulate your economic conclusion (30–50 words)...' : 'Сформулируйте экономический вывод по вашему варианту (30–50 слов)...'}"
                        class="w-full h-24 resize-none overflow-y-auto bg-[#161a23] border border-slate-700 rounded-lg p-2 text-xs leading-relaxed text-slate-200 focus:outline-none focus:border-sky-400">${initEssay}</textarea>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const slA = document.getElementById(`m1-${slotNum}-sl-a`);
  const slFc = document.getElementById(`m1-${slotNum}-sl-fc`);
  const slMc = document.getElementById(`m1-${slotNum}-sl-mc`);
  const slQ = document.getElementById(`m1-${slotNum}-sl-q`);
  const inpNum = document.getElementById(`m1-${slotNum}-num`);
  const taEssay = document.getElementById(`m1-${slotNum}-essay`);
  const wb = document.getElementById(`m1-${slotNum}-wb`);

  let pasteCount = saved.pasteCount || 0;
  taEssay.addEventListener('paste', (e) => {
    pasteCount++;
    e.preventDefault();
    wb.textContent = isEn ? '⚠ Paste disabled' : '⚠ Вставка отключена';
    wb.style.color = '#fb7185';
    sync();
  });

  function render() {
    const a = Number(slA.value), fc = Number(slFc.value), mc = Number(slMc.value), q = Number(slQ.value);
    document.getElementById(`m1-${slotNum}-val-a`).textContent = a;
    document.getElementById(`m1-${slotNum}-val-fc`).textContent = fc;
    document.getElementById(`m1-${slotNum}-val-mc`).textContent = mc;
    document.getElementById(`m1-${slotNum}-val-q`).textContent = q;

    const p = Math.max(0, a - q);
    const mr = a - 2 * q;
    const atc = q > 0 ? (fc / q + mc) : 0;

    document.getElementById(`m1-${slotNum}-kpi-p`).textContent = q > 0 ? p.toFixed(1) : '—';
    document.getElementById(`m1-${slotNum}-kpi-mr`).textContent = q > 0 ? mr.toFixed(1) : '—';
    document.getElementById(`m1-${slotNum}-kpi-atc`).textContent = q > 0 ? atc.toFixed(1) : '—';

    const maxQ = 150, maxP = 160;
    const gx = val => 50 + (val / maxQ) * 460;
    const gy = val => 215 - (Math.min(maxP, Math.max(0, val)) / maxP) * 190;

    let html = `
      <line x1="50" y1="215" x2="520" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <line x1="50" y1="20" x2="50" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <text x="285" y="242" fill="#94a3b8" font-size="11" text-anchor="middle">${isEn ? 'Output Q' : 'Выпуск Q'}</text>
      <text x="16" y="120" fill="#94a3b8" font-size="11" transform="rotate(-90 16 120)" text-anchor="middle">${isEn ? 'Price / Cost' : 'Цена / Издержки'}</text>
    `;
    [30, 60, 90, 120, 150].forEach(val => {
      html += `<line x1="50" y1="${gy(val)}" x2="515" y2="${gy(val)}" stroke="#1e2430" stroke-width="1"/>
               <text x="44" y="${gy(val)+4}" fill="#64748b" font-size="9.5" text-anchor="end">${val}</text>`;
    });
    [25, 50, 75, 100, 125, 150].forEach(val => {
      html += `<text x="${gx(val)}" y="228" fill="#64748b" font-size="9" text-anchor="middle">${val}</text>`;
    });

    html += `<line x1="${gx(0)}" y1="${gy(a)}" x2="${gx(a)}" y2="${gy(0)}" stroke="#38bdf8" stroke-width="2.5"/>
             <text x="${gx(a)+4}" y="${gy(0)-4}" fill="#38bdf8" font-size="11" font-weight="bold">D</text>`;
    html += `<line x1="${gx(0)}" y1="${gy(a)}" x2="${gx(a/2)}" y2="${gy(0)}" stroke="#f87171" stroke-width="2" stroke-dasharray="4,3"/>
             <text x="${gx(a/2)+4}" y="${gy(0)-4}" fill="#f87171" font-size="11" font-weight="bold">MR</text>`;
    html += `<line x1="50" y1="${gy(mc)}" x2="515" y2="${gy(mc)}" stroke="#34d399" stroke-width="2.5"/>
             <text x="510" y="${gy(mc)-5}" fill="#34d399" font-size="11" font-weight="bold" text-anchor="end">MC=${mc}</text>`;

    let atcPts = [];
    for (let qi = 4; qi <= Math.min(140, a); qi += 3) {
      const cVal = fc / qi + mc;
      if (cVal <= maxP) atcPts.push(`${gx(qi)},${gy(cVal)}`);
    }
    if (atcPts.length > 1) html += `<polyline points="${atcPts.join(' ')}" fill="none" stroke="#c084fc" stroke-width="2"/>`;

    if (q > 0 && q <= a) {
      const qc = Math.max(0, a - mc);
      if (q < qc && p > mc) {
        html += `<polygon points="${gx(q)},${gy(p)} ${gx(q)},${gy(mc)} ${gx(qc)},${gy(mc)}" fill="rgba(239, 68, 68, 0.42)"/>`;
        html += `<text x="${gx(qc)}" y="228" fill="#34d399" font-size="9" font-weight="bold" text-anchor="middle">Qc=${qc}</text>`;
      }
      html += `
        <line x1="${gx(q)}" y1="${gy(p)}" x2="${gx(q)}" y2="215" stroke="#fbbf24" stroke-dasharray="3,3"/>
        <line x1="50" y1="${gy(p)}" x2="${gx(q)}" y2="${gy(p)}" stroke="#38bdf8" stroke-dasharray="3,3"/>
        <circle cx="${gx(q)}" cy="${gy(p)}" r="5" fill="#38bdf8"/>
      `;
    }
    document.getElementById(`m1-${slotNum}-svg`).innerHTML = html;
    sync();
  }

  function sync() {
    window.ExamEngine.updateWordBadge(taEssay, wb);
    window.ExamEngine.saveDraft(draftKey, {
      a: Number(slA.value), fc: Number(slFc.value), mc: Number(slMc.value), q: Number(slQ.value),
      numInput: inpNum.value, essay: taEssay.value, pasteCount
    });
  }

  [slA, slFc, slMc, slQ, inpNum, taEssay].forEach(el => el.addEventListener('input', render));
  render();
}

function gradeMonopoly(slotNum, studentId) {
  const v = getMonopolyVariant(studentId);
  const d = window.ExamEngine.getDraft(`task${slotNum}`) || {};
  const optQ = (v.a - v.mc) / 2;
  const optP = v.a - optQ;
  const qc = v.a - v.mc;
  const trueDWL = 0.5 * (optP - v.mc) * (qc - optQ);

  let simScore = 0;
  if (Number(d.a) === v.a) simScore += 2.5;
  if (Number(d.fc) === v.fc) simScore += 2.5;
  if (Number(d.mc) === v.mc) simScore += 2.5;
  if (Number(d.q) === optQ) simScore += 2.5;

  const userDWL = parseFloat(d.numInput);
  let calcScore = 0;
  if (!isNaN(userDWL) && Math.abs(userDWL - trueDWL) <= Math.max(1.5, trueDWL * 0.03)) calcScore = 5;
  else if (!isNaN(userDWL) && Math.abs(userDWL - trueDWL) <= trueDWL * 0.12) calcScore = 2.5;

  const essayEval = window.ExamEngine.evaluateEssay(
    d.essay || '',
    [optQ, optP, trueDWL],
    [['mr', 'предельн', 'marginal'], ['mc', 'издерж', 'cost'], ['цен', 'выпуск', 'price', 'output'], ['потер', 'dwl', 'deadweight']],
    d.pasteCount || 0
  );

  return {
    taskName: 'Monopoly',
    score: Math.round((simScore + calcScore + essayEval.score) * 10) / 10,
    maxScore: 25,
    breakdown: `Sim:${simScore}/10 | DWL:${calcScore}/5 (ref ${trueDWL.toFixed(1)}) | Essay:${essayEval.score}/10`,
    words: essayEval.words,
    aiRisk: essayEval.aiRisk,
    essay: d.essay || ''
  };
}

// ============================================================================
// 2. ДУОПОЛИЯ КУРНО (COURNOT DUOPOLY — без координат Nash и без карточек прибыли)
// ============================================================================
const COURNOT_SCENARIOS = [
  { ru: "Два оператора магистральных оптоволоконных сетей в регионе", en: "Two regional backbone fiber-optic operators" },
  { ru: "Два производителя специализированных промышленных дронов", en: "Two manufacturers of specialized industrial drones" },
  { ru: "Две авиакомпании на прямом межрегиональном маршруте", en: "Two airlines operating a direct interregional route" },
  { ru: "Два поставщика облачных вычислительных кластеров для банков", en: "Two providers of cloud compute clusters for banks" },
  { ru: "Два завода по выпуску высокочистого технического кремния", en: "Two plants producing high-purity industrial silicon" },
  { ru: "Две логистические компании на трансграничном терминале", en: "Two logistics firms at a cross-border freight terminal" },
  { ru: "Два производителя литий-ионных накопителей энергии", en: "Two manufacturers of lithium-ion energy storage units" },
  { ru: "Две судоходные линии на паромной переправе", en: "Two shipping lines on a regional ferry corridor" }
];

function getCournotVariant(studentId) {
  const idx = Math.max(0, Number(studentId) || 0);
  const sc = COURNOT_SCENARIOS[idx % COURNOT_SCENARIOS.length];
  const aPool = [100, 120, 140];
  const mcPool = [20, 30, 40];
  const a = aPool[idx % aPool.length];
  const mc = mcPool[Math.floor(idx / 3) % mcPool.length];

  // Выбираем q2 так, чтобы оптимальный ответ q1* = (a - mc - q2)/2 был целым числом!
  const rem = a - mc;
  const q2Options = [rem / 2 - 10, rem / 2, rem / 2 + 10, rem / 2 + 16].filter(x => x > 10 && x < rem - 10 && (rem - x) % 2 === 0);
  const q2 = q2Options[idx % q2Options.length] || Math.floor(rem / 2);
  const optQ1 = (a - mc - q2) / 2;

  return {
    id: idx + 1,
    titleRu: `${idx + 1}. ${sc.ru}`,
    titleEn: `${idx + 1}. ${sc.en}`,
    a, mc, q2, optQ1
  };
}

function mountCournot(containerEl, slotNum, studentId, lang) {
  const v = getCournotVariant(studentId);
  const isEn = lang === 'en';
  const draftKey = `task${slotNum}`;
  const saved = window.ExamEngine.getDraft(draftKey) || {};

  const initA = saved.a ?? 80;
  const initMc = saved.mc ?? 10;
  const initQ2 = saved.q2 ?? 10;
  const initQ1 = saved.q1 ?? 10;
  const initPi1 = saved.numInput ?? '';
  const initEssay = saved.essay ?? '';

  containerEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section class="lg:col-span-5 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <h1 class="text-sm font-extrabold text-amber-400 uppercase tracking-wide">
              ${isEn ? `Task ${slotNum} (25 pts): Cournot Duopoly` : `Задание ${slotNum} (25 баллов): Дуополия Курно`}
            </h1>
            <span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">#${v.id}</span>
          </div>

          <div class="bg-[#0e1015] border-l-4 border-sky-400 rounded-r-lg p-3 mb-3 text-xs leading-relaxed">
            <div class="font-bold text-sky-300 mb-1">${isEn ? v.titleEn : v.titleRu}</div>
            <p class="text-slate-300 mb-2">
              ${isEn
                ? 'Market demand is P = a − (q₁ + q₂) with symmetric marginal cost MC. Set variant parameters and find your best-response output q₁*(q₂) on the reaction curve graph.'
                : 'Рыночный спрос P = a − (q₁ + q₂), предельные издержки обеих фирм равны MC. Выставите параметры варианта и определите по графику кривых реакции оптимальный выпуск нашей фирмы q₁*(q₂).'}
            </p>
            <div class="grid grid-cols-2 gap-1.5 bg-[#151922] p-2 rounded border border-slate-800 font-mono text-[11px]">
              <div>${isEn ? 'Demand:' : 'Спрос:'} <span class="text-sky-400 font-bold">a = ${v.a}</span></div>
              <div>${isEn ? 'Marginal Cost:' : 'Пред. изд.:'} <span class="text-emerald-400 font-bold">MC = ${v.mc}</span></div>
              <div>${isEn ? 'Rival Output:' : 'Выпуск соседа:'} <span class="text-red-400 font-bold">q₂ = ${v.q2}</span></div>
              <div>${isEn ? 'Goal:' : 'Цель:'} <span class="text-amber-300 font-bold">max π₁(q₁|q₂)</span></div>
            </div>
          </div>

          <div class="space-y-2.5 text-xs">
            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '1. Max Price (a):' : '1. Макс. цена спроса (a):'}</span>
                <span class="mono font-bold text-sky-400" id="m2-${slotNum}-val-a">${initA}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m2-${slotNum}-sl-a" class="retro-range" min="80" max="150" step="10" value="${initA}">
            </div>

            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '2. Marginal Cost (MC):' : '2. Предельные издержки (MC):'}</span>
                <span class="mono font-bold text-emerald-400" id="m2-${slotNum}-val-mc">${initMc}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m2-${slotNum}-sl-mc" class="retro-range" min="10" max="50" step="10" value="${initMc}">
            </div>

            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '3. Rival Output (q₂):' : '3. Выпуск конкурента (q₂):'}</span>
                <span class="mono font-bold text-red-400" id="m2-${slotNum}-val-q2">${initQ2}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m2-${slotNum}-sl-q2" class="retro-range" min="0" max="80" step="1" value="${initQ2}">
            </div>

            <div class="retro-box border-amber-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-amber-300">${isEn ? '4. Our Firm Output (q₁):' : '4. Выпуск нашей фирмы (q₁):'}</span>
                <span class="mono font-bold text-amber-400" id="m2-${slotNum}-val-q1">${initQ1}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m2-${slotNum}-sl-q1" class="retro-range" min="0" max="80" step="1" value="${initQ1}">
            </div>
          </div>
        </div>
      </section>

      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'Cournot Best-Response Curves BR₁(q₂) & BR₂(q₁)' : 'Кривые реакции дуополистов BR₁(q₂) и BR₂(q₁)'}
            </h2>
            <div class="flex gap-3 text-[10px] font-mono">
              <span class="text-sky-400">■ BR₁(q₂)</span>
              <span class="text-red-400">■ BR₂(q₁)</span>
              <span class="text-amber-300">● (q₁; q₂)</span>
            </div>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m2-${slotNum}-svg" viewBox="0 0 540 250" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-2 gap-2.5 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Total Market Output Q = q₁ + q₂' : 'Общий выпуск рынка Q = q₁ + q₂'}</div>
              <div class="mono text-sm font-bold text-sky-400" id="m2-${slotNum}-kpi-tot">—</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Market Price P(Q)' : 'Рыночная цена P(Q)'}</div>
              <div class="mono text-sm font-bold text-emerald-300" id="m2-${slotNum}-kpi-p">—</div>
            </div>
          </div>
        </div>

        <div class="bg-[#0e1015] border border-slate-700/80 rounded-xl p-3 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-1 border-b border-slate-800 pb-1.5">
            <span class="font-bold text-emerald-400 uppercase tracking-wide">
              ${isEn ? `Answer — Task ${slotNum} (25 pts):` : `Ответ — Задание ${slotNum} (25 баллов):`}
            </span>
            <span class="text-[11px] text-sky-300 font-semibold">
              ${isEn ? 'Step 1 (10 pts): Set parameters & best-response q₁* on sliders' : 'Шаг 1 (10 б.): Выставите параметры и наилучший ответ q₁* на ползунках'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn
                  ? 'Step 2 (5 pts): Calculate our firm profit π₁ at optimal q₁*:'
                  : 'Шаг 2 (5 б.): Рассчитайте прибыль нашей фирмы π₁ при оптимальном q₁*:'}
              </label>
              <input type="number" step="0.1" id="m2-${slotNum}-num" value="${initPi1}"
                     placeholder="${isEn ? 'Enter numeric value' : 'Введите число'}"
                     class="w-full bg-[#161a23] border border-slate-700 rounded-lg px-3 py-2 mono text-sm text-white focus:outline-none focus:border-sky-400">
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] text-slate-300 font-semibold">
                  ${isEn ? 'Step 3 (10 pts): Conclusion (30–50 words):' : 'Шаг 3 (10 б.): Вывод (30–50 слов):'}
                </label>
                <span id="m2-${slotNum}-wb" class="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">0</span>
              </div>
              <textarea id="m2-${slotNum}-essay"
                        placeholder="${isEn ? 'Compare q₁*, q₂, and the Nash equilibrium on the graph (30–50 words)...' : 'Сравните выпуск q₁*, долю конкурента q₂ и точку равновесия Нэша на графике (30–50 слов)...'}"
                        class="w-full h-24 resize-none overflow-y-auto bg-[#161a23] border border-slate-700 rounded-lg p-2 text-xs leading-relaxed text-slate-200 focus:outline-none focus:border-sky-400">${initEssay}</textarea>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const slA = document.getElementById(`m2-${slotNum}-sl-a`);
  const slMc = document.getElementById(`m2-${slotNum}-sl-mc`);
  const slQ2 = document.getElementById(`m2-${slotNum}-sl-q2`);
  const slQ1 = document.getElementById(`m2-${slotNum}-sl-q1`);
  const inpNum = document.getElementById(`m2-${slotNum}-num`);
  const taEssay = document.getElementById(`m2-${slotNum}-essay`);
  const wb = document.getElementById(`m2-${slotNum}-wb`);

  let pasteCount = saved.pasteCount || 0;
  taEssay.addEventListener('paste', (e) => {
    pasteCount++;
    e.preventDefault();
    wb.textContent = isEn ? '⚠ Paste disabled' : '⚠ Вставка отключена';
    wb.style.color = '#fb7185';
    sync();
  });

  function render() {
    const a = Number(slA.value), mc = Number(slMc.value), q2 = Number(slQ2.value), q1 = Number(slQ1.value);
    document.getElementById(`m2-${slotNum}-val-a`).textContent = a;
    document.getElementById(`m2-${slotNum}-val-mc`).textContent = mc;
    document.getElementById(`m2-${slotNum}-val-q2`).textContent = q2;
    document.getElementById(`m2-${slotNum}-val-q1`).textContent = q1;

    const totQ = q1 + q2;
    const p = Math.max(0, a - totQ);
    document.getElementById(`m2-${slotNum}-kpi-tot`).textContent = totQ;
    document.getElementById(`m2-${slotNum}-kpi-p`).textContent = p.toFixed(1);

    const maxAxis = 120;
    const gx = val => 55 + (Math.min(maxAxis, Math.max(0, val)) / maxAxis) * 450;
    const gy = val => 215 - (Math.min(maxAxis, Math.max(0, val)) / maxAxis) * 190;

    const intercept = Math.max(0, a - mc);
    const halfInt = intercept / 2;
    const nashQ = intercept / 3;

    let html = `
      <line x1="55" y1="215" x2="515" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <line x1="55" y1="20" x2="55" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <text x="285" y="242" fill="#94a3b8" font-size="11" text-anchor="middle">${isEn ? 'Firm 1 Output (q₁)' : 'Выпуск нашей фирмы (q₁)'}</text>
      <text x="16" y="120" fill="#94a3b8" font-size="11" transform="rotate(-90 16 120)" text-anchor="middle">${isEn ? 'Rival Output (q₂)' : 'Выпуск конкурента (q₂)'}</text>
    `;
    [20, 40, 60, 80, 100, 120].forEach(val => {
      html += `<line x1="55" y1="${gy(val)}" x2="510" y2="${gy(val)}" stroke="#1e2430" stroke-width="1"/>
               <line x1="${gx(val)}" y1="22" x2="${gx(val)}" y2="215" stroke="#1e2430" stroke-width="1"/>
               <text x="48" y="${gy(val)+4}" fill="#64748b" font-size="9" text-anchor="end">${val}</text>
               <text x="${gx(val)}" y="228" fill="#64748b" font-size="9" text-anchor="middle">${val}</text>`;
    });

    // BR1(q2): q1 = (a - mc - q2)/2 -> endpoints (0, a-mc) and ((a-mc)/2, 0)
    html += `<line x1="${gx(0)}" y1="${gy(intercept)}" x2="${gx(halfInt)}" y2="${gy(0)}" stroke="#38bdf8" stroke-width="2.5"/>
             <text x="${gx(halfInt)+4}" y="${gy(0)-4}" fill="#38bdf8" font-size="10.5" font-weight="bold">BR₁</text>`;

    // BR2(q1): q2 = (a - mc - q1)/2 -> endpoints (0, (a-mc)/2) and (a-mc, 0)
    html += `<line x1="${gx(0)}" y1="${gy(halfInt)}" x2="${gx(intercept)}" y2="${gy(0)}" stroke="#f87171" stroke-width="2.5"/>
             <text x="${gx(intercept)+4}" y="${gy(0)-4}" fill="#f87171" font-size="10.5" font-weight="bold">BR₂</text>`;

    // Nash marker (no numeric coordinates revealed!)
    html += `<circle cx="${gx(nashQ)}" cy="${gy(nashQ)}" r="4.5" fill="#10b981" stroke="#fff" stroke-width="1"/>
             <text x="${gx(nashQ)+6}" y="${gy(nashQ)-6}" fill="#34d399" font-size="10" font-weight="bold">Nash</text>`;

    // Active strategy point (q1, q2)
    html += `
      <line x1="${gx(q1)}" y1="${gy(q2)}" x2="${gx(q1)}" y2="215" stroke="#fbbf24" stroke-dasharray="3,3"/>
      <line x1="55" y1="${gy(q2)}" x2="${gx(q1)}" y2="${gy(q2)}" stroke="#fbbf24" stroke-dasharray="3,3"/>
      <circle cx="${gx(q1)}" cy="${gy(q2)}" r="5.5" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>
    `;

    document.getElementById(`m2-${slotNum}-svg`).innerHTML = html;
    sync();
  }

  function sync() {
    window.ExamEngine.updateWordBadge(taEssay, wb);
    window.ExamEngine.saveDraft(draftKey, {
      a: Number(slA.value), mc: Number(slMc.value), q2: Number(slQ2.value), q1: Number(slQ1.value),
      numInput: inpNum.value, essay: taEssay.value, pasteCount
    });
  }

  [slA, slMc, slQ2, slQ1, inpNum, taEssay].forEach(el => el.addEventListener('input', render));
  render();
}

function gradeCournot(slotNum, studentId) {
  const v = getCournotVariant(studentId);
  const d = window.ExamEngine.getDraft(`task${slotNum}`) || {};
  const optP = v.a - (v.optQ1 + v.q2);
  const truePi1 = (optP - v.mc) * v.optQ1;

  let simScore = 0;
  if (Number(d.a) === v.a) simScore += 2.5;
  if (Number(d.mc) === v.mc) simScore += 2.5;
  if (Number(d.q2) === v.q2) simScore += 2.5;
  if (Number(d.q1) === v.optQ1) simScore += 2.5;

  const userPi = parseFloat(d.numInput);
  let calcScore = 0;
  if (!isNaN(userPi) && Math.abs(userPi - truePi1) <= Math.max(2, truePi1 * 0.03)) calcScore = 5;
  else if (!isNaN(userPi) && Math.abs(userPi - truePi1) <= truePi1 * 0.12) calcScore = 2.5;

  const essayEval = window.ExamEngine.evaluateEssay(
    d.essay || '',
    [v.optQ1, truePi1],
    [['реакц', 'курно', 'нэш', 'reaction', 'cournot', 'nash'], ['конкурент', 'дол', 'выпуск', 'rival', 'output'], ['прибыл', 'цен', 'profit', 'price']],
    d.pasteCount || 0
  );

  return {
    taskName: 'Cournot',
    score: Math.round((simScore + calcScore + essayEval.score) * 10) / 10,
    maxScore: 25,
    breakdown: `Sim:${simScore}/10 (ref q1*=${v.optQ1}) | Pi1:${calcScore}/5 (ref ${truePi1.toFixed(1)}) | Essay:${essayEval.score}/10`,
    words: essayEval.words,
    aiRisk: essayEval.aiRisk,
    essay: d.essay || ''
  };
}

// ============================================================================
// 3. АНТИМОНОПОЛЬНОЕ РЕГУЛИРОВАНИЕ (PRICE CEILING — без цифр внутри треугольников)
// ============================================================================
const REG_SCENARIOS = [
  { ru: "Регулирование тарифа региональной теплоэлектроцентрали", en: "Tariff regulation of a regional combined heat and power plant" },
  { ru: "Потолок цен на услуги единственного оператора водоснабжения", en: "Price ceiling on the sole municipal water supply operator" },
  { ru: "Регулирование сборов единственного аэропорта региона", en: "Fee cap on the sole regional hub airport" },
  { ru: "Ограничение тарифа на передачу электроэнергии по магистральным сетям", en: "Transmission tariff ceiling on the high-voltage power grid" },
  { ru: "Регулирование цен на услуги единственного зернового терминала", en: "Price cap on the sole regional grain export terminal" },
  { ru: "Потолок стоимости проезда по единственному платному мосту", en: "Toll ceiling on the sole regional bridge crossing" }
];

function getRegulationVariant(studentId) {
  const idx = Math.max(0, Number(studentId) || 0);
  const sc = REG_SCENARIOS[idx % REG_SCENARIOS.length];
  const aPool = [100, 120, 140];
  const mcPool = [20, 30, 40];
  const a = aPool[idx % aPool.length];
  const mc = mcPool[Math.floor(idx / 3) % mcPool.length];

  // Потолок Ph ставим между MC и монопольной ценой Pm, с шагом 5
  const pm = (a + mc) / 2;
  const ph = mc + 10 + ((idx * 5) % Math.max(10, pm - mc - 10));
  const qReg = a - ph;
  const trueCS = 0.5 * (a - ph) * qReg;

  return {
    id: idx + 1,
    titleRu: `${idx + 1}. ${sc.ru}`,
    titleEn: `${idx + 1}. ${sc.en}`,
    a, mc, ph, qReg, trueCS
  };
}

function mountRegulation(containerEl, slotNum, studentId, lang) {
  const v = getRegulationVariant(studentId);
  const isEn = lang === 'en';
  const draftKey = `task${slotNum}`;
  const saved = window.ExamEngine.getDraft(draftKey) || {};

  const initA = saved.a ?? 80;
  const initMc = saved.mc ?? 10;
  const initPh = saved.ph ?? 80;
  const initCs = saved.numInput ?? '';
  const initEssay = saved.essay ?? '';

  containerEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section class="lg:col-span-5 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <h1 class="text-sm font-extrabold text-amber-400 uppercase tracking-wide">
              ${isEn ? `Task ${slotNum} (25 pts): Price Cap Regulation` : `Задание ${slotNum} (25 баллов): Потолок цен (Ph)`}
            </h1>
            <span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">#${v.id}</span>
          </div>

          <div class="bg-[#0e1015] border-l-4 border-emerald-400 rounded-r-lg p-3 mb-3 text-xs leading-relaxed">
            <div class="font-bold text-emerald-300 mb-1">${isEn ? v.titleEn : v.titleRu}</div>
            <p class="text-slate-300 mb-2">
              ${isEn
                ? 'The regulator sets a price ceiling Ph on a natural monopoly with demand P = a − Q and constant marginal cost MC. Set your variant parameters on the sliders.'
                : 'Регулятор устанавливает потолок цены Ph для монополиста со спросом P = a − Q и предельными издержками MC. Выставите параметры варианта на ползунках.'}
            </p>
            <div class="grid grid-cols-2 gap-1.5 bg-[#151922] p-2 rounded border border-slate-800 font-mono text-[11px]">
              <div>${isEn ? 'Demand:' : 'Спрос:'} <span class="text-sky-400 font-bold">a = ${v.a}</span></div>
              <div>${isEn ? 'Marginal Cost:' : 'Пред. изд.:'} <span class="text-emerald-400 font-bold">MC = ${v.mc}</span></div>
              <div>${isEn ? 'Price Ceiling:' : 'Потолок цены:'} <span class="text-amber-300 font-bold">Ph = ${v.ph}</span></div>
              <div>${isEn ? 'Target:' : 'Найти:'} <span class="text-sky-300 font-bold">CS</span></div>
            </div>
          </div>

          <div class="space-y-2.5 text-xs">
            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '1. Max Price (a):' : '1. Макс. цена спроса (a):'}</span>
                <span class="mono font-bold text-sky-400" id="m3r-${slotNum}-val-a">${initA}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3r-${slotNum}-sl-a" class="retro-range" min="80" max="150" step="10" value="${initA}">
            </div>

            <div class="retro-box">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-slate-300">${isEn ? '2. Marginal Cost (MC):' : '2. Предельные издержки (MC):'}</span>
                <span class="mono font-bold text-emerald-400" id="m3r-${slotNum}-val-mc">${initMc}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3r-${slotNum}-sl-mc" class="retro-range" min="10" max="50" step="10" value="${initMc}">
            </div>

            <div class="retro-box border-amber-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-amber-300">${isEn ? '3. Regulated Price Ceiling (Ph):' : '3. Регулируемый потолок цены (Ph):'}</span>
                <span class="mono font-bold text-amber-400" id="m3r-${slotNum}-val-ph">${initPh}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3r-${slotNum}-sl-ph" class="retro-range" min="15" max="120" step="5" value="${initPh}">
            </div>
          </div>
        </div>
      </section>

      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'Welfare Areas under Price Ceiling (CS, PS, DWL)' : 'Зоны общественного благосостояния при потолке цены'}
            </h2>
            <div class="flex gap-3 text-[10px] font-mono">
              <span class="text-sky-400">■ CS</span>
              <span class="text-emerald-400">■ PS</span>
              <span class="text-red-400">■ DWL</span>
            </div>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m3r-${slotNum}-svg" viewBox="0 0 540 250" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-2 gap-2.5 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Supplied Output Q' : 'Фактический выпуск Q'}</div>
              <div class="mono text-sm font-bold text-sky-400" id="m3r-${slotNum}-kpi-q">—</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Efficient Output Qc' : 'Эффективный выпуск Qc'}</div>
              <div class="mono text-sm font-bold text-emerald-300" id="m3r-${slotNum}-kpi-qc">—</div>
            </div>
          </div>
        </div>

        <div class="bg-[#0e1015] border border-slate-700/80 rounded-xl p-3 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-1 border-b border-slate-800 pb-1.5">
            <span class="font-bold text-emerald-400 uppercase tracking-wide">
              ${isEn ? `Answer — Task ${slotNum} (25 pts):` : `Ответ — Задание ${slotNum} (25 баллов):`}
            </span>
            <span class="text-[11px] text-sky-300 font-semibold">
              ${isEn ? 'Step 1 (10 pts): Set a, MC, and Ph on sliders' : 'Шаг 1 (10 б.): Установите a, MC и Ph на ползунках'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn
                  ? 'Step 2 (5 pts): Calculate Consumer Surplus (CS) using axis coordinates:'
                  : 'Шаг 2 (5 б.): Вычислите излишек потребителя (CS) по координатам на осях:'}
              </label>
              <input type="number" step="0.1" id="m3r-${slotNum}-num" value="${initCs}"
                     placeholder="${isEn ? 'Enter numeric value' : 'Введите число'}"
                     class="w-full bg-[#161a23] border border-slate-700 rounded-lg px-3 py-2 mono text-sm text-white focus:outline-none focus:border-sky-400">
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] text-slate-300 font-semibold">
                  ${isEn ? 'Step 3 (10 pts): Conclusion (30–50 words):' : 'Шаг 3 (10 б.): Вывод (30–50 слов):'}
                </label>
                <span id="m3r-${slotNum}-wb" class="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">0</span>
              </div>
              <textarea id="m3r-${slotNum}-essay"
                        placeholder="${isEn ? 'Explain how the price cap affects output, CS, and DWL (30–50 words)...' : 'Объясните, как потолок цены влияет на выпуск, излишек потребителя и DWL (30–50 слов)...'}"
                        class="w-full h-24 resize-none overflow-y-auto bg-[#161a23] border border-slate-700 rounded-lg p-2 text-xs leading-relaxed text-slate-200 focus:outline-none focus:border-sky-400">${initEssay}</textarea>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const slA = document.getElementById(`m3r-${slotNum}-sl-a`);
  const slMc = document.getElementById(`m3r-${slotNum}-sl-mc`);
  const slPh = document.getElementById(`m3r-${slotNum}-sl-ph`);
  const inpNum = document.getElementById(`m3r-${slotNum}-num`);
  const taEssay = document.getElementById(`m3r-${slotNum}-essay`);
  const wb = document.getElementById(`m3r-${slotNum}-wb`);

  let pasteCount = saved.pasteCount || 0;
  taEssay.addEventListener('paste', (e) => {
    pasteCount++;
    e.preventDefault();
    wb.textContent = isEn ? '⚠ Paste disabled' : '⚠ Вставка отключена';
    wb.style.color = '#fb7185';
    sync();
  });

  function render() {
    const a = Number(slA.value), mc = Number(slMc.value), ph = Number(slPh.value);
    document.getElementById(`m3r-${slotNum}-val-a`).textContent = a;
    document.getElementById(`m3r-${slotNum}-val-mc`).textContent = mc;
    document.getElementById(`m3r-${slotNum}-val-ph`).textContent = ph;

    const qc = Math.max(0, a - mc);
    const qm = qc / 2;
    const pm = a - qm;
    const qSup = ph >= pm ? qm : (ph >= mc ? (a - ph) : 0);
    const pDemandAtQ = a - qSup;

    document.getElementById(`m3r-${slotNum}-kpi-q`).textContent = qSup.toFixed(0);
    document.getElementById(`m3r-${slotNum}-kpi-qc`).textContent = qc.toFixed(0);

    const maxQ = 150, maxP = 160;
    const gx = val => 55 + (val / maxQ) * 455;
    const gy = val => 215 - (Math.min(maxP, Math.max(0, val)) / maxP) * 190;

    let html = `
      <line x1="55" y1="215" x2="515" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <line x1="55" y1="20" x2="55" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <text x="285" y="242" fill="#94a3b8" font-size="11" text-anchor="middle">${isEn ? 'Output Q' : 'Выпуск Q'}</text>
      <text x="16" y="120" fill="#94a3b8" font-size="11" transform="rotate(-90 16 120)" text-anchor="middle">${isEn ? 'Price / Cost' : 'Цена / Издержки'}</text>
    `;
    [40, 80, 120].forEach(val => {
      html += `<line x1="55" y1="${gy(val)}" x2="510" y2="${gy(val)}" stroke="#1e2430" stroke-width="1"/>
               <text x="48" y="${gy(val)+4}" fill="#64748b" font-size="9" text-anchor="end">${val}</text>`;
    });

    // Welfare polygons WITHOUT numeric values inside!
    if (qSup > 0) {
      const pEff = Math.max(ph, pDemandAtQ);
      // Blue CS area
      html += `<polygon points="${gx(0)},${gy(a)} ${gx(0)},${gy(pEff)} ${gx(qSup)},${gy(pEff)}" fill="rgba(56, 189, 248, 0.35)"/>`;
      // Green PS rectangle
      if (pEff > mc) {
        html += `<rect x="${gx(0)}" y="${gy(pEff)}" width="${gx(qSup)-gx(0)}" height="${gy(mc)-gy(pEff)}" fill="rgba(52, 211, 153, 0.32)"/>`;
      }
      // Red DWL triangle
      if (qSup < qc && pEff > mc) {
        html += `<polygon points="${gx(qSup)},${gy(pEff)} ${gx(qSup)},${gy(mc)} ${gx(qc)},${gy(mc)}" fill="rgba(239, 68, 68, 0.42)"/>`;
      }
    }

    // Demand, MC, and Ph lines
    html += `<line x1="${gx(0)}" y1="${gy(a)}" x2="${gx(a)}" y2="${gy(0)}" stroke="#38bdf8" stroke-width="2.5"/>`;
    html += `<line x1="55" y1="${gy(mc)}" x2="510" y2="${gy(mc)}" stroke="#34d399" stroke-width="2.5"/>`;
    html += `<line x1="55" y1="${gy(ph)}" x2="510" y2="${gy(ph)}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,3"/>`;

    // Axis coordinate callouts so student can calculate triangle areas cleanly!
    html += `<text x="48" y="${gy(a)+4}" fill="#38bdf8" font-size="9.5" font-weight="bold" text-anchor="end">a=${a}</text>`;
    html += `<text x="48" y="${gy(ph)+4}" fill="#fbbf24" font-size="9.5" font-weight="bold" text-anchor="end">Ph=${ph}</text>`;
    html += `<text x="48" y="${gy(mc)+4}" fill="#34d399" font-size="9.5" font-weight="bold" text-anchor="end">MC=${mc}</text>`;

    if (qSup > 0) {
      html += `<line x1="${gx(qSup)}" y1="${gy(pDemandAtQ)}" x2="${gx(qSup)}" y2="215" stroke="#38bdf8" stroke-dasharray="3,3"/>`;
      html += `<text x="${gx(qSup)}" y="228" fill="#38bdf8" font-size="9.5" font-weight="bold" text-anchor="middle">Q=${qSup}</text>`;
    }
    html += `<text x="${gx(qc)}" y="228" fill="#34d399" font-size="9.5" font-weight="bold" text-anchor="middle">Qc=${qc}</text>`;

    document.getElementById(`m3r-${slotNum}-svg`).innerHTML = html;
    sync();
  }

  function sync() {
    window.ExamEngine.updateWordBadge(taEssay, wb);
    window.ExamEngine.saveDraft(draftKey, {
      a: Number(slA.value), mc: Number(slMc.value), ph: Number(slPh.value),
      numInput: inpNum.value, essay: taEssay.value, pasteCount
    });
  }

  [slA, slMc, slPh, inpNum, taEssay].forEach(el => el.addEventListener('input', render));
  render();
}

function gradeRegulation(slotNum, studentId) {
  const v = getRegulationVariant(studentId);
  const d = window.ExamEngine.getDraft(`task${slotNum}`) || {};

  let simScore = 0;
  if (Number(d.a) === v.a) simScore += 3;
  if (Number(d.mc) === v.mc) simScore += 3;
  if (Number(d.ph) === v.ph) simScore += 4;

  const userCS = parseFloat(d.numInput);
  let calcScore = 0;
  if (!isNaN(userCS) && Math.abs(userCS - v.trueCS) <= Math.max(2, v.trueCS * 0.03)) calcScore = 5;
  else if (!isNaN(userCS) && Math.abs(userCS - v.trueCS) <= v.trueCS * 0.12) calcScore = 2.5;

  const essayEval = window.ExamEngine.evaluateEssay(
    d.essay || '',
    [v.qReg, v.trueCS],
    [['потолок', 'регулир', 'цен', 'ceiling', 'price', 'cap'], ['выпуск', 'дефицит', 'output'], ['излиш', 'потребител', 'потер', 'surplus', 'dwl']],
    d.pasteCount || 0
  );

  return {
    taskName: 'Regulation',
    score: Math.round((simScore + calcScore + essayEval.score) * 10) / 10,
    maxScore: 25,
    breakdown: `Sim:${simScore}/10 | CS:${calcScore}/5 (ref ${v.trueCS.toFixed(1)}) | Essay:${essayEval.score}/10`,
    words: essayEval.words,
    aiRisk: essayEval.aiRisk,
    essay: d.essay || ''
  };
}

// ============================================================================
// 4. ПРЕДЕЛЬНЫЙ ПРОДУКТ ТРУДА (MPL — без подсказок в таблице и без подсветки)
// ============================================================================
const MPL_SCENARIOS = [
  { ru: "Кофейня в бизнес-центре (бариста на одной эспрессо-машине)", en: "Business-center coffee shop (baristas sharing one espresso machine)" },
  { ru: "Небольшая пекарня с одной промышленной печью", en: "Artisan bakery operating a single commercial oven" },
  { ru: "Автомойка самообслуживания с двумя постами", en: "Two-bay car wash station" },
  { ru: "Цех сборки электронных плат на одном конвейере", en: "PCB assembly workshop on a single line" },
  { ru: "Склад экспресс-доставки с одним погрузчиком", en: "Express delivery warehouse with one forklift" },
  { ru: "Типография оперативной печати с одним офсетным станком", en: "Quick-print shop with one offset press" }
];

const MPL_SCHEDULES = [
  [0, 12, 22, 30, 36, 40, 42],
  [0, 15, 28, 39, 48, 55, 60],
  [0, 10, 19, 27, 34, 40, 44],
  [0, 14, 26, 36, 44, 50, 54]
];

function getMplVariant(studentId) {
  const idx = Math.max(0, Number(studentId) || 0);
  const sc = MPL_SCENARIOS[idx % MPL_SCENARIOS.length];
  const qArr = MPL_SCHEDULES[idx % MPL_SCHEDULES.length];
  const pPool = [10, 15, 20, 25];
  const p = pPool[Math.floor(idx / 4) % pPool.length];

  // Выбираем зарплату W так, чтобы остановка найма приходилась на L = 3, 4 или 5
  const targetL = 3 + (idx % 3); // 3, 4 или 5
  const mplAtTarget = qArr[targetL] - qArr[targetL - 1];
  const mplNext = qArr[targetL + 1] - qArr[targetL];
  const w = Math.round(((mplAtTarget + mplNext) / 2) * p);

  let totalProfitAdd = 0;
  for (let l = 1; l <= targetL; l++) {
    const mpl = qArr[l] - qArr[l - 1];
    totalProfitAdd += (p * mpl - w);
  }

  return {
    id: idx + 1,
    titleRu: `${idx + 1}. ${sc.ru}`,
    titleEn: `${idx + 1}. ${sc.en}`,
    qArr, p, w, optL: targetL, trueProfit: totalProfitAdd
  };
}

function mountMpl(containerEl, slotNum, studentId, lang) {
  const v = getMplVariant(studentId);
  const isEn = lang === 'en';
  const draftKey = `task${slotNum}`;
  const saved = window.ExamEngine.getDraft(draftKey) || {};

  const initL = saved.optL ?? 0;
  const decisions = saved.decisions || {};
  const initProfit = saved.numInput ?? '';
  const initEssay = saved.essay ?? '';

  containerEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section class="lg:col-span-5 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <h1 class="text-sm font-extrabold text-amber-400 uppercase tracking-wide">
              ${isEn ? `Task ${slotNum} (25 pts): Marginal Product of Labor` : `Задание ${slotNum} (25 баллов): Предельный продукт труда`}
            </h1>
            <span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">#${v.id}</span>
          </div>

          <div class="bg-[#0e1015] border-l-4 border-purple-400 rounded-r-lg p-3 mb-3 text-xs leading-relaxed">
            <div class="font-bold text-purple-300 mb-1">${isEn ? v.titleEn : v.titleRu}</div>
            <p class="text-slate-300 mb-2">
              ${isEn
                ? 'Output price P and shift wage W are fixed. Decide which workers to hire in the table and set optimal staff size L* on the slider.'
                : 'Цена единицы продукции P и ставка зарплаты за смену W фиксированы. Отметьте в таблице, кого из работников стоит нанять, и выставьте оптимальный штат L* ползунком.'}
            </p>
            <div class="grid grid-cols-2 gap-1.5 bg-[#151922] p-2 rounded border border-slate-800 font-mono text-[11px]">
              <div>${isEn ? 'Product Price:' : 'Цена товара:'} <span class="text-sky-400 font-bold">P = ${v.p}</span></div>
              <div>${isEn ? 'Shift Wage:' : 'Зарплата смены:'} <span class="text-red-400 font-bold">W = ${v.w}</span></div>
            </div>
          </div>

          <!-- Clean table WITHOUT MPL / VMPL columns and WITHOUT active-row highlight -->
          <div class="bg-[#0e1015] border border-slate-800 rounded-lg overflow-hidden text-xs mb-3">
            <table class="w-full text-center">
              <thead class="bg-[#161a23] text-slate-400 text-[10px] uppercase">
                <tr>
                  <th class="py-1.5 px-2">L</th>
                  <th class="py-1.5 px-2">${isEn ? 'Total Output Q' : 'Общий выпуск Q'}</th>
                  <th class="py-1.5 px-2">${isEn ? 'Hiring Decision' : 'Решение о найме'}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/80 font-mono">
                ${[1, 2, 3, 4, 5, 6].map(l => {
                  const cur = decisions[l] || 'NONE';
                  return `
                    <tr>
                      <td class="py-1.5 px-2 font-bold text-slate-300">${l}</td>
                      <td class="py-1.5 px-2 text-sky-400 font-bold">${v.qArr[l]}</td>
                      <td class="py-1.5 px-2">
                        <select data-l="${l}" class="m4l-${slotNum}-dec bg-[#161a23] border border-slate-700 rounded px-2 py-1 text-[11px] text-amber-300">
                          <option value="NONE" ${cur==='NONE'?'selected':''}>—</option>
                          <option value="HIRE" ${cur==='HIRE'?'selected':''}>${isEn ? 'Hire' : 'Нанять'}</option>
                          <option value="SKIP" ${cur==='SKIP'?'selected':''}>${isEn ? 'Reject' : 'Отказ'}</option>
                        </select>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div class="retro-box border-purple-500/30 text-xs">
            <div class="flex justify-between mb-1">
              <span class="font-semibold text-purple-300">${isEn ? 'Optimal Staff Size (L*):' : 'Оптимальное число работников (L*):'}</span>
              <span class="mono font-bold text-purple-400" id="m4l-${slotNum}-val-l">${initL}</span>
            </div>
            <div class="retro-ticks"></div>
            <input type="range" id="m4l-${slotNum}-sl-l" class="retro-range" min="0" max="6" step="1" value="${initL}">
          </div>
        </div>
      </section>

      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'Total Product Curve Q(L)' : 'Кривая совокупного продукта труда Q(L)'}
            </h2>
            <span class="text-[10px] font-mono text-slate-400">${isEn ? 'Diminishing Marginal Returns' : 'Убывающая предельная отдача'}</span>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m4l-${slotNum}-svg" viewBox="0 0 540 245" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-2 gap-2.5 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Selected Output Q(L*)' : 'Выпуск при выбранном L*'}</div>
              <div class="mono text-sm font-bold text-sky-400" id="m4l-${slotNum}-kpi-q">0</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Total Revenue P × Q' : 'Совокупная выручка P × Q'}</div>
              <div class="mono text-sm font-bold text-emerald-300" id="m4l-${slotNum}-kpi-tr">0</div>
            </div>
          </div>
        </div>

        <div class="bg-[#0e1015] border border-slate-700/80 rounded-xl p-3 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-1 border-b border-slate-800 pb-1.5">
            <span class="font-bold text-emerald-400 uppercase tracking-wide">
              ${isEn ? `Answer — Task ${slotNum} (25 pts):` : `Ответ — Задание ${slotNum} (25 баллов):`}
            </span>
            <span class="text-[11px] text-sky-300 font-semibold">
              ${isEn ? 'Step 1 (10 pts): Mark hiring decisions & set L*' : 'Шаг 1 (10 б.): Отметьте найм в таблице и выставьте L*'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn
                  ? 'Step 2 (5 pts): Calculate maximum net operating profit (TR − W·L*):'
                  : 'Шаг 2 (5 б.): Рассчитайте максимальную операционную прибыль (TR − W·L*):'}
              </label>
              <input type="number" step="1" id="m4l-${slotNum}-num" value="${initProfit}"
                     placeholder="${isEn ? 'Enter numeric value' : 'Введите число'}"
                     class="w-full bg-[#161a23] border border-slate-700 rounded-lg px-3 py-2 mono text-sm text-white focus:outline-none focus:border-sky-400">
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] text-slate-300 font-semibold">
                  ${isEn ? 'Step 3 (10 pts): Conclusion (30–50 words):' : 'Шаг 3 (10 б.): Вывод (30–50 слов):'}
                </label>
                <span id="m4l-${slotNum}-wb" class="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">0</span>
              </div>
              <textarea id="m4l-${slotNum}-essay"
                        placeholder="${isEn ? 'Formulate your economic reasoning for stopping at L* (30–50 words)...' : 'Сформулируйте экономическое обоснование выбора L* (30–50 слов)...'}"
                        class="w-full h-24 resize-none overflow-y-auto bg-[#161a23] border border-slate-700 rounded-lg p-2 text-xs leading-relaxed text-slate-200 focus:outline-none focus:border-sky-400">${initEssay}</textarea>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const slL = document.getElementById(`m4l-${slotNum}-sl-l`);
  const inpNum = document.getElementById(`m4l-${slotNum}-num`);
  const taEssay = document.getElementById(`m4l-${slotNum}-essay`);
  const wb = document.getElementById(`m4l-${slotNum}-wb`);

  let pasteCount = saved.pasteCount || 0;
  taEssay.addEventListener('paste', (e) => {
    pasteCount++;
    e.preventDefault();
    wb.textContent = isEn ? '⚠ Paste disabled' : '⚠ Вставка отключена';
    wb.style.color = '#fb7185';
    sync();
  });

  function render() {
    const lVal = Number(slL.value);
    document.getElementById(`m4l-${slotNum}-val-l`).textContent = lVal;
    const qCur = v.qArr[lVal] || 0;
    document.getElementById(`m4l-${slotNum}-kpi-q`).textContent = qCur;
    document.getElementById(`m4l-${slotNum}-kpi-tr`).textContent = qCur * v.p;

    const maxQ = Math.max(...v.qArr) + 10;
    const gx = l => 55 + (l / 6) * 450;
    const gy = q => 210 - (q / maxQ) * 180;

    let html = `
      <line x1="55" y1="210" x2="515" y2="210" stroke="#64748b" stroke-width="1.5"/>
      <line x1="55" y1="20" x2="55" y2="210" stroke="#64748b" stroke-width="1.5"/>
      <text x="285" y="238" fill="#94a3b8" font-size="11" text-anchor="middle">${isEn ? 'Labor L (workers)' : 'Труд L (работники)'}</text>
      <text x="16" y="115" fill="#94a3b8" font-size="11" transform="rotate(-90 16 115)" text-anchor="middle">${isEn ? 'Total Output Q' : 'Выпуск Q'}</text>
    `;

    [0, 1, 2, 3, 4, 5, 6].forEach(l => {
      html += `<line x1="${gx(l)}" y1="25" x2="${gx(l)}" y2="210" stroke="#1e2430" stroke-width="1"/>
               <text x="${gx(l)}" y="224" fill="#64748b" font-size="9.5" text-anchor="middle">${l}</text>`;
    });

    const pts = v.qArr.map((q, l) => `${gx(l)},${gy(q)}`).join(' ');
    html += `<polyline points="${pts}" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.35"/>`;

    if (lVal > 0) {
      const activePts = v.qArr.slice(0, lVal + 1).map((q, l) => `${gx(l)},${gy(q)}`).join(' ');
      html += `<polyline points="${activePts}" fill="none" stroke="#c084fc" stroke-width="3"/>`;
    }

    v.qArr.forEach((q, l) => {
      const isSel = l === lVal;
      html += `<circle cx="${gx(l)}" cy="${gy(q)}" r="${isSel ? 6 : 4}" fill="${isSel ? '#fbbf24' : '#38bdf8'}"/>`;
      if (l > 0) {
        html += `<text x="${gx(l)}" y="${gy(q)-8}" fill="#94a3b8" font-size="9.5" text-anchor="middle">${q}</text>`;
      }
    });

    document.getElementById(`m4l-${slotNum}-svg`).innerHTML = html;
    sync();
  }

  function sync() {
    const decs = {};
    document.querySelectorAll(`.m4l-${slotNum}-dec`).forEach(sel => {
      decs[sel.getAttribute('data-l')] = sel.value;
    });
    window.ExamEngine.updateWordBadge(taEssay, wb);
    window.ExamEngine.saveDraft(draftKey, {
      optL: Number(slL.value), decisions: decs,
      numInput: inpNum.value, essay: taEssay.value, pasteCount
    });
  }

  document.querySelectorAll(`.m4l-${slotNum}-dec`).forEach(sel => sel.addEventListener('change', render));
  [slL, inpNum, taEssay].forEach(el => el.addEventListener('input', render));
  render();
}

function gradeMpl(slotNum, studentId) {
  const v = getMplVariant(studentId);
  const d = window.ExamEngine.getDraft(`task${slotNum}`) || {};
  const decs = d.decisions || {};

  let tableHits = 0;
  for (let l = 1; l <= 6; l++) {
    const expected = l <= v.optL ? 'HIRE' : 'SKIP';
    if (decs[l] === expected) tableHits++;
  }
  const simScore = Math.round(((tableHits / 6) * 6 + (Number(d.optL) === v.optL ? 4 : 0)) * 10) / 10;

  const userProf = parseFloat(d.numInput);
  let calcScore = 0;
  if (!isNaN(userProf) && Math.abs(userProf - v.trueProfit) <= Math.max(2, v.trueProfit * 0.03)) calcScore = 5;
  else if (!isNaN(userProf) && Math.abs(userProf - v.trueProfit) <= v.trueProfit * 0.12) calcScore = 2.5;

  const essayEval = window.ExamEngine.evaluateEssay(
    d.essay || '',
    [v.optL, v.trueProfit],
    [['предельн', 'продукт', 'mpl', 'vmpl', 'marginal'], ['зарплат', 'выручк', 'wage', 'revenue'], ['работник', 'найм', 'worker', 'hire']],
    d.pasteCount || 0
  );

  return {
    taskName: 'MPL',
    score: Math.round((simScore + calcScore + essayEval.score) * 10) / 10,
    maxScore: 25,
    breakdown: `Table&L*:${simScore}/10 (ref L*=${v.optL}) | Profit:${calcScore}/5 (ref ${v.trueProfit}) | Essay:${essayEval.score}/10`,
    words: essayEval.words,
    aiRisk: essayEval.aiRisk,
    essay: d.essay || ''
  };
}

// ============================================================================
// ЕДИНЫЙ ДИСПЕТЧЕР МИКРО-ЗАДАНИЙ (НАЗНАЧАЕТ 2 РАЗНЫЕ ЗАДАЧИ ИЗ 4)
// ============================================================================
function mountMicroSlot(slotNum, containerEl, studentId, lang) {
  const pair = getStudentMicroPair(studentId);
  const taskType = pair[slotNum - 1];
  if (taskType === 'monopoly') mountMonopoly(containerEl, slotNum, studentId, lang);
  else if (taskType === 'cournot') mountCournot(containerEl, slotNum, studentId, lang);
  else if (taskType === 'regulation') mountRegulation(containerEl, slotNum, studentId, lang);
  else mountMpl(containerEl, slotNum, studentId, lang);
}

function gradeMicroSlot(slotNum, studentId) {
  const pair = getStudentMicroPair(studentId);
  const taskType = pair[slotNum - 1];
  if (taskType === 'monopoly') return gradeMonopoly(slotNum, studentId);
  if (taskType === 'cournot') return gradeCournot(slotNum, studentId);
  if (taskType === 'regulation') return gradeRegulation(slotNum, studentId);
  return gradeMpl(slotNum, studentId);
}

window.MicroTasks = {
  mountMicroSlot,
  gradeMicroSlot
};
