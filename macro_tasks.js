/**
 * Клиентский модуль макроэкономических заданий (RU / EN)
 * Единый режим для всей группы и проверки:
 * - Задание 3: модель AD–SRAS–LRAS (разнообразные шоки и сдвиги по вариантам)
 * - Задание 4: денежные агрегаты + диаграмма потоков (Санки)
 */

const ADAS_SCENARIOS = [
  {
    type: "demand_g", mpc: 0.75, dG: 35, dC: 10, dI: -25, dNX: 15, dSRAS: 0, dLRAS: 0,
    ru: "Госзакупки растут на 35 млрд ₸ при MPC = 0.75, автономное потребление увеличивается на 10 млрд ₸, инвестиции снижаются на 25 млрд ₸, а чистый экспорт растёт на 15 млрд ₸. Краткосрочные издержки и потенциал Yₙ не меняются.",
    en: "Government purchases rise by 35 bln ₸ with MPC = 0.75, autonomous consumption increases by 10 bln ₸, investment falls by 25 bln ₸, and net exports rise by 15 bln ₸. Short-run costs and potential Yₙ stay unchanged."
  },
  {
    type: "demand_g", mpc: 0.80, dG: -45, dC: 25, dI: 15, dNX: -20, dSRAS: 0, dLRAS: 0,
    ru: "Бюджетные расходы сокращаются на 45 млрд ₸ (MPC = 0.80), автономное потребление растёт на 25 млрд ₸, инвестиции увеличиваются на 15 млрд ₸, а чистый экспорт падает на 20 млрд ₸. Шоков предложения нет.",
    en: "Government spending is cut by 45 bln ₸ (MPC = 0.80), autonomous consumption rises by 25 bln ₸, investment increases by 15 bln ₸, and net exports fall by 20 bln ₸. There are no supply shocks."
  },
  {
    type: "demand_g", mpc: 0.50, dG: 55, dC: -30, dI: -20, dNX: 25, dSRAS: 0, dLRAS: 0,
    ru: "Госзакупки увеличиваются на 55 млрд ₸ при MPC = 0.50, автономное потребление падает на 30 млрд ₸, инвестиции сокращаются на 20 млрд ₸, а чистый экспорт растёт на 25 млрд ₸. Издержки и потенциал неизменны.",
    en: "Government purchases rise by 55 bln ₸ with MPC = 0.50, autonomous consumption drops by 30 bln ₸, investment falls by 20 bln ₸, and net exports rise by 25 bln ₸. Costs and potential output stay constant."
  },
  {
    type: "supply_sr", mpc: 0.75, dG: 15, dC: 0, dI: 0, dNX: -15, dSRAS: 14, dLRAS: 0,
    ru: "Рост цен на энергию и логистику повышает краткосрочные издержки на 14 ценовых пунктов (ΔSRAS = +14); сдвиг госзакупок +15 млрд ₸ и чистого экспорта −15 млрд ₸ взаимно гасят друг друга в ΔAD. Потенциал Yₙ не меняется.",
    en: "Higher energy and logistics costs push short-run costs up by 14 price points (ΔSRAS = +14); government purchases +15 bln ₸ and net exports −15 bln ₸ offset each other in ΔAD. Potential Yₙ is unchanged."
  },
  {
    type: "supply_sr", mpc: 0.75, dG: -25, dC: 0, dI: 0, dNX: 25, dSRAS: -12, dLRAS: 0,
    ru: "Временное удешевление сырья и комплектующих снижает краткосрочные издержки на 12 ценовых пунктов (ΔSRAS = −12); сдвиги госзакупок −25 млрд ₸ и чистого экспорта +25 млрд ₸ компенсируют друг друга в ΔAD.",
    en: "Cheaper raw materials and components lower short-run costs by 12 price points (ΔSRAS = −12); government purchases −25 bln ₸ and net exports +25 bln ₸ offset each other in ΔAD."
  },
  {
    type: "supply_lr", mpc: 0.75, dG: 0, dC: 20, dI: -20, dNX: 0, dSRAS: 0, dLRAS: 220,
    ru: "Внедрение автоматизации и новых технологий повышает долгосрочный потенциал Yₙ на 220 млрд ₸ (ΔLRAS = +220); автономное потребление +20 млрд ₸ и инвестиции −20 млрд ₸ взаимно компенсируются в ΔAD.",
    en: "Automation and new technologies raise long-run potential Yₙ by 220 bln ₸ (ΔLRAS = +220); autonomous consumption +20 bln ₸ and investment −20 bln ₸ offset each other in ΔAD."
  },
  {
    type: "supply_lr", mpc: 0.75, dG: 0, dC: -30, dI: 30, dNX: 0, dSRAS: 0, dLRAS: -180,
    ru: "Отток капитала и снижение инвестиционной активности сокращают долгосрочный потенциал Yₙ на 180 млрд ₸ (ΔLRAS = −180); автономное потребление −30 млрд ₸ и инвестиции +30 млрд ₸ компенсируют друг друга в ΔAD.",
    en: "Capital outflow and weaker investment reduce long-run potential Yₙ by 180 bln ₸ (ΔLRAS = −180); autonomous consumption −30 bln ₸ and investment +30 bln ₸ offset each other in ΔAD."
  },
  {
    type: "combo_ad_sras", mpc: 0.75, dG: 50, dC: -15, dI: 10, dNX: -25, dSRAS: 8, dLRAS: 0,
    ru: "Госзакупки растут на 50 млрд ₸ (MPC = 0.75), потребление меняется на −15 млрд ₸, инвестиции — на +10 млрд ₸, чистый экспорт — на −25 млрд ₸, а рост зарплат поднимает краткосрочные издержки на 8 п. Потенциал Yₙ неизменен.",
    en: "Government purchases rise by 50 bln ₸ (MPC = 0.75), consumption shifts by −15 bln ₸, investment by +10 bln ₸, net exports by −25 bln ₸, and wage growth raises short-run costs by 8 pts. Potential Yₙ is unchanged."
  },
  {
    type: "combo_ad_lras", mpc: 0.50, dG: 65, dC: 30, dI: -15, dNX: 10, dSRAS: 0, dLRAS: 180,
    ru: "Запуск нового технопарка повышает долгосрочный потенциал Yₙ на 180 млрд ₸ (ΔLRAS = +180), а госзакупки +65 млрд ₸ (MPC = 0.50), потребление +30 млрд ₸, инвестиции −15 млрд ₸ и чистый экспорт +10 млрд ₸ сдвигают AD.",
    en: "Launching a new tech park raises long-run potential Yₙ by 180 bln ₸ (ΔLRAS = +180), while government purchases +65 bln ₸ (MPC = 0.50), consumption +30 bln ₸, investment −15 bln ₸, and net exports +10 bln ₸ shift AD."
  }
];

function getAdAsVariant(studentId) {
  const sid = Math.max(0, Number(studentId) || 0);
  const idx = sid === 0 ? 0 : (sid - 1);
  const base = ADAS_SCENARIOS[idx % ADAS_SCENARIOS.length];
  const roundIdx = Math.floor(idx / ADAS_SCENARIOS.length) % 3;
  const shiftMap = [-25, 0, 35];
  const mod = shiftMap[roundIdx];

  let dI = base.dI;
  let dSRAS = base.dSRAS;
  let dLRAS = base.dLRAS;

  if (base.type === "demand_g" || base.type === "combo_ad_sras") dI += mod;
  else if (base.type === "supply_lr" || base.type === "combo_ad_lras") dLRAS += mod * 2;
  else if (base.type === "supply_sr") dSRAS += (mod > 0 ? 6 : mod < 0 ? -6 : 0);

  const extraRu = mod !== 0
    ? (base.type === "supply_sr"
      ? ` Дополнительный сдвиг краткосрочных издержек варианта: ${mod > 0 ? '+6' : '−6'} п.`
      : base.type === "supply_lr" || base.type === "combo_ad_lras"
        ? ` Дополнительный сдвиг потенциала Yₙ варианта: ${mod * 2 > 0 ? '+' : '−'}${Math.abs(mod * 2)} млрд ₸.`
        : ` Дополнительное изменение автономных инвестиций ΔI варианта: ${mod > 0 ? '+' : '−'}${Math.abs(mod)} млрд ₸.`)
    : "";

  const extraEn = mod !== 0
    ? (base.type === "supply_sr"
      ? ` Additional variant short-run cost shift: ${mod > 0 ? '+6' : '−6'} pts.`
      : base.type === "supply_lr" || base.type === "combo_ad_lras"
        ? ` Additional variant potential Yₙ shift: ${mod * 2 > 0 ? '+' : '−'}${Math.abs(mod * 2)} bln ₸.`
        : ` Additional variant autonomous investment ΔI shift: ${mod > 0 ? '+' : '−'}${Math.abs(mod)} bln ₸.`)
    : "";

  return {
    id: sid + 1,
    dI,
    dSRAS,
    dLRAS,
    textRu: base.ru + extraRu,
    textEn: base.en + extraEn
  };
}

function mountAdAsTask(containerEl, studentId, lang = 'ru') {
  const v = getAdAsVariant(studentId);
  const isEn = lang === 'en';
  const saved = (window.ExamEngine && window.ExamEngine.getDraft('task3')) || {};

  const initDad = saved.dAD ?? 0;
  const initDsras = saved.dSRAS ?? 0;
  const initDlras = saved.dLRAS ?? 0;
  const initYInput = saved.numInput ?? '';
  const initEssay = saved.essay ?? '';

  containerEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section class="lg:col-span-5 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <h1 class="text-sm font-extrabold text-amber-400 uppercase tracking-wide">
              ${isEn ? 'Task 3 (25 pts): Keynesian AD–SRAS–LRAS' : 'Задание 3 (25 баллов): Модель AD–SRAS–LRAS'}
            </h1>
            <span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">
              ${isEn ? 'Variant' : 'Вариант'} #${v.id}
            </span>
          </div>

          <div class="bg-[#0e1015] border-l-4 border-sky-400 rounded-r-lg p-3 mb-3 text-xs leading-relaxed">
            <div class="font-bold text-sky-300 mb-1">
              ${isEn ? 'Baseline: Yₙ = 2000 bln ₸, P₀ = 100' : 'Базовое равновесие: Yₙ = 2000 млрд ₸, P₀ = 100'}
            </div>
            <p class="text-slate-200 mb-2">${isEn ? v.textEn : v.textRu}</p>
            <div class="text-[11px] text-amber-300/90 font-mono bg-[#151922] p-2 rounded border border-slate-800">
              ${isEn
                ? 'Determine which curves shift, in which direction (+ or −), and by how much (multiplier 1/(1−MPC) applies to autonomous ΔG + ΔC).'
                : 'Определите, какие кривые сдвигаются, в какую сторону (+ или −) и на какую величину (мультипликатор 1/(1−MPC) применяется к ΔG + ΔC).'}
            </div>
          </div>

          <div class="space-y-2.5 text-xs">
            <div class="retro-box border-sky-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-sky-300">${isEn ? '1. Aggregate Demand Shift ΔAD (bln ₸):' : '1. Сдвиг совокупного спроса ΔAD (млрд ₸):'}</span>
                <span class="mono font-bold text-sky-400" id="m3-val-ad">${initDad}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3-sl-ad" class="retro-range" min="-600" max="600" step="5" value="${initDad}">
            </div>

            <div class="retro-box border-emerald-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-emerald-300">${isEn ? '2. Short-Run Cost/Supply Shift ΔSRAS (pts):' : '2. Сдвиг издержек / SRAS (ценовые п.):'}</span>
                <span class="mono font-bold text-emerald-400" id="m3-val-sras">${initDsras}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3-sl-sras" class="retro-range" min="-30" max="30" step="2" value="${initDsras}">
            </div>

            <div class="retro-box border-amber-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-amber-300">${isEn ? '3. Long-Run Potential Shift ΔLRAS (bln ₸):' : '3. Сдвиг потенциала Yₙ / LRAS (млрд ₸):'}</span>
                <span class="mono font-bold text-amber-400" id="m3-val-lras">${initDlras}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3-sl-lras" class="retro-range" min="-400" max="400" step="10" value="${initDlras}">
            </div>
          </div>
        </div>
      </section>

      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'AD – SRAS – LRAS Equilibrium Graph' : 'График равновесия AD – SRAS – LRAS'}
            </h2>
            <div class="flex gap-3 text-[10px] font-mono">
              <span class="text-sky-400">■ AD</span>
              <span class="text-emerald-400">■ SRAS</span>
              <span class="text-amber-400">■ LRAS</span>
            </div>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m3-svg" viewBox="0 0 540 250" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-3 gap-2.5 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Equilibrium Output Y*' : 'Равновесный выпуск Y*'}</div>
              <div class="mono text-sm font-bold text-sky-400" id="m3-kpi-y">—</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Price Level P*' : 'Уровень цен P*'}</div>
              <div class="mono text-sm font-bold text-emerald-300" id="m3-kpi-p">—</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Potential GDP Yₙ' : 'Потенциал ВВП Yₙ'}</div>
              <div class="mono text-sm font-bold text-amber-300" id="m3-kpi-yn">2000</div>
            </div>
          </div>
        </div>

        <div class="bg-[#0e1015] border border-slate-700/80 rounded-xl p-3 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-1 border-b border-slate-800 pb-1.5">
            <span class="font-bold text-emerald-400 uppercase tracking-wide">
              ${isEn ? 'Student Answer — Task 3 (25 pts):' : 'Ответ по Заданию 3 (25 баллов):'}
            </span>
            <span class="text-[11px] text-sky-300 font-semibold">
              ${isEn ? 'Step 1 (10 pts): Shift the correct curves on the sliders' : 'Шаг 1 (10 б.): Сдвиньте нужные кривые ползунками'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn ? 'Step 2 (5 pts): Calculate resulting equilibrium output Y* (bln ₸):' : 'Шаг 2 (5 б.): Рассчитайте итоговый равновесный выпуск Y* (млрд ₸):'}
              </label>
              <input type="number" step="0.1" id="m3-input-y" value="${initYInput}"
                     placeholder="${isEn ? 'e.g., 2025' : 'Например: 2025'}"
                     class="w-full bg-[#161a23] border border-slate-700 rounded-lg px-3 py-2 mono text-sm text-white focus:outline-none focus:border-sky-400">
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] text-slate-300 font-semibold">
                  ${isEn ? 'Step 3 (10 pts): Economic conclusion (30–50 words):' : 'Шаг 3 (10 б.): Экономический вывод (30–50 слов):'}
                </label>
                <span id="m3-word-badge" class="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">0</span>
              </div>
              <textarea id="m3-essay"
                        placeholder="${isEn ? 'Explain which curves shifted, why, and how output and prices reacted (30–50 words)...' : 'Объясните, какие кривые сдвинулись, почему и как изменились выпуск и уровень цен (30–50 слов)...'}"
                        class="w-full h-24 resize-none overflow-y-auto bg-[#161a23] border border-slate-700 rounded-lg p-2 text-xs leading-relaxed text-slate-200 focus:outline-none focus:border-sky-400">${initEssay}</textarea>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const slAd = document.getElementById('m3-sl-ad');
  const slSras = document.getElementById('m3-sl-sras');
  const slLras = document.getElementById('m3-sl-lras');
  const inpY = document.getElementById('m3-input-y');
  const taEssay = document.getElementById('m3-essay');
  const wordBadge = document.getElementById('m3-word-badge');

  let pasteCount = saved.pasteCount || 0;
  taEssay.addEventListener('paste', (e) => {
    pasteCount++;
    e.preventDefault();
    wordBadge.textContent = isEn ? '⚠ Paste disabled' : '⚠ Вставка отключена';
    wordBadge.style.color = '#fb7185';
    syncState();
  });

  function renderGraph() {
    const dAD = Number(slAd.value);
    const dSRAS = Number(slSras.value);
    const dLRAS = Number(slLras.value);

    document.getElementById('m3-val-ad').textContent = (dAD > 0 ? '+' : '') + dAD;
    document.getElementById('m3-val-sras').textContent = (dSRAS > 0 ? '+' : '') + dSRAS;
    document.getElementById('m3-val-lras').textContent = (dLRAS > 0 ? '+' : '') + dLRAS;

    const yn = 2000 + dLRAS;
    const eqY = 2000 + (dAD + dLRAS - 20 * dSRAS) / 2;
    const eqP = 100 + (dAD - (eqY - 2000)) / 20;

    document.getElementById('m3-kpi-y').textContent = Math.round(eqY * 10) / 10;
    document.getElementById('m3-kpi-p').textContent = Math.round(eqP * 10) / 10;
    document.getElementById('m3-kpi-yn').textContent = Math.round(yn * 10) / 10;

    const minY = 1200, maxY = 2800;
    const minP = 50, maxP = 150;
    const gx = val => 55 + ((Math.min(maxY, Math.max(minY, val)) - minY) / (maxY - minY)) * 455;
    const gy = val => 215 - ((Math.min(maxP, Math.max(minP, val)) - minP) / (maxP - minP)) * 190;

    let html = `
      <line x1="55" y1="215" x2="515" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <line x1="55" y1="20" x2="55" y2="215" stroke="#64748b" stroke-width="1.5"/>
      <text x="285" y="242" fill="#94a3b8" font-size="11" text-anchor="middle">${isEn ? 'Real Output Y (bln ₸)' : 'Реальный выпуск Y (млрд ₸)'}</text>
      <text x="16" y="120" fill="#94a3b8" font-size="11" transform="rotate(-90 16 120)" text-anchor="middle">${isEn ? 'Price Level P' : 'Уровень цен P'}</text>
    `;

    [60, 80, 100, 120, 140].forEach(pVal => {
      html += `<line x1="55" y1="${gy(pVal)}" x2="510" y2="${gy(pVal)}" stroke="#1e2430" stroke-width="1"/>
               <text x="48" y="${gy(pVal)+4}" fill="#64748b" font-size="9.5" text-anchor="end">${pVal}</text>`;
    });

    [1400, 1700, 2000, 2300, 2600].forEach(yVal => {
      html += `<line x1="${gx(yVal)}" y1="22" x2="${gx(yVal)}" y2="215" stroke="#1e2430" stroke-width="1"/>
               <text x="${gx(yVal)}" y="228" fill="#64748b" font-size="9" text-anchor="middle">${yVal}</text>`;
    });

    html += `<line x1="${gx(1300)}" y1="${gy(135)}" x2="${gx(2700)}" y2="${gy(65)}" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.35"/>`;
    html += `<line x1="${gx(1300)}" y1="${gy(65)}" x2="${gx(2700)}" y2="${gy(135)}" stroke="#34d399" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.35"/>`;

    html += `<line x1="${gx(yn)}" y1="22" x2="${gx(yn)}" y2="215" stroke="#fbbf24" stroke-width="3"/>
             <text x="${gx(yn)+4}" y="34" fill="#fbbf24" font-size="10.5" font-weight="bold">LRAS</text>`;

    const adP1 = 100 + dAD / 20 - (1300 - 2000) / 20;
    const adP2 = 100 + dAD / 20 - (2700 - 2000) / 20;
    html += `<line x1="${gx(1300)}" y1="${gy(adP1)}" x2="${gx(2700)}" y2="${gy(adP2)}" stroke="#38bdf8" stroke-width="2.5"/>
             <text x="${gx(2650)}" y="${gy(adP2)-6}" fill="#38bdf8" font-size="11" font-weight="bold">AD</text>`;

    const srP1 = 100 + dSRAS + (1300 - yn) / 20;
    const srP2 = 100 + dSRAS + (2700 - yn) / 20;
    html += `<line x1="${gx(1300)}" y1="${gy(srP1)}" x2="${gx(2700)}" y2="${gy(srP2)}" stroke="#34d399" stroke-width="2.5"/>
             <text x="${gx(2650)}" y="${gy(srP2)-6}" fill="#34d399" font-size="11" font-weight="bold">SRAS</text>`;

    html += `<line x1="${gx(eqY)}" y1="${gy(eqP)}" x2="${gx(eqY)}" y2="215" stroke="#f8fafc" stroke-dasharray="3,3" opacity="0.6"/>
             <line x1="55" y1="${gy(eqP)}" x2="${gx(eqY)}" y2="${gy(eqP)}" stroke="#f8fafc" stroke-dasharray="3,3" opacity="0.6"/>
             <circle cx="${gx(eqY)}" cy="${gy(eqP)}" r="5" fill="#f43f5e" stroke="#fff" stroke-width="1.5"/>`;

    document.getElementById('m3-svg').innerHTML = html;
    syncState();
  }

  function syncState() {
    if (!window.ExamEngine) return;
    window.ExamEngine.updateWordBadge(taEssay, wordBadge);
    window.ExamEngine.saveDraft('task3', {
      variantId: v.id,
      dAD: Number(slAd.value),
      dSRAS: Number(slSras.value),
      dLRAS: Number(slLras.value),
      numInput: inpY.value,
      essay: taEssay.value,
      pasteCount
    });
  }

  [slAd, slSras, slLras, inpY, taEssay].forEach(el => el.addEventListener('input', renderGraph));
  renderGraph();
}

// ============================================================================
// ЗАДАНИЕ 4: Денежные агрегаты + диаграмма Санки
// ============================================================================
const MONETARY_CASES = [
  {
    target: "M2",
    countryRu: "США (Федеральная резервная система, ФРС) — расчёт агрегата M2",
    countryEn: "United States (Federal Reserve, Fed) — M2 aggregate calculation",
    unit: "млрд $", unitEn: "bln $",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении вне банков", nameEn: "Currency outside banks", val: 240 },
      { id: "i2", nameRu: "Депозиты до востребования (чековые счета)", nameEn: "Demand / checking deposits", val: 720 },
      { id: "i3", nameRu: "Прочие ликвидные (сберегательные) депозиты", nameEn: "Other liquid (savings) deposits", val: 1040 },
      { id: "i4", nameRu: "Малые срочные депозиты (до 1 года)", nameEn: "Small time deposits (under 1 year)", val: 150 },
      { id: "i5", nameRu: "Розничные фонды денежного рынка (MMF)", nameEn: "Retail money market funds (MMF)", val: 310 }
    ]
  },
  {
    target: "M3",
    countryRu: "Казахстан (Национальный Банк РК) — расчёт агрегата M3",
    countryEn: "Kazakhstan (National Bank of Kazakhstan, NBK) — M3 aggregate calculation",
    unit: "млрд ₸", unitEn: "bln ₸",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении вне банков", nameEn: "Cash in circulation outside banks", val: 490 },
      { id: "i2", nameRu: "Переводимые депозиты в тенге (до востребования)", nameEn: "Transferable deposits in KZT", val: 710 },
      { id: "i3", nameRu: "Срочные депозиты в тенге (до 1 года)", nameEn: "Term deposits in KZT (up to 1 year)", val: 2800 },
      { id: "i4", nameRu: "Переводимые депозиты в иностранной валюте", nameEn: "Transferable foreign-currency deposits", val: 1050 },
      { id: "i5", nameRu: "Срочные и прочие депозиты в иностранной валюте", nameEn: "Other foreign-currency term deposits", val: 720 }
    ]
  },
  {
    target: "M3",
    countryRu: "Еврозона (Европейский центральный банк, ЕЦБ) — расчёт агрегата M3",
    countryEn: "Euro Area (European Central Bank, ECB) — M3 aggregate calculation",
    unit: "млрд €", unitEn: "bln €",
    items: [
      { id: "i1", nameRu: "Банкноты и монеты в обращении", nameEn: "Banknotes and coins in circulation", val: 160 },
      { id: "i2", nameRu: "Депозиты овернайт (текущие счета)", nameEn: "Overnight deposits", val: 970 },
      { id: "i3", nameRu: "Срочные депозиты сроком до 2 лет", nameEn: "Deposits with agreed maturity up to 2 years", val: 260 },
      { id: "i4", nameRu: "Депозиты с уведомлением о снятии до 3 месяцев", nameEn: "Deposits redeemable at notice up to 3 months", val: 250 },
      { id: "i5", nameRu: "Операции РЕПО и паи фондов денежного рынка", nameEn: "Repos and money market fund shares", val: 120 }
    ]
  },
  {
    target: "M2",
    countryRu: "Китай (Народный банк Китая, PBoC) — расчёт агрегата M2",
    countryEn: "China (People's Bank of China, PBoC) — M2 aggregate calculation",
    unit: "трлн ¥", unitEn: "trn ¥",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении (вне банков)", nameEn: "Currency in circulation outside banks", val: 15 },
      { id: "i2", nameRu: "Расчётные депозиты предприятий до востребования", nameEn: "Corporate demand deposits", val: 62 },
      { id: "i3", nameRu: "Личные депозиты до востребования (цифровые кошельки)", nameEn: "Personal demand deposits", val: 40 },
      { id: "i4", nameRu: "Срочные вклады домохозяйств и корпораций", nameEn: "Household and corporate time deposits", val: 210 },
      { id: "i5", nameRu: "Прочие квазиденежные депозиты (до 1 года)", nameEn: "Other quasi-money deposits (under 1 year)", val: 32 }
    ]
  },
  {
    target: "M3",
    countryRu: "Швейцария (Швейцарский национальный банк, SNB) — расчёт агрегата M3",
    countryEn: "Switzerland (Swiss National Bank, SNB) — M3 aggregate calculation",
    unit: "млрд CHF", unitEn: "bln CHF",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении", nameEn: "Currency in circulation", val: 110 },
      { id: "i2", nameRu: "Депозиты до востребования резидентов", nameEn: "Sight deposits of residents", val: 960 },
      { id: "i3", nameRu: "Срочные депозиты (до 1 года)", nameEn: "Time deposits (up to 1 year)", val: 540 },
      { id: "i4", nameRu: "Сберегательные депозиты в CHF", nameEn: "Savings deposits in CHF", val: 20 },
      { id: "i5", nameRu: "Внутрибанковские междилерские депозиты", nameEn: "Interbank dealer deposits", val: 700 }
    ]
  }
];

function getMonetaryVariant(studentId) {
  const sid = Math.max(0, Number(studentId) || 0);
  const idx = sid === 0 ? 0 : (sid - 1);
  const base = MONETARY_CASES[idx % MONETARY_CASES.length];
  const mults = [1, 1.25, 1.75, 2.2];
  const mult = mults[Math.floor(idx / MONETARY_CASES.length) % mults.length];

  return {
    id: sid + 1,
    ...base,
    items: base.items.map(it => ({ ...it, val: Math.round(it.val * mult) }))
  };
}

function mountMonetaryTask(containerEl, studentId, lang = 'ru') {
  const v = getMonetaryVariant(studentId);
  const isEn = lang === 'en';
  const saved = (window.ExamEngine && window.ExamEngine.getDraft('task4')) || {};

  const choices = saved.choices || {};
  const initNum = saved.numInput ?? '';
  const initEssay = saved.essay ?? '';

  containerEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <section class="lg:col-span-5 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <h1 class="text-sm font-extrabold text-amber-400 uppercase tracking-wide">
              ${isEn ? 'Task 4 (25 pts): Monetary Aggregates' : 'Задание 4 (25 баллов): Денежные агрегаты'}
            </h1>
            <span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">
              ${isEn ? 'Variant' : 'Вариант'} #${v.id}
            </span>
          </div>

          <div class="bg-[#0e1015] border-l-4 border-emerald-400 rounded-r-lg p-3 mb-3 text-xs leading-relaxed">
            <div class="font-bold text-emerald-300 mb-1">${isEn ? v.countryEn : v.countryRu}</div>
            <p class="text-slate-300">
              ${isEn
                ? `Choose the category for each instrument on the left and enter the resulting ${v.target} aggregate.`
                : `Выберите категорию для каждого инструмента слева и введите итоговое значение агрегата ${v.target}.`}
            </p>
          </div>

          <div class="space-y-2 text-xs" id="m4-items-list">
            ${v.items.map(it => {
              const cur = choices[it.id] || 'NONE';
              return `
                <div class="retro-box flex items-center justify-between gap-2">
                  <div class="flex-1">
                    <div class="font-semibold text-slate-200">${isEn ? it.nameEn : it.nameRu}</div>
                    <div class="mono text-[11px] text-sky-400 font-bold">${it.val} ${isEn ? v.unitEn : v.unit}</div>
                  </div>
                  <select data-item="${it.id}" class="m4-sel bg-[#161a23] border border-slate-600 rounded-lg px-2 py-1.5 font-mono text-xs text-amber-300 focus:outline-none focus:border-sky-400">
                    <option value="NONE" ${cur==='NONE'?'selected':''}>${isEn ? '— Select —' : '— Выбрать —'}</option>
                    <option value="M0" ${cur==='M0'?'selected':''}>M0</option>
                    <option value="M1" ${cur==='M1'?'selected':''}>M1</option>
                    <option value="M2" ${cur==='M2'?'selected':''}>M2</option>
                    <option value="M3" ${cur==='M3'?'selected':''}>M3</option>
                    <option value="EXCL" ${cur==='EXCL'?'selected':''}>${isEn ? 'Excluded' : 'Вне агрегатов'}</option>
                  </select>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'Sankey Flow Diagram' : 'Диаграмма потоков (Санки)'}
            </h2>
            <span class="text-[10px] font-mono text-slate-400">${isEn ? 'Interactive build' : 'Строится по выбору'}</span>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m4-svg" viewBox="0 0 560 245" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-4 gap-2 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-amber-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">#1</div>
              <div class="mono text-xs font-bold text-amber-400" id="m4-tot-m0">0</div>
            </div>
            <div class="bg-[#0e1015] border border-sky-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">#2</div>
              <div class="mono text-xs font-bold text-sky-400" id="m4-tot-m1">0</div>
            </div>
            <div class="bg-[#0e1015] border border-emerald-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">#3</div>
              <div class="mono text-xs font-bold text-emerald-400" id="m4-tot-m2">0</div>
            </div>
            <div class="bg-[#0e1015] border border-purple-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">#4</div>
              <div class="mono text-xs font-bold text-purple-400" id="m4-tot-m3">0</div>
            </div>
          </div>
        </div>

        <div class="bg-[#0e1015] border border-slate-700/80 rounded-xl p-3 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-1 border-b border-slate-800 pb-1.5">
            <span class="font-bold text-emerald-400 uppercase tracking-wide">
              ${isEn ? 'Student Answer — Task 4 (25 pts):' : 'Ответ по Заданию 4 (25 баллов):'}
            </span>
            <span class="text-[11px] text-sky-300 font-semibold">
              ${isEn ? 'Step 1 (10 pts): Assign all 5 instruments on the left' : 'Шаг 1 (10 б.): Распределите все 5 инструментов слева'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn ? `Step 2 (5 pts): Enter resulting ${v.target} value (${v.unitEn}):` : `Шаг 2 (5 б.): Введите итоговое значение ${v.target} (${v.unit}):`}
              </label>
              <input type="number" step="1" id="m4-input-agg" value="${initNum}"
                     placeholder="${isEn ? 'Enter numeric value' : 'Введите числовое значение'}"
                     class="w-full bg-[#161a23] border border-slate-700 rounded-lg px-3 py-2 mono text-sm text-white focus:outline-none focus:border-sky-400">
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] text-slate-300 font-semibold">
                  ${isEn ? 'Step 3 (10 pts): Economic conclusion (30–50 words):' : 'Шаг 3 (10 б.): Экономический вывод (30–50 слов):'}
                </label>
                <span id="m4-word-badge" class="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">0</span>
              </div>
              <textarea id="m4-essay"
                        placeholder="${isEn ? 'In your own words: how did you group the items, what went into your total, and what stayed outside? (30–50 words)' : 'Своими словами: по какому принципу вы распределили статьи, что вошло в расчёт и что осталось за его рамками? (30–50 слов)'}"
                        class="w-full h-24 resize-none overflow-y-auto bg-[#161a23] border border-slate-700 rounded-lg p-2 text-xs leading-relaxed text-slate-200 focus:outline-none focus:border-sky-400">${initEssay}</textarea>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const inpAgg = document.getElementById('m4-input-agg');
  const taEssay = document.getElementById('m4-essay');
  const wordBadge = document.getElementById('m4-word-badge');

  let pasteCount = saved.pasteCount || 0;
  taEssay.addEventListener('paste', (e) => {
    pasteCount++;
    e.preventDefault();
    wordBadge.textContent = isEn ? '⚠ Paste disabled' : '⚠ Вставка отключена';
    wordBadge.style.color = '#fb7185';
    syncState();
  });

  function drawSankeyAndTotals() {
    const curChoices = {};
    document.querySelectorAll('.m4-sel').forEach(sel => {
      curChoices[sel.getAttribute('data-item')] = sel.value;
    });

    let addM0 = 0, addM1 = 0, addM2 = 0, addM3 = 0;
    v.items.forEach(it => {
      const tier = curChoices[it.id];
      if (tier === 'M0') addM0 += it.val;
      else if (tier === 'M1') addM1 += it.val;
      else if (tier === 'M2') addM2 += it.val;
      else if (tier === 'M3') addM3 += it.val;
    });

    const totM0 = addM0;
    const totM1 = totM0 + addM1;
    const totM2 = totM1 + addM2;
    const totM3 = totM2 + addM3;

    document.getElementById('m4-tot-m0').textContent = totM0;
    document.getElementById('m4-tot-m1').textContent = totM1;
    document.getElementById('m4-tot-m2').textContent = totM2;
    document.getElementById('m4-tot-m3').textContent = totM3;

    const svg = document.getElementById('m4-svg');
    const maxV = Math.max(100, totM3);
    const sw = val => Math.max(3, Math.min(34, (val / maxV) * 32));

    const nodes = {
      M0: { x: 185, y: 55, val: totM0, col: '#fbbf24' },
      M1: { x: 300, y: 105, val: totM1, col: '#38bdf8' },
      M2: { x: 415, y: 155, val: totM2, col: '#34d399' },
      M3: { x: 515, y: 195, val: totM3, col: '#c084fc' }
    };

    let html = '';

    v.items.forEach((it, idx) => {
      const ly = 32 + idx * 45;
      const tier = curChoices[it.id];
      html += `<rect x="14" y="${ly - 13}" width="68" height="26" rx="5" fill="#1e293b" stroke="#475569"/>
               <text x="48" y="${ly + 4}" fill="#e2e8f0" font-size="10" font-weight="bold" text-anchor="middle">#${idx + 1}: ${it.val}</text>`;

      if (nodes[tier]) {
        const dst = nodes[tier];
        html += `<path d="M 82 ${ly} C ${(82 + dst.x) / 2} ${ly}, ${(82 + dst.x) / 2} ${dst.y}, ${dst.x - 16} ${dst.y}"
                       fill="none" stroke="${dst.col}" stroke-width="${sw(it.val)}" stroke-opacity="0.45"/>`;
      }
    });

    const chain = [['M0', 'M1'], ['M1', 'M2'], ['M2', 'M3']];
    chain.forEach(([a, b]) => {
      const n1 = nodes[a], n2 = nodes[b];
      if (n1.val > 0) {
        html += `<path d="M ${n1.x + 16} ${n1.y} C ${(n1.x + n2.x) / 2} ${n1.y}, ${(n1.x + n2.x) / 2} ${n2.y}, ${n2.x - 16} ${n2.y}"
                       fill="none" stroke="${n1.col}" stroke-width="${sw(n1.val)}" stroke-opacity="0.55"/>`;
      }
    });

    Object.entries(nodes).forEach(([k, n]) => {
      html += `<rect x="${n.x - 16}" y="${n.y - 22}" width="32" height="44" rx="6" fill="${n.col}" stroke="#f8fafc" stroke-width="1.5"/>
               <text x="${n.x}" y="${n.y + 34}" fill="#cbd5e1" font-size="10" font-weight="bold" text-anchor="middle">${n.val}</text>`;
    });

    svg.innerHTML = html;
    syncState();
  }

  function syncState() {
    if (!window.ExamEngine) return;
    const curChoices = {};
    document.querySelectorAll('.m4-sel').forEach(sel => {
      curChoices[sel.getAttribute('data-item')] = sel.value;
    });
    window.ExamEngine.updateWordBadge(taEssay, wordBadge);
    window.ExamEngine.saveDraft('task4', {
      variantId: v.id,
      choices: curChoices,
      numInput: inpAgg.value,
      essay: taEssay.value,
      pasteCount
    });
  }

  document.querySelectorAll('.m4-sel').forEach(sel => sel.addEventListener('change', drawSankeyAndTotals));
  [inpAgg, taEssay].forEach(el => el.addEventListener('input', drawSankeyAndTotals));
  drawSankeyAndTotals();
}

window.MacroTasks = { mountAdAsTask, mountMonetaryTask };
