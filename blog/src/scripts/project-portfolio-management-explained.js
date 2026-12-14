/* eslint-disable */
// Ported from ppm.html by scripts/blog-port.mjs (style="" in built markup is data-style, see data-style.js).
import './data-style.js';

{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent, text) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  };
  const clear = (n) => {
    while (n.firstChild) n.removeChild(n.firstChild);
  };
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const k$ = (v) => '$' + Math.round(v).toLocaleString('en-US') + 'k';

  /* stacked tables on phones: label each cell with its column heading */
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0,
      p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }

  /* two-button toggles */
  const toggle = (a, b, fn) => {
    const A = $(a),
      B = $(b);
    if (!A || !B) return;
    const set = (v) => {
      A.setAttribute('aria-pressed', String(!v));
      B.setAttribute('aria-pressed', String(v));
      fn(v);
    };
    A.addEventListener('click', () => set(false));
    B.addEventListener('click', () => set(true));
    set(false);
  };

  /* projects used by every example (illustrative) */
  const P = [
    { n: 'Route optimisation', s: 'Route', sc: [5, 5, 3, 3], cost: 400, fte: 4, npv: 196, risk: 3 },
    {
      n: 'Self-service returns portal',
      s: 'Returns',
      sc: [4, 4, 4, 4],
      cost: 150,
      fte: 2,
      npv: 120,
      risk: 2,
    },
    { n: 'Warehouse scanners', s: 'Scanners', sc: [4, 4, 2, 5], cost: 250, fte: 3, npv: 140, risk: 1 },
    {
      n: 'Customer tracking app',
      s: 'Tracking app',
      sc: [4, 3, 5, 2],
      cost: 300,
      fte: 4,
      npv: 31,
      risk: 4,
      hi: true,
    },
    { n: 'Finance system upgrade', s: 'Finance', sc: [3, 3, 1, 3], cost: 200, fte: 3, npv: 40, risk: 3 },
    { n: 'Electric van pilot', s: 'E-vans', sc: [3, 2, 2, 2], cost: 350, fte: 2, npv: 10, risk: 4 },
    { n: 'New intranet', s: 'Intranet', sc: [2, 1, 1, 5], cost: 100, fte: 1, npv: 5, risk: 1, lp: 'r' },
    { n: 'Office refurbishment', s: 'Office', sc: [1, 1, 1, 4], cost: 150, fte: 1, npv: 0, risk: 2 },
  ];
  const W0 = [0.35, 0.25, 0.2, 0.2];
  const score = (p, w) => p.sc.reduce((a, v, i) => a + v * w[i], 0);

  /* hero: 34 projects, before and after */
  {
    const before = [].concat(Array(7).fill('ok'), Array(18).fill('late'), Array(9).fill('stall'));
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = before.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [before[i], before[j]] = [before[j], before[i]];
    }
    const after = [].concat(
      Array(12).fill('ok'),
      Array(4).fill('late'),
      Array(8).fill('queue'),
      Array(10).fill('stop'),
    );
    const ul = $('#hb-tiles');
    ul.innerHTML = before.map(() => '<li></li>').join('');
    const lis = [...ul.children];
    const counts = {
      false: [
        [34, 'active'],
        [7, 'on track'],
        [18, 'late'],
        [9, 'stalled'],
      ],
      true: [
        [16, 'active'],
        [12, 'on track'],
        [4, 'late'],
        [8, 'waiting'],
        [10, 'stopped'],
      ],
    };
    toggle('#hb-before', '#hb-after', (v) => {
      const st = v ? after : before;
      lis.forEach((li, i) => (li.className = 't-' + st[i]));
      $('#hb-counts').innerHTML = counts[v].map(([n, l]) => `<span><b>${n}</b>${l}</span>`).join('');
      ul.setAttribute(
        'aria-label',
        (v ? 'With PPM: ' : 'Without PPM: ') + counts[v].map(([n, l]) => `${n} ${l}`).join(', '),
      );
    });
  }

  /* donut: budget by strategic goal */
  {
    const svg = $('#donut');
    const names = [
      'Lower cost to serve',
      'Better customer experience',
      'Safety and compliance',
      'Future bets',
      'No clear goal',
    ];
    const data = { false: [22, 18, 10, 8, 42], true: [38, 30, 17, 10, 5] };
    const fills = ['var(--ink)', 'var(--red)', 'var(--g1)', 'var(--g2)', 'url(#hatch)'];
    const defs = el('defs', {}, svg);
    const pat = el(
      'pattern',
      { id: 'hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
      defs,
    );
    el('rect', { width: 6, height: 6, fill: 'var(--bg)' }, pat);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: 'var(--g1)', 'stroke-width': 3 }, pat);
    const g = el('g', { transform: 'rotate(-90 100 100)' }, svg);
    const r = 70,
      C = 2 * Math.PI * r;
    const arcs = fills.map((f) =>
      el('circle', { cx: 100, cy: 100, r, fill: 'none', stroke: f, 'stroke-width': 34 }, g),
    );
    const big = el(
      'text',
      { x: 100, y: 100, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: 'var(--ink)' },
      svg,
    );
    el(
      'text',
      { x: 100, y: 120, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--mute)' },
      svg,
      'linked to a goal',
    );
    toggle('#dn-before', '#dn-after', (v) => {
      const d = data[v];
      let off = 0;
      d.forEach((p, i) => {
        const len = (p / 100) * C;
        arcs[i].setAttribute('stroke-dasharray', `${Math.max(len - 2, 0)} ${C}`);
        arcs[i].setAttribute('stroke-dashoffset', String(-off));
        off += len;
      });
      big.textContent = 100 - d[4] + '%';
      $('#dn-legend').innerHTML = names
        .map((n, i) => `<li><i class="c${i}"></i><span>${n}</span><b>${d[i]}%</b></li>`)
        .join('');
      svg.setAttribute(
        'aria-label',
        (v ? 'With PPM: ' : 'Without PPM: ') + names.map((n, i) => `${n} ${d[i]}%`).join(', '),
      );
    });
  }

  /* decision tree */
  {
    const out = {
      list: 'A simple prioritised list, reviewed monthly, is enough for now.',
      pm: 'Put your energy into running each project well; a shared calendar may cover the rest.',
      basics:
        'Build basic project discipline first: an owner, goal, plan and honest status for every project, and one intake list.',
      kanban:
        'Use a Kanban board with a limit on work in progress, and short OKR cycles. Revisit PPM when priorities settle.',
      lean: 'Lean portfolio management fits: fund teams or value streams within guardrails and rank work with WSJF.',
      ppm: 'Classic PPM fits. Start with the 30-60-90-day plan in section 11.',
    };
    const qs = $$('#dtree .q');
    $('#dtree').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const q = b.closest('.q');
      const n = +q.dataset.q;
      qs.forEach((x) => {
        const i = +x.dataset.q;
        if (i >= n) x.querySelectorAll('button').forEach((y) => y.classList.remove('on'));
        x.classList.toggle('dim', b.dataset.end ? i > n : i > +b.dataset.go);
      });
      b.classList.add('on');
      $('#dtout').textContent = b.dataset.end
        ? 'Result: ' + out[b.dataset.end]
        : `Next: question ${b.dataset.go}.`;
    });
  }

  /* lifecycle cycle */
  {
    const svg = $('#cycle');
    const steps = [
      'Strategy',
      'Intake',
      'Score',
      'Prioritise',
      'Balance',
      'Capacity',
      'Fund',
      'Monitor',
      'Review',
      'Benefits',
    ];
    const draw = () => {
      const w = svg.clientWidth;
      if (!w) return;
      const r = Math.max(60, Math.min(150, w / 2 - 82));
      const nr = r < 100 ? 12 : 16;
      const cx = w / 2,
        cy = r + 44,
        h = 2 * r + 88;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('height', h);
      clear(svg);
      el(
        'title',
        {},
        svg,
        'A loop of ten steps: strategy, intake, scoring, prioritising, balancing, capacity, funding, monitoring, review, benefits, then back to strategy.',
      );
      el('circle', { cx, cy, r, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }, svg);
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i / 10) * 2 * Math.PI;
        const am = a + Math.PI / 10;
        const ax = cx + r * Math.cos(am),
          ay = cy + r * Math.sin(am);
        const t = am + Math.PI / 2;
        const s = 6;
        el(
          'path',
          {
            d: `M${ax + s * Math.cos(t)},${ay + s * Math.sin(t)} L${ax - s * Math.cos(t) + s * Math.cos(am)},${ay - s * Math.sin(t) + s * Math.sin(am)} L${ax - s * Math.cos(t) - s * Math.cos(am)},${ay - s * Math.sin(t) - s * Math.sin(am)} Z`,
            fill: 'var(--ink)',
          },
          svg,
        );
        const x = cx + r * Math.cos(a),
          y = cy + r * Math.sin(a);
        const rep = i === 7 || i === 8;
        el('circle', { cx: x, cy: y, r: nr, fill: rep ? 'var(--red)' : 'var(--ink)' }, svg);
        el(
          'text',
          {
            x,
            y: y + (nr < 16 ? 4 : 5),
            'text-anchor': 'middle',
            'font-weight': 800,
            'font-size': nr < 16 ? 12 : 14,
            fill: rep ? '#fff' : 'var(--bg)',
          },
          svg,
          i + 1,
        );
        const c = Math.cos(a),
          sn = Math.sin(a);
        const lx = cx + (r + nr + 8) * c,
          ly = cy + (r + nr + 8) * sn;
        const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle';
        const dy = sn < -0.5 ? -4 : sn > 0.5 ? 14 : 5;
        el(
          'text',
          { x: lx, y: ly + dy, 'text-anchor': anchor, 'font-size': 14, 'font-weight': 600 },
          svg,
          steps[i],
        );
      }
      if (r >= 100) {
        el(
          'text',
          { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800 },
          svg,
          'Yearly loop',
        );
        el(
          'text',
          { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 13, class: 'm' },
          svg,
          'steps 8 and 9 monthly',
        );
      } else {
        el(
          'text',
          { x: cx, y: cy - 3, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800 },
          svg,
          'Yearly',
        );
        el(
          'text',
          { x: cx, y: cy + 14, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800 },
          svg,
          'loop',
        );
      }
    };
    const roCycle = new ResizeObserver(draw);
    roCycle.observe(svg);
  }

  /* weighted scoring calculator */
  {
    const ins = [0, 1, 2, 3].map((i) => $('#w' + i));
    const outs = [0, 1, 2, 3].map((i) => $('#o' + i));
    const list = $('#calc-list');
    const run = () => {
      const raw = ins.map((x) => +x.value);
      const tot = raw.reduce((a, b) => a + b, 0);
      const w = tot ? raw.map((v) => v / tot) : [0.25, 0.25, 0.25, 0.25];
      outs.forEach((o, i) => (o.textContent = Math.round(w[i] * 100) + '%'));
      const ranked = P.map((p) => ({ p, v: score(p, w) })).sort((a, b) => b.v - a.v);
      list.innerHTML = ranked
        .map(
          (r, i) =>
            `<div class="row"><span>${i + 1}. ${esc(r.p.n)}</span><div class="track"><div class="fill${r.p.hi ? ' r' : ''}">${r.v.toFixed(2)}</div></div></div>`,
        )
        .join('');
      [...list.querySelectorAll('.fill')].forEach((f, i) => (f.style.width = (ranked[i].v / 5) * 100 + '%'));
    };
    ins.forEach((x) => x.addEventListener('input', run));
    const preset = (v) => {
      ins.forEach((x, i) => (x.value = v[i]));
      run();
    };
    $('#w-reset').addEventListener('click', () => preset([7, 5, 4, 4]));
    $('#w-cust').addEventListener('click', () => preset([4, 4, 8, 4]));
    run();
  }

  /* bubble chart: value vs risk */
  {
    const svg = $('#bubble');
    const val = (p) => (p.sc[0] * W0[0] + p.sc[1] * W0[1] + p.sc[2] * W0[2]) / 0.8;
    const draw = () => {
      const w = svg.clientWidth;
      if (!w) return;
      const h = Math.round(Math.max(320, Math.min(440, w * 0.62)));
      const m = { l: 44, r: 12, t: 12, b: 46 };
      const X = (v) => m.l + ((v - 0.5) / 4.9) * (w - m.l - m.r);
      const Y = (v) => h - m.b - ((v - 0.4) / 4.9) * (h - m.t - m.b);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('height', h);
      clear(svg);
      el(
        'title',
        {},
        svg,
        'Bubble chart: eight projects by value (across) and risk (up), bubble size shows cost.',
      );
      for (let i = 1; i <= 5; i++) {
        el('line', { x1: X(i), x2: X(i), y1: m.t, y2: h - m.b, class: 'gl' }, svg);
        el('text', { x: X(i), y: h - m.b + 18, 'text-anchor': 'middle', class: 'm' }, svg, i);
        el('line', { x1: m.l, x2: w - m.r, y1: Y(i), y2: Y(i), class: 'gl' }, svg);
        el('text', { x: m.l - 10, y: Y(i) + 4, 'text-anchor': 'end', class: 'm' }, svg, i);
      }
      el(
        'line',
        { x1: X(3), x2: X(3), y1: m.t, y2: h - m.b, stroke: 'var(--ink)', 'stroke-dasharray': '5 4' },
        svg,
      );
      el(
        'line',
        { x1: m.l, x2: w - m.r, y1: Y(2.5), y2: Y(2.5), stroke: 'var(--ink)', 'stroke-dasharray': '5 4' },
        svg,
      );
      el(
        'text',
        { x: (m.l + w - m.r) / 2, y: h - 6, 'text-anchor': 'middle', 'font-weight': 600 },
        svg,
        'Value (1 low, 5 high) →',
      );
      el(
        'text',
        {
          x: 12,
          y: (m.t + h - m.b) / 2,
          'text-anchor': 'middle',
          'font-weight': 600,
          transform: `rotate(-90 12 ${(m.t + h - m.b) / 2})`,
        },
        svg,
        'Risk →',
      );
      const q = [
        ['White elephants', m.l + 6, m.t + 16, 'start'],
        ['Oysters', w - m.r - 6, m.t + 16, 'end'],
        ['Pearls', w - m.r - 6, h - m.b - 8, 'end'],
      ];
      q.forEach(([t, x, y, a]) =>
        el(
          'text',
          { x, y, 'text-anchor': a, 'font-weight': 800, fill: t === 'Pearls' ? 'var(--red)' : 'var(--mute)' },
          svg,
          t,
        ),
      );
      el(
        'text',
        { x: X(2.92), y: Y(1.75), 'text-anchor': 'end', 'font-weight': 800, fill: 'var(--mute)' },
        svg,
        'Bread and',
      );
      el(
        'text',
        { x: X(2.92), y: Y(1.75) + 16, 'text-anchor': 'end', 'font-weight': 800, fill: 'var(--mute)' },
        svg,
        'butter',
      );
      const k = w < 520 ? 0.75 : 1;
      P.forEach((p) => {
        const v = val(p),
          cx = X(v),
          cy = Y(p.risk),
          r = (6 + Math.sqrt(p.cost / 400) * 16) * k;
        const pearl = v >= 3 && p.risk < 2.5;
        el(
          'circle',
          {
            cx,
            cy,
            r,
            fill: pearl ? 'var(--red)' : 'var(--ink)',
            'fill-opacity': pearl ? 0.9 : 0.22,
            stroke: pearl ? 'var(--red)' : 'var(--ink)',
            'stroke-width': 2,
          },
          svg,
        );
        if (p.lp === 'r') {
          el('text', { x: cx + r + 5, y: cy + 5, 'font-weight': 600 }, svg, p.s);
        } else {
          const tw = p.s.length * 7.4;
          const tx = Math.min(Math.max(cx, m.l + tw / 2 + 2), w - m.r - tw / 2 - 2);
          el('text', { x: tx, y: cy + r + 14, 'text-anchor': 'middle', 'font-weight': 600 }, svg, p.s);
        }
      });
    };
    const roBubble = new ResizeObserver(draw);
    roBubble.observe(svg);
  }

  /* resource heatmap */
  {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const teams = [
      'Developers',
      'Data analysts',
      'Warehouse leads',
      'Finance analysts',
      'Trainers',
      'Project managers',
    ];
    const data = {
      false: [
        [140, 150, 160, 145, 130, 120],
        [90, 120, 170, 150, 95, 80],
        [80, 95, 130, 140, 90, 75],
        [70, 85, 90, 95, 130, 70],
        [60, 75, 140, 150, 90, 50],
        [95, 105, 110, 115, 100, 90],
      ],
      true: [
        [95, 100, 95, 90, 85, 90],
        [90, 95, 100, 95, 85, 80],
        [80, 90, 100, 95, 85, 75],
        [70, 80, 85, 95, 100, 70],
        [60, 75, 95, 100, 85, 60],
        [90, 95, 95, 90, 90, 85],
      ],
    };
    const box = $('#heat');
    toggle('#hm-before', '#hm-after', (v) => {
      const cls = (x) => (x > 100 ? 'hiw' : x > 85 ? 'md' : 'lo');
      box.innerHTML =
        '<div class="h"></div>' +
        months.map((m) => `<div class="h">${m}</div>`).join('') +
        teams
          .map(
            (t, i) =>
              `<div class="rl">${t}</div>` +
              data[v][i].map((x) => `<div class="${cls(x)}">${x}</div>`).join(''),
          )
          .join('');
    });
  }

  /* capacity slider */
  {
    const order = [{ n: 'Driver hours (must do)', fte: 2 }].concat(
      P.map((p) => ({ n: p.s, fte: p.fte, v: score(p, W0) })).sort((a, b) => b.v - a.v),
    );
    const cap = $('#cap');
    const run = () => {
      const c = +cap.value;
      $('#cap-o').textContent = c + ' people';
      let used = 0;
      const rows = order.map((p) => {
        const fits = used + p.fte <= c;
        if (fits) used += p.fte;
        return { p, fits };
      });
      const list = $('#cap-list');
      list.innerHTML = rows
        .map(
          (r) =>
            `<div class="row r3"><span>${esc(r.p.n)}</span><div class="track"><div class="fill${r.fits ? '' : ' r'}">${r.p.fte}</div></div><b${r.fits ? '' : ' class="red"'}>${r.fits ? 'Fits' : 'Waits'}</b></div>`,
        )
        .join('');
      [...list.querySelectorAll('.fill')].forEach(
        (f, i) => (f.style.width = (rows[i].p.fte / 4) * 100 + '%'),
      );
      const wait = rows.filter((r) => !r.fits).map((r) => r.p.n);
      $('#cap-res').innerHTML =
        `<b>${rows.length - wait.length} of ${rows.length}</b> projects fit, using <b>${used} of ${c}</b> people. ` +
        (wait.length ? 'Waiting: ' + esc(wait.join(', ')) + '.' : 'Everything fits.');
    };
    cap.addEventListener('input', run);
    run();
  }

  /* efficient frontier */
  {
    const svg = $('#front');
    const combos = [];
    for (let m = 0; m < 256; m++) {
      let c = 0,
        v = 0;
      P.forEach((p, i) => {
        if (m & (1 << i)) {
          c += p.cost;
          v += p.npv;
        }
      });
      combos.push({ m, c, v });
    }
    const best = (b) =>
      combos
        .filter((x) => x.c <= b)
        .reduce((a, x) => (x.v > a.v || (x.v === a.v && x.c < a.c) ? x : a), { m: 0, c: 0, v: 0 });
    const frontier = [];
    for (let b = 0; b <= 1900; b += 50) frontier.push([b, best(b).v]);
    const bud = $('#bud');
    const draw = () => {
      const w = svg.clientWidth;
      if (!w) return;
      const B = +bud.value;
      const h = Math.round(Math.max(280, Math.min(400, w * 0.55)));
      const m = { l: 50, r: 14, t: 14, b: 48 };
      const X = (v) => m.l + (v / 1900) * (w - m.l - m.r);
      const Y = (v) => h - m.b - (v / 600) * (h - m.t - m.b);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('height', h);
      clear(svg);
      el(
        'title',
        {},
        svg,
        'Every combination of the eight projects by cost and NPV, with the efficient frontier.',
      );
      for (let y = 0; y <= 600; y += 100) {
        el('line', { x1: m.l, x2: w - m.r, y1: Y(y), y2: Y(y), class: 'gl' }, svg);
        el('text', { x: m.l - 8, y: Y(y) + 4, 'text-anchor': 'end', class: 'm' }, svg, y);
      }
      const step = w < 500 ? 500 : 250;
      for (let x = 0; x <= 1900; x += step)
        el('text', { x: X(x), y: h - m.b + 18, 'text-anchor': 'middle', class: 'm' }, svg, x);
      el('line', { x1: m.l, x2: w - m.r, y1: Y(0), y2: Y(0), class: 'ax' }, svg);
      el(
        'text',
        { x: (m.l + w - m.r) / 2, y: h - 8, 'text-anchor': 'middle', 'font-weight': 600 },
        svg,
        'Total cost of the mix ($k)',
      );
      el(
        'text',
        {
          x: 12,
          y: (m.t + h - m.b) / 2,
          'text-anchor': 'middle',
          'font-weight': 600,
          transform: `rotate(-90 12 ${(m.t + h - m.b) / 2})`,
        },
        svg,
        'Total NPV ($k)',
      );
      combos.forEach((x) =>
        el('circle', { cx: X(x.c), cy: Y(x.v), r: 3, fill: 'var(--g1)', 'fill-opacity': 0.55 }, svg),
      );
      let d = '';
      frontier.forEach(([b, v], i) => {
        d += i ? `H${X(b)}V${Y(v)}` : `M${X(b)},${Y(v)}`;
      });
      el('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }, svg);
      el(
        'line',
        {
          x1: X(B),
          x2: X(B),
          y1: m.t,
          y2: h - m.b,
          stroke: 'var(--red)',
          'stroke-width': 2,
          'stroke-dasharray': '6 4',
        },
        svg,
      );
      const bb = best(B);
      el(
        'circle',
        { cx: X(bb.c), cy: Y(bb.v), r: 7, fill: 'var(--red)', stroke: 'var(--bg)', 'stroke-width': 2 },
        svg,
      );
      const lx = X(bb.c),
        right = lx < w * 0.6;
      el(
        'text',
        {
          x: lx + (right ? 12 : -12),
          y: Y(bb.v) + 22,
          'text-anchor': right ? 'start' : 'end',
          'font-weight': 800,
          fill: 'var(--red)',
          class: 'halo',
        },
        svg,
        'NPV ' + k$(bb.v),
      );
      const names = P.filter((p, i) => bb.m & (1 << i)).map((p) => p.n);
      $('#bud-o').textContent = k$(B);
      $('#bud-res').innerHTML =
        `Best mix for ${k$(B)}: <b>${names.length ? esc(names.join(', ')) : 'nothing fits'}</b>. Cost ${k$(bb.c)}, NPV ${k$(bb.v)}.`;
    };
    bud.addEventListener('input', draw);
    const roFront = new ResizeObserver(draw);
    roFront.observe(svg);
  }

  /* 30-60-90 checklist */
  {
    const boxes = $$('#plan input[type=checkbox]');
    const upd = () =>
      ($('#plan-n').textContent = `${boxes.filter((b) => b.checked).length} of ${boxes.length} done`);
    boxes.forEach((b) => b.addEventListener('change', upd));
    upd();
  }
}
