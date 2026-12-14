/* eslint-disable */
import './data-style.js';

/* Label stacked table cells with their column heading (used by the mobile table layout). The original
   ran this observer in <head>; as a module it runs after parsing, so it also labels once up front. */
const labelCells = () => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0,
      p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
};
labelCells();
new MutationObserver(labelCells).observe(document, { childList: true, subtree: true });

{
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const money = (v) => (v < 0 ? '−' : '') + '$' + Math.abs(Math.round(v)).toLocaleString('en-US');
  const k = (v) => (v < 0 ? '−' : '') + '$' + Math.abs(Math.round(v)) + 'k';
  const f2 = (v) => (isFinite(v) ? v.toFixed(2) : '–');
  const band = (v) =>
    v >= 0.95
      ? ['ok', 'On track', 'i-ok']
      : v >= 0.9
        ? ['warn', 'Watch', 'i-warn']
        : ['bad', 'Problem', 'i-bad'];
  const pill = (v) => {
    const b = band(v);
    return `<span class="pill ${b[0]}"><svg aria-hidden="true"><use href="#${b[2]}"/></svg>${b[1]}</span>`;
  };

  /* reading progress + toc */
  const secs = $$('section.s'),
    links = $$('#toc a'),
    bar = $('#bar'),
    tocol = $('#toc');
  let act = -1;
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    let cur = 0;
    secs.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.35 - r.top) / r.height));
      links[i].style.setProperty('--p', p * 100 + '%');
      if (r.top < innerHeight * 0.35) cur = i;
    });
    if (cur !== act) {
      act = cur;
      links.forEach((a, i) => a.classList.toggle('on', i === cur));
      const a = links[cur];
      if (tocol.scrollWidth > tocol.clientWidth)
        tocol.scrollTo({
          left: a.offsetLeft - tocol.clientWidth / 2 + a.offsetWidth / 2,
          behavior: 'smooth',
        });
    }
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* glossary tooltips */
  const tip = $('#tip');
  let tipFor = null;
  function showTip(el) {
    const dt = document.getElementById('g-' + el.dataset.k);
    if (!dt) return;
    tip.textContent = dt.textContent + ': ' + dt.nextElementSibling.textContent;
    tip.classList.add('on');
    el.setAttribute('aria-describedby', 'tip');
    tipFor = el;
    const r = el.getBoundingClientRect(),
      w = tip.offsetWidth,
      h = tip.offsetHeight;
    let x = Math.min(Math.max(8, r.left), innerWidth - w - 8),
      y = r.bottom + 8;
    if (y + h > innerHeight - 8) y = r.top - h - 8;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function hideTip() {
    tip.classList.remove('on');
    if (tipFor) tipFor.removeAttribute('aria-describedby');
    tipFor = null;
  }
  $$('.t').forEach((el) => {
    el.tabIndex = 0;
    el.addEventListener('mouseenter', () => showTip(el));
    el.addEventListener('mouseleave', hideTip);
    el.addEventListener('focus', () => showTip(el));
    el.addEventListener('blur', hideTip);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      tipFor === el ? hideTip() : showTip(el);
    });
  });
  document.addEventListener('click', hideTip);
  addEventListener(
    'scroll',
    () => {
      if (tipFor) hideTip();
    },
    { passive: true },
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTip();
  });

  /* gauges */
  function gauge(v, name) {
    const t = Math.min(1, Math.max(0, (v - 0.6) / 0.8)),
      P = (tt, r) => {
        const a = Math.PI * (1 - tt);
        return [100 + r * Math.cos(a), 100 - r * Math.sin(a)];
      };
    const arc = (a, b, c) => {
      const p = P(a, 80),
        q = P(b, 80);
      return `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}A80 80 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}" fill="none" stroke="var(${c})" stroke-width="16"/>`;
    };
    const n = P(t, 64);
    const b = band(v);
    return `<div><svg viewBox="0 -16 200 128" role="img" aria-label="${name} ${f2(v)}, ${b[1]}">${arc(0, 0.375, '--bad')}${arc(0.375, 0.4375, '--warn')}${arc(0.4375, 1, '--ok')}
<line x1="100" y1="100" x2="${n[0].toFixed(1)}" y2="${n[1].toFixed(1)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="var(--ink)"/>
<text x="12" y="111" font-size="12" fill="var(--mute)">0.6</text><text x="100" y="-4" font-size="12" fill="var(--mute)" text-anchor="middle">1.0</text><text x="188" y="111" font-size="12" fill="var(--mute)" text-anchor="end">1.4</text></svg>
<div data-style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:15px"><b>${name} ${f2(v)}</b>${pill(v)}</div></div>`;
  }
  $$('.gauges[data-spi]').forEach((g) => {
    g.innerHTML = gauge(+g.dataset.spi, 'SPI') + gauge(+g.dataset.cpi, 'CPI');
  });

  /* decision flow */
  const R = [
    [
      'Treat it as operations, not a project',
      'Use service-level metrics (SLA/SLO) such as uptime and response time, plus flow metrics like cycle time and throughput. EVM needs an end point and a total budget.',
      '--bad',
    ],
    [
      'Scope is too fluid for EVM right now',
      'Track with burn-up charts and outcome metrics (OKRs), and use Monte Carlo forecasts for dates. Switch on Agile EVM once a release scope is agreed.',
      '--warn',
    ],
    [
      'Define “done” first',
      'Use milestone or stage-gate tracking, and agree a Definition of Done. Without objective progress, earned value is just an opinion in dollars.',
      '--warn',
    ],
    [
      'Fix cost tracking first',
      'Set up time logging against work packages or sprints. Meanwhile use burn-up charts and a monthly budget check.',
      '--warn',
    ],
    [
      'EVM would cost more than it saves',
      'Keep it light: a task board, a burn-down chart and a weekly spend check.',
      '--warn',
    ],
  ];
  const fl = $$('#flow li'),
    dres = $('#dres');
  function fset(i) {
    fl.forEach((li, j) => {
      li.className = j < i ? 'done' : j === i ? 'cur' : '';
      li.querySelectorAll('button').forEach((b) => (b.disabled = j !== i));
    });
    dres.className = '';
    dres.innerHTML = '';
  }
  function fres(t, d, c) {
    dres.style.setProperty('--c', `var(${c})`);
    dres.innerHTML = `<h5>${t}</h5><p>${d}</p>`;
    dres.className = 'on';
  }
  fl.forEach((li, i) =>
    li.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => {
        const y = b.dataset.a === 'y';
        li.querySelectorAll('button').forEach((x) => (x.disabled = true));
        if (i === 5) {
          li.className = 'done';
          fres(
            y ? 'Use Agile EVM' : 'Use classic EVM',
            y
              ? 'Set a release baseline (total story points and budget), earn value per story against your Definition of Done, and report every sprint. If some work, like a vendor integration, does not fit into stories, give it weighted milestones: that is a hybrid set-up, as in the case study.'
              : 'Build a WBS, a time-phased baseline and earning rules per work package, and report monthly. See the nine steps in section 5.',
            '--ok',
          );
          return;
        }
        if (y) {
          fset(i + 1);
        } else {
          li.className = 'stop';
          fl.forEach((o, j) => {
            if (j > i) o.className = 'dim';
          });
          fres(...R[i]);
        }
      }),
    ),
  );
  $('#dreset').addEventListener('click', () => fset(0));
  fset(0);

  /* calculator */
  const ci = ['cbac', 'cpv', 'cev', 'cac'].map((id) => document.getElementById(id));
  function calc() {
    const [B, P, E, A] = ci.map((x) => parseFloat(String(x.value).replace(/[^0-9.\-]/g, '')));
    const out = $('#cout'),
      msg = $('#cmsg');
    if (![B, P, E, A].every((v) => isFinite(v) && v > 0)) {
      out.innerHTML = '';
      msg.innerHTML = '<p>Enter four positive numbers to see the results.</p>';
      return;
    }
    const SV = E - P,
      CV = E - A,
      SPI = E / P,
      CPI = E / A,
      EAC = B / CPI,
      EAC2 = A + B - E,
      EAC3 = A + (B - E) / (CPI * SPI),
      ETC = EAC - A,
      VAC = B - EAC,
      T = B > A ? (B - E) / (B - A) : Infinity;
    const cell = (n, v, s) => `<div><span>${n}</span><b>${v}</b><small>${s}</small></div>`;
    out.innerHTML =
      cell('Schedule variance', money(SV), SV < 0 ? 'behind plan' : SV > 0 ? 'ahead of plan' : 'on plan') +
      cell('Cost variance', money(CV), CV < 0 ? 'over cost' : CV > 0 ? 'under cost' : 'on cost') +
      cell('SPI', f2(SPI), band(SPI)[1]) +
      cell('CPI', f2(CPI), band(CPI)[1]) +
      cell('EAC (typical)', money(EAC), 'forecast total cost') +
      cell('ETC', money(ETC), 'still to spend') +
      cell('VAC', money(VAC), VAC < 0 ? 'expected overrun' : 'expected saving') +
      cell('TCPI', isFinite(T) ? f2(T) : 'n/a', isFinite(T) ? 'needed to hit BAC' : 'budget used up');
    const p = [];
    p.push(
      SPI < 1
        ? `<b>Schedule:</b> for every $1 of work planned, $${SPI.toFixed(2)} was done. ${money(-SV)} of planned work is still outstanding.`
        : SPI > 1
          ? `<b>Schedule:</b> ahead of plan by ${money(SV)} of work (SPI ${f2(SPI)}).`
          : `<b>Schedule:</b> exactly on plan.`,
    );
    p.push(
      CPI < 1
        ? `<b>Cost:</b> each $1 spent produced $${CPI.toFixed(2)} of planned work, so the completed work cost ${money(-CV)} more than budgeted.`
        : CPI > 1
          ? `<b>Cost:</b> each $1 spent produced $${CPI.toFixed(2)} of work. Good, but ask why: is it efficiency, or work that has not started yet?`
          : `<b>Cost:</b> exactly on budget for the work done.`,
    );
    p.push(
      `<b>Forecast:</b> if performance continues, the total will be about ${money(EAC)} (${VAC < 0 ? money(-VAC) + ' over' : money(VAC) + ' under'} budget). Range across methods: ${money(Math.min(EAC, EAC2, EAC3))} to ${money(Math.max(EAC, EAC2, EAC3))}.`,
    );
    p.push(
      !isFinite(T)
        ? `<b>To-complete:</b> the budget is already spent, so it cannot be met; set a new, approved target.`
        : T > CPI + 0.1
          ? `<b>To-complete:</b> hitting the budget needs $${T.toFixed(2)} of work per $1 from now on, against $${CPI.toFixed(2)} today. Unrealistic: plan for a new target.`
          : T > CPI
            ? `<b>To-complete:</b> hitting the budget needs ${f2(T)} against today’s ${f2(CPI)}: a stretch, but possible with real changes.`
            : `<b>To-complete:</b> hitting the budget needs only ${f2(T)}, at or below today’s ${f2(CPI)}. Achievable.`,
    );
    if (E > B)
      p.push(
        '<b>Check:</b> earned value is larger than the budget at completion, which should not be possible.',
      );
    msg.innerHTML = p.map((x) => `<p>${x}</p>`).join('');
  }
  ci.forEach((x) =>
    x.addEventListener('input', () => {
      $$('.presets button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      calc();
    }),
  );
  $('#cform').addEventListener('submit', (e) => e.preventDefault());
  $$('.presets button').forEach((b) =>
    b.addEventListener('click', () => {
      b.dataset.p.split(',').forEach((v, i) => (ci[i].value = v));
      $$('.presets button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      calc();
    }),
  );
  calc();

  /* case-study dashboard */
  const D = {
    pv: [0, 30, 75, 135, 200, 260, 300],
    pvr: { 4: 150, 5: 195, 6: 240, 7: 270 },
    ev: [0, 25, 63, 108, 150, 192, 236, 270],
    ac: [0, 24, 60, 118, 180, 230, 278, 310],
  };
  const NOTE = [
    'Baseline approved: $300k over six months. Cumulative planned value rises in an S-shape.',
    'Design and backend under way. The Android developer is not hired yet.',
    'Checkpoint 1. Behind schedule but under budget, because a developer is missing, not because the team is efficient.',
    'POS integration rework. Spending jumps as the Android developer starts; cost index slips below 1.',
    'Checkpoint 2. $50k of work behind and $30k over cost. CR-07 approved: scope cut to $270k, finish moved to month 7.',
    'Revised baseline in force. The new POS specialist unblocks the integration.',
    'Pilot passes in three stores. Within $4k of the revised plan.',
    'Launch. All $270k of revised scope earned, for $310k.',
  ];
  const mt = (m) => {
    if (!m) return null;
    const pv = m <= 4 ? D.pv[m] : D.pvr[m],
      ev = D.ev[m],
      ac = D.ac[m],
      bac = m <= 4 ? 300 : 270;
    return { pv, ev, ac, bac, sv: ev - pv, cv: ev - ac, spi: ev / pv, cpi: ev / ac, eac: bac / (ev / ac) };
  };
  const sc = $('#sc'),
    qd = $('#qd'),
    mon = $('#mon');
  let M = 2;
  function spread(a, gap, lo, hi) {
    a.sort((p, q) => p.y - q.y);
    for (let i = 1; i < a.length; i++) if (a[i].y - a[i - 1].y < gap) a[i].y = a[i - 1].y + gap;
    const over = a.length ? a[a.length - 1].y - hi : 0;
    if (over > 0) a.forEach((o) => (o.y -= over));
    for (let i = a.length - 2; i >= 0; i--) if (a[i + 1].y - a[i].y < gap) a[i].y = a[i + 1].y - gap;
    if (a.length && a[0].y < lo) {
      const d = lo - a[0].y;
      a.forEach((o) => (o.y += d));
    }
    return a;
  }
  function drawS() {
    const W = sc.clientWidth || 600,
      H = Math.round(Math.max(270, Math.min(420, W * 0.62))),
      sm = W < 520;
    const l = sm ? 40 : 52,
      r = sm ? 66 : 96,
      t = 14,
      b = 30,
      X = (m) => l + (m / 7) * (W - l - r),
      Y = (v) => H - b - (v / 400) * (H - t - b),
      fs = sm ? 11.5 : 13;
    const pl = (pts) => pts.map((p) => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ');
    let s = '';
    for (let v = 0; v <= 400; v += 100)
      s += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" ${v ? 'stroke-dasharray="2 5"' : ''}/><text x="${l - 6}" y="${Y(v) + 4}" font-size="${fs}" fill="var(--mute)" text-anchor="end">$${v}k</text>`;
    for (let m = 0; m <= 7; m++)
      s += `<text x="${X(m)}" y="${H - 10}" font-size="${fs}" fill="var(--mute)" text-anchor="middle">${m ? (sm ? m : 'M' + m) : 'Start'}</text>`;
    if (M < 7)
      s += `<rect x="${X(M)}" y="${t}" width="${X(7) - X(M)}" height="${H - t - b}" fill="var(--al)" opacity=".6"/>`;
    s += `<polyline points="${pl(D.pv.map((v, i) => [i, v]))}" fill="none" stroke="var(--pv)" stroke-width="3" stroke-dasharray="9 6"${M >= 4 ? ' opacity=".55"' : ''}/>`;
    if (M >= 4)
      s += `<polyline points="${pl([4, 5, 6, 7].map((i) => [i, D.pvr[i]]))}" fill="none" stroke="var(--pv)" stroke-width="3.5" stroke-dasharray="2 4" stroke-linecap="round"/>`;
    const lab = [];
    if (M > 0) {
      const e = D.ev.slice(0, M + 1).map((v, i) => [i, v]),
        a = D.ac.slice(0, M + 1).map((v, i) => [i, v]),
        x = mt(M);
      s += `<polyline points="${pl(a)}" fill="none" stroke="var(--ac)" stroke-width="3.5"/><polyline points="${pl(e)}" fill="none" stroke="var(--ev)" stroke-width="4"/>`;
      s += `<line x1="${X(M)}" x2="${X(M)}" y1="${t}" y2="${H - b}" stroke="var(--ink)" stroke-width="1"/>`;
      s += `<circle cx="${X(M)}" cy="${Y(x.pv)}" r="5.5" fill="var(--pv)"/><rect x="${X(M) - 5}" y="${Y(x.ac) - 5}" width="10" height="10" fill="var(--ac)"/><circle cx="${X(M)}" cy="${Y(x.ev)}" r="6" fill="var(--ev)"/>`;
      lab.push(
        { y: Y(x.pv), t: `PV ${k(x.pv)}`, c: '--pv' },
        { y: Y(x.ev), t: `EV ${k(x.ev)}`, c: '--ev' },
        { y: Y(x.ac), t: `AC ${k(x.ac)}`, c: '--ac' },
      );
      const lx = M < 7 ? X(M) + 8 : X(7) + 8;
      spread(lab, fs + 4, t + 8, H - b - 2).forEach(
        (o) =>
          (s += `<text x="${lx}" y="${o.y + 4}" font-size="${fs}" font-weight="600" fill="var(${o.c})" stroke="var(--bg)" stroke-width="4" paint-order="stroke">${o.t}</text>`),
      );
      if (M < 7) {
        const rl = [
          { y: Y(x.bac), t: `BAC ${k(x.bac)}`, c: '--mute' },
          { y: Y(x.eac), t: `EAC ${k(x.eac)}`, c: '--ink' },
        ];
        s += `<line x1="${X(M)}" x2="${X(7)}" y1="${Y(x.eac)}" y2="${Y(x.eac)}" stroke="var(--ink)" stroke-dasharray="1 4" stroke-width="2"/><line x1="${X(M)}" x2="${X(7)}" y1="${Y(x.bac)}" y2="${Y(x.bac)}" stroke="var(--mute)" stroke-dasharray="6 4"/>`;
        spread(rl, fs + 4, t + 8, H - b - 2).forEach(
          (o) =>
            (s += `<text x="${X(7) + 6}" y="${o.y + 4}" font-size="${fs}" font-weight="600" fill="var(${o.c})">${o.t}</text>`),
        );
      }
    } else
      s += `<text x="${X(3)}" y="${Y(200)}" font-size="${fs}" font-weight="600" fill="var(--pv)" text-anchor="end">Planned value (baseline)</text>`;
    sc.setAttribute('viewBox', `0 0 ${W} ${H}`);
    sc.style.height = H + 'px';
    sc.innerHTML = s;
  }
  function drawQ() {
    const W = qd.clientWidth || 500,
      H = Math.round(Math.max(260, Math.min(380, W * 0.72))),
      sm = W < 480,
      fs = sm ? 11.5 : 13;
    const l = 44,
      r = 12,
      t = 12,
      b = 40,
      X = (v) => l + ((v - 0.6) / 0.6) * (W - l - r),
      Y = (v) => H - b - ((v - 0.6) / 0.6) * (H - t - b);
    let s = '';
    const q = [
      [1, 1.2, 1, 1.2, '--ok', 'Ahead, under cost'],
      [0.6, 1, 1, 1.2, '--warn', 'Late, under cost'],
      [1, 1.2, 0.6, 1, '--warn', 'On time, over cost'],
      [0.6, 1, 0.6, 1, '--bad', 'Late and over cost'],
    ];
    q.forEach(([x0, x1, y0, y1, c, n], i) => {
      s += `<rect x="${X(x0)}" y="${Y(y1)}" width="${X(x1) - X(x0)}" height="${Y(y0) - Y(y1)}" fill="var(${c})" opacity=".1"/>`;
      const an = x0 === 1 ? 'end' : 'start',
        ty = y0 === 1 ? Y(y1) + 16 : Y(y0) - 8;
      s += `<text x="${x0 === 1 ? X(x1) - 6 : X(x0) + 6}" y="${ty}" font-size="${fs}" font-weight="600" fill="var(${c})" text-anchor="${an}">${n}</text>`;
    });
    [0.6, 0.8, 1, 1.2].forEach((v) => {
      s += `<text x="${X(v)}" y="${H - b + 16}" font-size="${fs}" fill="var(--mute)" text-anchor="middle">${v.toFixed(1)}</text><text x="${l - 6}" y="${Y(v) + 4}" font-size="${fs}" fill="var(--mute)" text-anchor="end">${v.toFixed(1)}</text>`;
    });
    s += `<line x1="${X(1)}" x2="${X(1)}" y1="${t}" y2="${H - b}" stroke="var(--ink)"/><line x1="${l}" x2="${W - r}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--ink)"/>`;
    s += `<text x="${(l + W - r) / 2}" y="${H - 6}" font-size="${fs}" fill="var(--mute)" text-anchor="middle">Schedule index (SPI) →</text><text transform="translate(12 ${(t + H - b) / 2}) rotate(-90)" font-size="${fs}" fill="var(--mute)" text-anchor="middle">Cost index (CPI) →</text>`;
    if (M > 0) {
      const pts = [];
      for (let m = 1; m <= M; m++) {
        const x = mt(m);
        pts.push([X(Math.max(0.6, Math.min(1.2, x.spi))), Y(Math.max(0.6, Math.min(1.2, x.cpi))), m]);
      }
      s += `<polyline points="${pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="var(--mute)" stroke-width="1.5"/>`;
      pts.forEach(([x, y, m]) => {
        const c = m === M;
        s += `<circle cx="${x}" cy="${y}" r="${c ? 8 : 4.5}" fill="${c ? 'var(--acc)' : 'var(--ink)'}" ${c ? 'stroke="var(--bg)" stroke-width="3"' : ''}/>`;
        if (c || m === 2 || m === 4)
          s += `<text x="${x + (m === 4 && !c ? -10 : 11)}" y="${y + (m === 2 ? -9 : 5)}" font-size="${fs}" font-weight="600" fill="var(--ink)" text-anchor="${m === 4 && !c ? 'end' : 'start'}">M${m}</text>`;
      });
    }
    qd.setAttribute('viewBox', `0 0 ${W} ${H}`);
    qd.style.height = H + 'px';
    qd.innerHTML = s;
  }
  function readout() {
    $('#rdh').textContent = M ? `End of month ${M}` : 'Start: the baseline';
    $('#rdn').textContent = NOTE[M];
    $('#monv').textContent = M;
    const x = mt(M);
    if (!x) {
      $('#rdl').innerHTML =
        '<div><dt>BAC</dt><dd>$300k</dd></div><div><dt>Duration</dt><dd>6 months</dd></div><div><dt>Reserve</dt><dd>$40k</dd></div>';
      $('#rdg').innerHTML = '';
      return;
    }
    $('#rdl').innerHTML =
      `<div><dt>PV</dt><dd class="pv">${k(x.pv)}</dd></div><div><dt>EV</dt><dd class="ev">${k(x.ev)}</dd></div><div><dt>AC</dt><dd class="ac">${k(x.ac)}</dd></div><div><dt>SV</dt><dd>${k(x.sv)}</dd></div><div><dt>CV</dt><dd>${k(x.cv)}</dd></div><div><dt>${M === 7 ? 'Final cost' : 'EAC'}</dt><dd>${k(x.eac)}</dd></div>`;
    $('#rdg').innerHTML = gauge(x.spi, 'SPI') + gauge(x.cpi, 'CPI');
  }
  function setM(m) {
    M = m;
    mon.value = m;
    $$('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.m === m)));
    drawS();
    drawQ();
    readout();
  }
  mon.addEventListener('input', () => setM(+mon.value));
  $$('.tabs button').forEach((b) => b.addEventListener('click', () => setM(+b.dataset.m)));
  const roS = new ResizeObserver(() => {
    drawS();
    drawQ();
  });
  roS.observe(sc);
  roS.observe(qd);
  setM(2);

  /* quiz */
  $$('#quiz fieldset').forEach((f) => {
    const bs = [...f.querySelectorAll('button')],
      w = f.querySelector('.why');
    bs.forEach((b) =>
      b.addEventListener('click', () => {
        bs.forEach((x) => x.classList.remove('right', 'wrong'));
        b.classList.add(b.dataset.c ? 'right' : 'wrong');
        if (!b.dataset.c) bs.find((x) => x.dataset.c).classList.add('right');
        w.classList.add('on');
      }),
    );
  });

  /* cheat sheet */
  const csv = $('#csview');
  csv.addEventListener('click', () => {
    const on = document.body.classList.toggle('cs');
    csv.setAttribute('aria-pressed', String(on));
    csv.textContent = on ? 'Back to the full article' : 'Show cheat sheet only';
    $('#cheat').scrollIntoView({ block: 'start' });
  });
  $('#cscopy').addEventListener('click', async () => {
    const rows = [...$('#cheat table').rows]
      .map((r) => [...r.cells].map((c) => c.textContent.trim()).join(' | '))
      .join('\n');
    const txt = 'EVM cheat sheet\n' + rows + '\n' + $('#cheat .ft').textContent;
    try {
      await navigator.clipboard.writeText(txt);
      $('#csmsg').textContent = 'Copied.';
    } catch (e) {
      $('#csmsg').textContent = 'Copying was blocked here; select the table and copy it instead.';
    }
  });
}
