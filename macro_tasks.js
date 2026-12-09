/**
 * Модуль макроэкономических заданий (RU / EN)
 * Включает:
 * - Задание 3: Модель AD–SRAS–LRAS (3 кривые, мультипликатор только для G)
 * - Задание 4: Денежные агрегаты по убыванию ликвидности + диаграмма Санки
 */

const ADAS_SCENARIOS = [
  {
    type: 'demand_g',
    mpc: 0.75, dG: 40, dC: 0, dI: 40, dNX: -40, dSRAS: 0, dLRAS: 0,
    ru: "Правительство увеличивает госзакупки на 40 млрд ₸ при предельной склонности к потреблению MPC = 0.75. Одновременно автономные инвестиции растут на 40 млрд ₸, а чистый экспорт снижается на 40 млрд ₸. Краткосрочные издержки и потенциал экономики неизменны.",
    en: "The government increases purchases by 40 bln ₸ with marginal propensity to consume MPC = 0.75. Simultaneously, autonomous investment rises by 40 bln ₸ while net exports fall by 40 bln ₸. Short-run costs and potential output remain unchanged."
  },
  {
    type: 'demand_g',
    mpc: 0.80, dG: 40, dC: -60, dI: 20, dNX: 0, dSRAS: 0, dLRAS: 0,
    ru: "Госзакупки расширяются на 40 млрд ₸ (MPC = 0.80). На фоне роста процентных ставок потребительские расходы сокращаются на 60 млрд ₸, а автономные инвестиции увеличиваются на 20 млрд ₸. Издержки фирм и долгосрочный потенциал не меняются.",
    en: "Government purchases expand by 40 bln ₸ (MPC = 0.80). Amid tighter credit, autonomous consumption drops by 60 bln ₸ while autonomous investment rises by 20 bln ₸. Firm input costs and potential GDP stay constant."
  },
  {
    type: 'demand_g',
    mpc: 0.50, dG: -60, dC: -40, dI: 0, dNX: 40, dSRAS: 0, dLRAS: 0,
    ru: "Бюджетная консолидация сокращает госзакупки на 60 млрд ₸ при MPC = 0.50. Автономное потребление падает на 40 млрд ₸, но ослабление курса увеличивает чистый экспорт на 40 млрд ₸. Шоков предложения нет.",
    en: "Fiscal consolidation cuts government purchases by 60 bln ₸ with MPC = 0.50. Autonomous consumption drops by 40 bln ₸, while currency depreciation boosts net exports by 40 bln ₸. No supply shocks occur."
  },
  {
    type: 'supply_sr',
    mpc: 0.75, dG: 0, dC: 0, dI: 0, dNX: 0, dSRAS: 12, dLRAS: 0,
    ru: "Резкое удорожание электроэнергии и логистики повышает краткосрочные издержки компаний на 12 ценовых пунктов. Потенциал экономики и совокупный спрос не меняются.",
    en: "A sharp spike in electricity and logistics tariffs raises short-run firm costs by 12 price index points. Long-run potential output and aggregate demand remain unchanged."
  },
  {
    type: 'supply_sr',
    mpc: 0.75, dG: 0, dC: 0, dI: 0, dNX: 0, dSRAS: -10, dLRAS: 0,
    ru: "Временное снижение мировых цен на импортное сырьё снижает краткосрочные производственные издержки на 10 ценовых пунктов без изменения технологического потенциала страны.",
    en: "A temporary drop in global imported raw material prices reduces short-run production costs by 10 price index points without altering long-run potential capacity."
  },
  {
    type: 'supply_lr',
    mpc: 0.75, dG: 0, dC: 0, dI: 0, dNX: 0, dSRAS: 0, dLRAS: 200,
    ru: "Массовое внедрение промышленного ИИ и приток квалифицированных инженеров увеличивают долгосрочный производственный потенциал экономики (Yₙ) на 200 млрд ₸ при стабильном спросе и неизменных краткосрочных ценах издержек.",
    en: "Widespread industrial AI adoption and skilled engineering inflows expand long-run potential output (Yₙ) by 200 bln ₸ while aggregate demand and short-run cost schedules stay unchanged."
  },
  {
    type: 'supply_lr',
    mpc: 0.75, dG: 0, dC: 0, dI: 0, dNX: 0, dSRAS: 0, dLRAS: -160,
    ru: "Истощение сырьевой базы и отток капитала сокращают долгосрочный потенциальный ВВП страны на 160 млрд ₸. Совокупный спрос и краткосрочная кривая предложения не сдвигаются.",
    en: "Resource depletion and capital outflow reduce the economy's long-run potential GDP by 160 bln ₸. Aggregate demand and short-run supply schedules do not shift."
  },
  {
    type: 'combo_ad_sras',
    mpc: 0.75, dG: 40, dC: 0, dI: 0, dNX: -40, dSRAS: 8, dLRAS: 0,
    ru: "Государство увеличивает закупки на 40 млрд ₸ (MPC = 0.75), но чистый экспорт падает на 40 млрд ₸. Одновременно рост зарплат сдвигает краткосрочные издержки вверх на 8 ценовых пунктов. Потенциал Yₙ не изменился.",
    en: "The state raises purchases by 40 bln ₸ (MPC = 0.75), while net exports fall by 40 bln ₸. Simultaneously, wage pressure pushes short-run costs up by 8 price index points. Potential output Yₙ is unchanged."
  },
  {
    type: 'combo_ad_lras',
    mpc: 0.50, dG: 60, dC: 40, dI: 0, dNX: 0, dSRAS: 0, dLRAS: 160,
    ru: "Запуск национального технопарка увеличивает долгосрочный потенциал экономики (Yₙ) на 160 млрд ₸. Одновременно госзакупки растут на 60 млрд ₸ (MPC = 0.50), а автономное потребление — на 40 млрд ₸.",
    en: "A national tech-park launch expands long-run potential output (Yₙ) by 160 bln ₸. At the same time, government purchases grow by 60 bln ₸ (MPC = 0.50) and autonomous consumption rises by 40 bln ₸."
  }
];

function getAdAsVariant(studentId) {
  const idx = Math.max(0, (Number(studentId) || 1) - 1);
  const base = ADAS_SCENARIOS[idx % ADAS_SCENARIOS.length];
  const scaleShift = ((Math.floor(idx / ADAS_SCENARIOS.length) % 3) - 1) * 40; // -40, 0, +40

  let dC = base.dC;
  let dLRAS = base.dLRAS;
  let dSRAS = base.dSRAS;

  if (base.type === 'demand_g' || base.type === 'combo_ad_sras') {
    dC += scaleShift;
  } else if (base.type === 'supply_lr' || base.type === 'combo_ad_lras') {
    dLRAS += scaleShift;
  } else if (base.type === 'supply_sr') {
    dSRAS += (scaleShift / 20); // -2, 0, +2
  }

  const k = 1 / (1 - base.mpc);
  const trueDad = Math.round(k * base.dG + dC + base.dI + base.dNX);
  const trueDsras = Math.round(dSRAS);
  const trueDlras = Math.round(dLRAS);

  const trueY = 2000 + (trueDad + trueDlras - 20 * trueDsras) / 2;
  const trueP = 100 + (trueDad - (trueY - 2000)) / 20;

  // Формируем текст с учётом индивидуальной поправки scaleShift
  const extraRu = scaleShift !== 0 && (base.type === 'demand_g' || base.type === 'combo_ad_sras')
    ? ` Дополнительно автономное потребление изменилось на ${scaleShift > 0 ? '+' : ''}${scaleShift} млрд ₸.`
    : scaleShift !== 0 && (base.type === 'supply_lr' || base.type === 'combo_ad_lras')
    ? ` Поправка к изменению потенциала Yₙ: ${scaleShift > 0 ? '+' : ''}${scaleShift} млрд ₸.`
    : scaleShift !== 0 && base.type === 'supply_sr'
    ? ` Дополнительная корректировка издержек: ${scaleShift > 0 ? '+' : ''}${scaleShift / 20} п.`
    : '';

  const extraEn = scaleShift !== 0 && (base.type === 'demand_g' || base.type === 'combo_ad_sras')
    ? ` Additionally, autonomous consumption shifted by ${scaleShift > 0 ? '+' : ''}${scaleShift} bln ₸.`
    : scaleShift !== 0 && (base.type === 'supply_lr' || base.type === 'combo_ad_lras')
    ? ` Additional potential Yₙ adjustment: ${scaleShift > 0 ? '+' : ''}${scaleShift} bln ₸.`
    : scaleShift !== 0 && base.type === 'supply_sr'
    ? ` Additional cost adjustment: ${scaleShift > 0 ? '+' : ''}${scaleShift / 20} pts.`
    : '';

  return {
    id: idx + 1,
    textRu: base.ru + extraRu,
    textEn: base.en + extraEn,
    trueDad,
    trueDsras,
    trueDlras,
    trueY,
    trueP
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
                ? 'Determine which curve(s) shift and by how much (apply multiplier only to G), then set the exact values on the sliders.'
                : 'Определите, какая кривая (или кривые) сдвигается и на какую величину (мультипликатор — только для G), и выставите точные значения.'}
            </div>
          </div>

          <div class="space-y-2.5 text-xs">
            <div class="retro-box border-sky-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-sky-300">${isEn ? '1. Aggregate Demand Shift ΔAD (bln ₸):' : '1. Сдвиг совокупного спроса ΔAD (млрд ₸):'}</span>
                <span class="mono font-bold text-sky-400" id="m3-val-ad">${initDad}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3-sl-ad" class="retro-range" min="-600" max="600" step="20" value="${initDad}">
            </div>

            <div class="retro-box border-emerald-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-emerald-300">${isEn ? '2. Short-Run Supply Shift ΔSRAS (price pts):' : '2. Сдвиг краткосрочной SRAS (ценовые п.):'}</span>
                <span class="mono font-bold text-emerald-400" id="m3-val-sras">${initDsras}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3-sl-sras" class="retro-range" min="-30" max="30" step="2" value="${initDsras}">
            </div>

            <div class="retro-box border-amber-500/30">
              <div class="flex justify-between mb-1">
                <span class="font-semibold text-amber-300">${isEn ? '3. Long-Run Potential Shift ΔLRAS (bln ₸):' : '3. Сдвиг долгосрочной LRAS (потенциал Yₙ, млрд ₸):'}</span>
                <span class="mono font-bold text-amber-400" id="m3-val-lras">${initDlras}</span>
              </div>
              <div class="retro-ticks"></div>
              <input type="range" id="m3-sl-lras" class="retro-range" min="-400" max="400" step="20" value="${initDlras}">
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
              <div class="mono text-sm font-bold text-sky-400" id="m3-kpi-y">2000</div>
            </div>
            <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
              <div class="text-[10px] text-slate-400 uppercase">${isEn ? 'Price Level P*' : 'Уровень цен P*'}</div>
              <div class="mono text-sm font-bold text-emerald-300" id="m3-kpi-p">100</div>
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
              ${isEn ? 'Step 1 (10 pts): Shift the correct curve(s) on the sliders' : 'Шаг 1 (10 б.): Сдвиньте нужную кривую (кривые) ползунками'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div>
              <label class="block text-[11px] text-slate-300 mb-1 font-semibold">
                ${isEn
                  ? 'Step 2 (5 pts): Enter resulting equilibrium output Y* (bln ₸):'
                  : 'Шаг 2 (5 б.): Введите итоговый равновесный выпуск Y* (млрд ₸):'}
              </label>
              <input type="number" step="1" id="m3-input-y" value="${initYInput}"
                     placeholder="${isEn ? 'e.g., 2120' : 'Например: 2120'}"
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
                        placeholder="${isEn ? 'Explain which curve shifted, why, and how output and prices reacted (30–50 words)...' : 'Объясните, какая кривая сдвинулась, почему и как изменились выпуск и уровень цен (30–50 слов)...'}"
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

    document.getElementById('m3-kpi-y').textContent = Math.round(eqY);
    document.getElementById('m3-kpi-p').textContent = Math.round(eqP);
    document.getElementById('m3-kpi-yn').textContent = Math.round(yn);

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

    // Baseline dashed curves
    html += `<line x1="${gx(1300)}" y1="${gy(135)}" x2="${gx(2700)}" y2="${gy(65)}" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.35"/>`;
    html += `<line x1="${gx(1300)}" y1="${gy(65)}" x2="${gx(2700)}" y2="${gy(135)}" stroke="#34d399" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.35"/>`;

    // Active LRAS (Vertical)
    html += `<line x1="${gx(yn)}" y1="22" x2="${gx(yn)}" y2="215" stroke="#fbbf24" stroke-width="3"/>
             <text x="${gx(yn)+4}" y="34" fill="#fbbf24" font-size="10.5" font-weight="bold">LRAS</text>`;

    // Active AD
    const adP1 = 100 + dAD / 20 - (1300 - 2000) / 20;
    const adP2 = 100 + dAD / 20 - (2700 - 2000) / 20;
    html += `<line x1="${gx(1300)}" y1="${gy(adP1)}" x2="${gx(2700)}" y2="${gy(adP2)}" stroke="#38bdf8" stroke-width="2.5"/>
             <text x="${gx(2650)}" y="${gy(adP2)-6}" fill="#38bdf8" font-size="11" font-weight="bold">AD</text>`;

    // Active SRAS
    const srP1 = 100 + dSRAS + (1300 - yn) / 20;
    const srP2 = 100 + dSRAS + (2700 - yn) / 20;
    html += `<line x1="${gx(1300)}" y1="${gy(srP1)}" x2="${gx(2700)}" y2="${gy(srP2)}" stroke="#34d399" stroke-width="2.5"/>
             <text x="${gx(2650)}" y="${gy(srP2)-6}" fill="#34d399" font-size="11" font-weight="bold">SRAS</text>`;

    // Equilibrium Point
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

function gradeAdAsTask(studentId) {
  const v = getAdAsVariant(studentId);
  const d = (window.ExamEngine && window.ExamEngine.getDraft('task3')) || {};

  let simScore = 0;
  if (Number(d.dAD ?? 0) === v.trueDad) simScore += 4;
  if (Number(d.dSRAS ?? 0) === v.trueDsras) simScore += 3;
  if (Number(d.dLRAS ?? 0) === v.trueDlras) simScore += 3;

  const userY = parseFloat(d.numInput);
  let calcScore = 0;
  if (!isNaN(userY) && Math.abs(userY - v.trueY) <= 5) {
    calcScore = 5;
  } else if (!isNaN(userY) && Math.abs(userY - v.trueY) <= 30) {
    calcScore = 2.5;
  }

  const essayEval = window.ExamEngine.evaluateEssay(
    d.essay || '',
    [v.trueY, v.trueP],
    [['спрос', 'предлож', 'потенциал', 'ad', 'sras', 'lras', 'demand', 'supply'], ['выпуск', 'ввп', 'output', 'gdp'], ['цен', 'инфляц', 'price']],
    d.pasteCount || 0
  );

  const total = Math.round((simScore + calcScore + essayEval.score) * 10) / 10;
  return {
    taskName: 'AD-SRAS-LRAS',
    score: total,
    maxScore: 25,
    breakdown: `Sliders:${simScore}/10 (ref AD:${v.trueDad}, SRAS:${v.trueDsras}, LRAS:${v.trueDlras}) | Y*:${calcScore}/5 (ref ${v.trueY}) | Essay:${essayEval.score}/10`,
    words: essayEval.words,
    aiRisk: essayEval.aiRisk,
    essay: d.essay || ''
  };
}

// ============================================================================
// ЗАДАНИЕ 4: Денежные агрегаты по убыванию ликвидности + диаграмма Санки
// ============================================================================

const MONETARY_CASES = [
  {
    countryRu: "США (Федеральная резервная система, ФРС)",
    countryEn: "United States (Federal Reserve, Fed)",
    unit: "млрд $",
    unitEn: "bln $",
    targetAgg: "M2",
    noteRu: "В США с 2020 года сберегательные вклады включены в ликвидные депозиты M1, а официальные M0 и M3 ФРС не публикует.",
    noteEn: "In the US since 2020, savings deposits are included in M1 liquid deposits, while official M0 and M3 are not published by the Fed.",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении вне банков", nameEn: "Currency outside banks", val: 240, correct: "M1" },
      { id: "i2", nameRu: "Депозиты до востребования (чековые счета)", nameEn: "Demand / checking deposits", val: 720, correct: "M1" },
      { id: "i3", nameRu: "Прочие ликвидные (сберегательные) депозиты", nameEn: "Other liquid (savings) deposits", val: 1040, correct: "M1" },
      { id: "i4", nameRu: "Малые срочные депозиты (до 1 года)", nameEn: "Small time deposits (under 1 year)", val: 150, correct: "M2" },
      { id: "i5", nameRu: "Розничные фонды денежного рынка (MMF)", nameEn: "Retail money market funds (MMF)", val: 310, correct: "M2" }
    ]
  },
  {
    countryRu: "Казахстан (Национальный Банк РК)",
    countryEn: "Kazakhstan (National Bank of Kazakhstan, NBK)",
    unit: "млрд ₸",
    unitEn: "bln ₸",
    targetAgg: "M3",
    noteRu: "НБ РК строит полную иерархию M0 → M1 → M2 → M3 по убыванию ликвидности и валютной структуре.",
    noteEn: "NBK publishes the full hierarchy M0 → M1 → M2 → M3 ordered by decreasing liquidity and currency type.",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении вне банков", nameEn: "Cash in circulation outside banks", val: 490, correct: "M0" },
      { id: "i2", nameRu: "Переводимые депозиты в тенге (до востребования)", nameEn: "Transferable deposits in KZT", val: 710, correct: "M1" },
      { id: "i3", nameRu: "Срочные депозиты в тенге (до 1 года)", nameEn: "Term deposits in KZT (up to 1 year)", val: 2800, correct: "M2" },
      { id: "i4", nameRu: "Переводимые депозиты в иностранной валюте", nameEn: "Transferable foreign-currency deposits", val: 1050, correct: "M2" },
      { id: "i5", nameRu: "Срочные и прочие депозиты в иностранной валюте", nameEn: "Other foreign-currency term deposits", val: 720, correct: "M3" }
    ]
  },
  {
    countryRu: "Еврозона (Европейский центральный банк, ЕЦБ)",
    countryEn: "Euro Area (European Central Bank, ECB)",
    unit: "млрд €",
    unitEn: "bln €",
    targetAgg: "M3",
    noteRu: "ЕЦБ использует вложенную лестницу M1 → M2 → M3 (M0 официально не выделяется в агрегатах).",
    noteEn: "ECB uses the nested ladder M1 → M2 → M3 (M0 is not published as a separate monetary aggregate).",
    items: [
      { id: "i1", nameRu: "Банкноты и монеты в обращении", nameEn: "Banknotes and coins in circulation", val: 160, correct: "M1" },
      { id: "i2", nameRu: "Депозиты овернайт (текущие счета)", nameEn: "Overnight deposits", val: 970, correct: "M1" },
      { id: "i3", nameRu: "Срочные депозиты сроком до 2 лет", nameEn: "Deposits with agreed maturity up to 2 years", val: 260, correct: "M2" },
      { id: "i4", nameRu: "Депозиты с уведомлением о снятии до 3 месяцев", nameEn: "Deposits redeemable at notice up to 3 months", val: 250, correct: "M2" },
      { id: "i5", nameRu: "Операции РЕПО и паи фондов денежного рынка", nameEn: "Repos and money market fund shares", val: 120, correct: "M3" }
    ]
  },
  {
    countryRu: "Китай (Народный банк Китая, PBoC)",
    countryEn: "China (People's Bank of China, PBoC)",
    unit: "трлн ¥",
    unitEn: "trn ¥",
    targetAgg: "M2",
    noteRu: "Народный банк Китая публикует агрегаты M0, M1 и M2 (агрегат M3 не публикуется).",
    noteEn: "PBoC publishes M0, M1, and M2 (M3 is not published).",
    items: [
      { id: "i1", nameRu: "Наличные деньги в обращении (вне банков)", nameEn: "Currency in circulation outside banks", val: 15, correct: "M0" },
      { id: "i2", nameRu: "Расчётные депозиты предприятий до востребования", nameEn: "Corporate demand deposits", val: 62, correct: "M1" },
      { id: "i3", nameRu: "Личные депозиты до востребования (цифровые кошельки)", nameEn: "Personal demand deposits", val: 40, correct: "M1" },
      { id: "i4", nameRu: "Срочные вклады домохозяйств и корпораций", nameEn: "Household and corporate time deposits", val: 210, correct: "M2" },
      { id: "i5", nameRu: "Прочие квазиденежные депозиты (до 1 года)", nameEn: "Other quasi-money deposits (under 1 year)", val: 32, correct: "M2" }
    ]
  }
];

function getMonetaryVariant(studentId) {
  const idx = Math.max(0, (Number(studentId) || 1) - 1);
  const base = MONETARY_CASES[idx % MONETARY_CASES.length];
  const mult = 1 + (Math.floor(idx / MONETARY_CASES.length) % 4) * 0.5; // 1, 1.5, 2, 2.5

  const items = base.items.map(it => ({
    ...it,
    val: Math.round(it.val * mult)
  }));

  const totals = { M0: 0, M1: 0, M2: 0, M3: 0 };
  items.forEach(it => {
    if (it.correct === 'M0') { totals.M0 += it.val; totals.M1 += it.val; totals.M2 += it.val; totals.M3 += it.val; }
    else if (it.correct === 'M1') { totals.M1 += it.val; totals.M2 += it.val; totals.M3 += it.val; }
    else if (it.correct === 'M2') { totals.M2 += it.val; totals.M3 += it.val; }
    else if (it.correct === 'M3') { totals.M3 += it.val; }
  });

  return {
    id: idx + 1,
    ...base,
    items,
    trueTargetVal: totals[base.targetAgg]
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
      <!-- Left: Instrument Classification (No correctness hints!) -->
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
                ? 'Route each financial instrument to its proper liquidity tier (M0, M1, M2, M3, or Not published in this jurisdiction) to build the Sankey hierarchy.'
                : 'Распределите каждый финансовый инструмент по соответствующему уровню ликвидности (M0, M1, M2, M3 или Не публикуется в данной стране), чтобы построить диаграмму Санки.'}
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
                    <option value="EXCL" ${cur==='EXCL'?'selected':''}>${isEn ? 'Not published' : 'Не публ.'}</option>
                  </select>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Right: Live Sankey Diagram + Target Calculation + Essay -->
      <section class="lg:col-span-7 panel rounded-xl p-4 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h2 class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">
              ${isEn ? 'Liquidity Architecture • Sankey Flow' : 'Архитектура ликвидности • Диаграмма Санки'}
            </h2>
            <span class="text-[10px] font-mono text-slate-400">${isEn ? 'Narrow → Broad Money' : 'Узкие → Широкие деньги'}</span>
          </div>

          <div class="bg-[#0e1015] border border-slate-800 rounded-lg p-2">
            <svg id="m4-svg" viewBox="0 0 560 245" class="w-full h-auto"></svg>
          </div>

          <div class="grid grid-cols-4 gap-2 mt-2.5 text-center">
            <div class="bg-[#0e1015] border border-amber-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">M0</div>
              <div class="mono text-xs font-bold text-amber-400" id="m4-tot-m0">0</div>
            </div>
            <div class="bg-[#0e1015] border border-sky-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">M1</div>
              <div class="mono text-xs font-bold text-sky-400" id="m4-tot-m1">0</div>
            </div>
            <div class="bg-[#0e1015] border border-emerald-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">M2</div>
              <div class="mono text-xs font-bold text-emerald-400" id="m4-tot-m2">0</div>
            </div>
            <div class="bg-[#0e1015] border border-purple-500/30 rounded-lg p-1.5">
              <div class="text-[10px] text-slate-400">M3</div>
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
                ${isEn
                  ? `Step 2 (5 pts): Enter total broad money aggregate ${v.targetAgg} (${v.unitEn}):`
                  : `Шаг 2 (5 б.): Введите итоговую величину агрегата ${v.targetAgg} (${v.unit}):`}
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
                        placeholder="${isEn ? 'Explain the liquidity hierarchy and specific aggregate rules for this country (30–50 words)...' : 'Объясните принцип убывания ликвидности и особенности состава агрегатов для данной страны (30–50 слов)...'}"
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

    // Left instrument nodes -> target tier flows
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

    // Nested aggregate links: M0 -> M1 -> M2 -> M3
    const chain = [['M0', 'M1'], ['M1', 'M2'], ['M2', 'M3']];
    chain.forEach(([a, b]) => {
      const n1 = nodes[a], n2 = nodes[b];
      if (n1.val > 0) {
        html += `<path d="M ${n1.x + 16} ${n1.y} C ${(n1.x + n2.x) / 2} ${n1.y}, ${(n1.x + n2.x) / 2} ${n2.y}, ${n2.x - 16} ${n2.y}"
                       fill="none" stroke="${n1.col}" stroke-width="${sw(n1.val)}" stroke-opacity="0.55"/>`;
      }
    });

    // Draw aggregate nodes
    Object.entries(nodes).forEach(([k, n]) => {
      html += `<rect x="${n.x - 16}" y="${n.y - 22}" width="32" height="44" rx="6" fill="${n.col}" stroke="#f8fafc" stroke-width="1.5"/>
               <text x="${n.x}" y="${n.y - 27}" fill="${n.col}" font-size="11" font-weight="bold" text-anchor="middle">${k}</text>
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

function gradeMonetaryTask(studentId) {
  const v = getMonetaryVariant(studentId);
  const d = (window.ExamEngine && window.ExamEngine.getDraft('task4')) || {};
  const choices = d.choices || {};

  let correctCount = 0;
  v.items.forEach(it => {
    if (choices[it.id] === it.correct) correctCount++;
  });
  const simScore = correctCount * 2; // 5 инструментов * 2 балла = 10 баллов

  const userAgg = parseFloat(d.numInput);
  let calcScore = 0;
  if (!isNaN(userAgg) && Math.abs(userAgg - v.trueTargetVal) <= Math.max(2, v.trueTargetVal * 0.02)) {
    calcScore = 5;
  } else if (!isNaN(userAgg) && Math.abs(userAgg - v.trueTargetVal) <= v.trueTargetVal * 0.10) {
    calcScore = 2.5;
  }

  const essayEval = window.ExamEngine.evaluateEssay(
    d.essay || '',
    [v.trueTargetVal],
    [['ликвидн', 'наличн', 'депозит', 'liquidity', 'cash', 'deposit'], ['m1', 'm2', 'm3', 'm0'], ['агрегат', 'денежн', 'масс', 'aggregate', 'money']],
    d.pasteCount || 0
  );

  const total = Math.round((simScore + calcScore + essayEval.score) * 10) / 10;
  return {
    taskName: 'Monetary-Sankey',
    score: total,
    maxScore: 25,
    breakdown: `Items:${correctCount}/5 (${simScore}/10) | ${v.targetAgg}:${calcScore}/5 (ref ${v.trueTargetVal}) | Essay:${essayEval.score}/10`,
    words: essayEval.words,
    aiRisk: essayEval.aiRisk,
    essay: d.essay || ''
  };
}

window.MacroTasks = {
  mountAdAsTask,
  gradeAdAsTask,
  mountMonetaryTask,
  gradeMonetaryTask
};
