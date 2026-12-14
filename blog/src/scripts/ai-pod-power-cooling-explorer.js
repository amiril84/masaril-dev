import './data-style.js';

{
  const PATHS = ['A', 'B', 'C', 'D'];
  const ROWY = { A: 162, B: 269, C: 376, D: 483 };
  const COLX = { A: 594, B: 611, C: 629, D: 647 };
  const TOPY = { A: 38, B: 55, C: 73, D: 91 };
  const BOTY = { A: 627, B: 609, C: 591, D: 573 };
  const RATING = 850,
    RW = 53.5;
  const PAIRS = ['AB', 'CD', 'AC', 'BD', 'AD', 'BC'];

  /* ---------- build model ---------- */
  const RACKS = [];
  let ci = 0,
    si = 0;
  for (const row of ['T', 'B']) {
    let n = 1;
    for (const gx of [826, 1290]) {
      ['S', 'S', 'C', 'C', 'C', 'C', 'S', 'S'].forEach((k, j) => {
        const pair = k === 'C' ? PAIRS[ci++ % 6] : PAIRS[(si++ + 2) % 6];
        RACKS.push({
          id: row + n,
          num: n++,
          row,
          kind: k,
          x: gx + j * RW,
          y: row === 'T' ? 163 : 377,
          pair: pair.split(''),
        });
      });
    }
  }
  const CDUS = [
    {
      id: 1,
      x: 718,
      y: 163,
      top: true,
      ats: [
        { id: '1a', cx: 727, p: ['A', 'B'] },
        { id: '1b', cx: 781, p: ['C', 'D'] },
      ],
      sx: 772,
      rx: 736,
    },
    {
      id: 2,
      x: 1754,
      y: 163,
      top: true,
      ats: [
        { id: '2a', cx: 1763, p: ['A', 'B'] },
        { id: '2b', cx: 1817, p: ['C', 'D'] },
      ],
      sx: 1807,
      rx: 1772,
    },
    {
      id: 3,
      x: 1754,
      y: 377,
      top: false,
      ats: [
        { id: '3a', cx: 1763, p: ['A', 'B'] },
        { id: '3b', cx: 1817, p: ['C', 'D'] },
      ],
      sx: 1772,
      rx: 1807,
    },
  ];
  const ATS = {};
  CDUS.forEach((c) =>
    c.ats.forEach((a) => {
      a.cdu = c.id;
      ATS[a.id] = a;
    }),
  );
  const rackById = Object.fromEntries(RACKS.map((r) => [r.id, r]));

  /* ---------- svg builder ---------- */
  const svg = document.getElementById('dia');
  let o = '';
  const P = (d, cls, f) => `<path d="${d}" class="${cls}"${f ? ` data-f="${f}"` : ''}/>`;
  const wire = (d, f, thin) => P(d, 'w', f) + P(d, 'fl' + (thin ? ' d' : ''), f);
  const pipe = (d, c, f, thin) => P(d, `pipe ${c}${thin ? ' thin' : ''}`, f) + P(d, 'cfl', f);
  const dot = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="3"/>`;
  const T = (x, y, s, size = 13, w = 500) =>
    `<text x="${x}" y="${y}" data-style="font-size:${size}px;font-weight:${w}">${s}</text>`;
  const G = (id, tip, inner) =>
    `<g class="hit" data-id="${id}" tabindex="0" role="button" aria-label="${tip}"><title>${tip}</title>${inner}</g>`;
  const R = (x, y, w, h, rx = 0) =>
    `<rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;

  o += `<defs><pattern id="hf" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--sheet)"/><rect width="2.4" height="7" fill="var(--fault)"/></pattern>
<pattern id="hd" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--offfill)"/><rect width="1.6" height="7" fill="var(--dead)"/></pattern></defs>`;

  /* cooling loop (drawn first, under everything) */
  let cool = '';
  cool += G(
    'hdr:supply',
    'Coolant supply ring (blue)',
    P('M718,287H1826V331H718Z', 'hl') + pipe('M718,287H1826V331H718Z', 'sup', 'h'),
  );
  cool += G(
    'hdr:return',
    'Coolant return ring (red)',
    P('M691,314H1853V358H691Z', 'hl') + pipe('M1853,358H691V314H1853Z', 'ret', 'h'),
  );
  CDUS.forEach((c) => {
    if (c.top) {
      cool +=
        pipe(`M${c.sx},269V287`, 'sup', `cs:${c.id}`, 1) + pipe(`M${c.rx},314V269`, 'ret', `cs:${c.id}`, 1);
    } else {
      cool +=
        pipe(`M${c.sx},377V331`, 'sup', `cs:${c.id}`, 1) + pipe(`M${c.rx},358V377`, 'ret', `cs:${c.id}`, 1);
    }
  });
  RACKS.filter((r) => r.kind === 'C').forEach((r) => {
    const x = r.x;
    if (r.row === 'T') {
      [8, 14].forEach((d) => (cool += pipe(`M${x + d},269V314`, 'ret', `rs:${r.id}`, 1)));
      [34, 41].forEach((d) => (cool += pipe(`M${x + d},287V269`, 'sup', `rs:${r.id}`, 1)));
    } else {
      [8, 14].forEach((d) => (cool += pipe(`M${x + d},331V377`, 'sup', `rs:${r.id}`, 1)));
      [34, 41].forEach((d) => (cool += pipe(`M${x + d},377V358`, 'ret', `rs:${r.id}`, 1)));
    }
  });
  o += cool;

  /* power: left chains */
  PATHS.forEach((p) => {
    const y = ROWY[p];
    o += wire(`M85,${y + 26}H121V${y + 8}`, `u:${p}`) + wire(`M84,${y - 27}H121V${y - 8}`, `g:${p}`);
    o += wire(`M139,${y}H156`, `ab:${p}`) + wire(`M192,${y + 18}V${y + 35}`, `m:${p}`);
    o += wire(`M228,${y}H272`, `bs:${p}`);
    o += wire(`M272,${y}V${y - 9}H299M371,${y - 9}H398V${y}`, `up:${p}`);
    o += wire(`M272,${y}V${y + 17}H299M371,${y + 17}H398V${y}`, `mb:${p}`);
    o += wire(`M398,${y}H423`, `j:${p}`);
    o += G(`utility:${p}`, `Utility ${p}`, R(13, y + 9, 72, 35) + T(49, y + 31, `Utility ${p}`, 15));
    o += G(
      `gen:${p}`,
      `Generator ${p}`,
      `<circle class="box" cx="67" cy="${y - 27}" r="18"/>` + T(67, y - 29, 'Gen', 13) + T(67, y - 15, p, 13),
    );
    o += G(
      `atc:${p}`,
      `ATC ${p}: automatic transfer control`,
      R(103, y - 9, 36, 18) + T(121, y + 5, 'ATC', 13),
    );
    o += G(`bus:${p}`, `Main Bus ${p}`, R(156, y - 18, 72, 36) + T(192, y + 5, `Main Bus ${p}`, 13));
    o += G(
      `mech:${p}`,
      `Mechanical Load ${p}: cooling plant`,
      R(156, y + 35, 72, 36) + T(192, y + 51, 'Mechanical', 13) + T(192, y + 65, 'Load', 13),
    );
    o += G(`ups:${p}`, `UPS ${p}1`, R(299, y - 18, 72, 18) + T(335, y - 4, `UPS ${p}1`, 14));
    o += G(
      `mbp:${p}`,
      `MBP ${p}1: maintenance bypass`,
      R(299, y + 8, 72, 18) + T(335, y + 22, `MBP ${p}1`, 14),
    );
    o += G(
      `rpp:${p}`,
      `RPP/Busway ${p}1`,
      R(423, y - 18, 72, 36) + T(459, y - 2, 'RPP/Busway', 11) + T(459, y + 11, `${p}1`, 11),
    );
  });

  /* distribution lines (risers + runs) */
  PATHS.forEach((p) => {
    const y = ROWY[p],
      cx = COLX[p];
    const d = `M495,${y}H${cx}M${cx},${y}V${TOPY[p]}H1862M${cx},${y}V${BOTY[p]}H1862`;
    o += G(
      `line:${p}`,
      `Power path ${p} distribution`,
      P(d, 'hl') +
        wire(d, `j:${p}`) +
        dot(cx, y) +
        T(1874, TOPY[p] + 4, p, 13, 700) +
        T(1874, BOTY[p] + 4, p, 13, 700),
    );
  });

  /* drops to racks */
  let drops = '',
    dots = '';
  RACKS.forEach((r) => {
    const offs =
      r.kind === 'C'
        ? [
            [6, 0],
            [13, 0],
            [40, 1],
            [47, 1],
          ]
        : [
            [18, 0],
            [36, 1],
          ];
    offs.forEach(([dx, k]) => {
      const p = r.pair[k],
        x = r.x + dx;
      if (r.row === 'T') {
        drops += wire(`M${x},${TOPY[p]}V163`, `j:${p}`, 1);
        dots += dot(x, TOPY[p]);
      } else {
        drops += wire(`M${x},${BOTY[p]}V484`, `j:${p}`, 1);
        dots += dot(x, BOTY[p]);
      }
    });
  });
  /* ATS + CDU */
  CDUS.forEach((c) => {
    c.ats.forEach((a) => {
      if (c.top) {
        a.p.forEach((p, k) => {
          const x = a.cx + (k ? 9 : -9);
          drops += wire(`M${x},${TOPY[p]}V110`, `j:${p}`, 1);
          dots += dot(x, TOPY[p]);
        });
        drops += wire(`M${a.cx},143V163`, `ao:${a.id}`, 1);
      } else {
        a.p.forEach((p, k) => {
          const x = a.cx + (k ? 9 : -9);
          drops += wire(`M${x},${BOTY[p]}V536`, `j:${p}`, 1);
          dots += dot(x, BOTY[p]);
        });
        drops += wire(`M${a.cx},502V484`, `ao:${a.id}`, 1);
      }
    });
  });
  o += drops + dots;
  CDUS.forEach((c) => {
    c.ats.forEach((a) => {
      const y = c.top ? 110 : 502;
      o += G(
        `ats:${a.id}`,
        `ATS ${a.id.toUpperCase()} for CDU ${c.id}`,
        R(a.cx - 18, y, 36, 33) + T(a.cx, y + 21, 'ATS', 12),
      );
    });
    o += G(
      `cdu:${c.id}`,
      `CDU ${c.id}: 544 kW coolant distribution unit`,
      R(c.x, c.y, 72, 106) +
        T(c.x + 36, c.y + 48, '544 kW', 15) +
        T(c.x + 36, c.y + 66, 'CDU', 15) +
        T(c.x + 36, c.y + 96, `#${c.id}`, 11),
    );
  });
  /* racks */
  RACKS.forEach((r) => {
    const cx = r.x + RW / 2,
      y = r.y;
    let t;
    if (r.kind === 'C')
      t =
        T(cx, y + 20, '127', 14) +
        T(cx, y + 37, 'kW', 14) +
        T(cx, y + 53, 'Liquid:', 10) +
        T(cx, y + 65, '102 kW', 10) +
        T(cx, y + 83, 'Air: 25 kW', 10) +
        T(cx, y + 100, r.pair.join('+'), 10, 700);
    else t = T(cx, y + 50, '14 kW', 14) + T(cx, y + 100, r.pair.join('+'), 10, 700);
    o += G(
      `rack:${r.id}`,
      `${r.kind === 'C' ? 'Compute' : 'Support'} rack ${r.id}, fed by ${r.pair.join(' + ')}`,
      R(r.x, y, RW, r.row === 'T' ? 106 : 107) + t,
    );
  });
  /* summary block */
  o += G(
    'summary:0',
    'Load summary',
    `<rect class="box" x="236" y="540" width="214" height="134" rx="4" data-style="fill:transparent;stroke:transparent"/>` +
      [
        'NVIDIA GB200 NVL72 systems',
        '224 kW Air - Support Racks',
        '400 kW Air - Compute Racks',
        '1632 kW Liquid - Compute Racks',
        '2256 kW Total Load',
        '1632 kW Liquid Load',
        '624 kW Air Load',
      ]
        .map((s, i) => T(343, 562 + i * 16.5, s, 13))
        .join(''),
  );
  svg.innerHTML = o;

  /* ---------- explanations ---------- */
  const EX = {
    overview: {
      t: () => 'The whole picture',
      k: () => 'One 2.26 MW AI pod, the repeatable building block of a 100 MW campus',
      what: () =>
        `<p>This drawing shows one <b>pod</b>: 16 NVIDIA GB200 NVL72 AI racks, 16 networking and storage racks, the electrical system that feeds them, and the liquid loop that cools them. Total IT load is 2,256 kW. A typical bank data-centre rack draws 5–10 kW; one AI rack here draws 127 kW.</p><p>A 100 MW campus is dozens of these pods repeated, plus the big cooling plant, offices and electrical losses (the overhead that PUE measures).</p>`,
      why: () =>
        `<p>AI racks are so dense that the usual recipe breaks. Air alone cannot carry 100+ kW out of one rack, and a power blip can kill a training job that has run for weeks across thousands of GPUs. So the design has two jobs: <b>never let the power drop</b> and <b>never let the heat build up</b>.</p>`,
      how: () =>
        `<p>Read it left to right, like a river.</p><p><b>Left:</b> four independent power paths, A to D. Each has a grid connection (Utility) and a backup Generator, a switch that picks between them (ATC), a main switchboard (Main Bus), a battery system (UPS), and the hall distribution (RPP/Busway).</p><p><b>Right:</b> those four paths become the four lines across the top and bottom. Every rack plugs into <b>two different</b> paths, so losing any one path never turns a rack off.</p><p><b>Middle:</b> the blue and red rectangles are the liquid loop. CDUs push cooler liquid (blue) to the racks; warmer liquid (red) comes back.</p>`,
      conn: () => ['utility:A', 'ups:A', 'line:A', 'rack:T3', 'cdu:1', 'hdr:supply'],
      nums: () => [
        '2,256 kW total IT load',
        '1,632 kW leaves through liquid (72%)',
        '624 kW leaves as hot air (28%)',
        '16 compute racks × 127 kW',
        '16 support racks × 14 kW',
        '3 CDUs × 544 kW = 1,632 kW',
      ],
      tries: ['grid', 'blackout', 'genfail', 'cdu'],
    },
    utility: {
      t: (p) => `Utility ${p} (grid supply)`,
      k: (p) => `The normal, everyday source of power for path ${p}`,
      what: () =>
        `<p>The connection to the public electricity grid (in Indonesia, PLN). It usually arrives at medium voltage, for example 20 kV, and a transformer (not drawn here) steps it down to the low voltage the equipment uses.</p>`,
      why: () =>
        `<p>It is the cheapest, most plentiful energy; the generator is only the backup. Giving each of the four paths its own utility connection means one feeder or transformer problem only hits one path, not the whole pod.</p>`,
      how: (p) =>
        `<p>Power flows continuously from the grid through ATC ${p} into Main Bus ${p}. If the voltage disappears or goes badly out of range, the ATC notices within a second or two and hands over to Generator ${p}.</p>`,
      conn: (p) => [`atc:${p}`, `gen:${p}`, `bus:${p}`],
      tries: ['grid', 'blackout'],
    },
    gen: {
      t: (p) => `Generator ${p}`,
      k: (p) => `Backup power plant for path ${p}. It covers hours, not seconds`,
      what: () =>
        `<p>A large diesel engine turning an alternator, with its own fuel tank, usually in a generator yard outside the hall.</p>`,
      why: () =>
        `<p>The grid will fail eventually: storms, faults, maintenance. UPS batteries last only minutes, so something must make power for hours or days.</p>`,
      how: (p) =>
        `<p>It sits idle but ready, kept warm by heaters and tested regularly under load. When the grid fails it starts automatically and needs roughly 10–15 seconds to reach stable speed and voltage; ATC ${p} then connects it to the main bus. It runs as long as there is fuel. Sites typically keep a day or two on site plus refuelling contracts.</p><p>Generators are a classic weak point: a failed start (starter battery, fuel or control fault) is one of the most common real causes of outages.</p>`,
      conn: (p) => [`atc:${p}`, `utility:${p}`],
      tries: ['grid', 'blackout', 'genfail'],
    },
    atc: {
      t: (p) => `ATC ${p}: automatic transfer control`,
      k: () => 'The automatic switch that chooses grid or generator',
      what: (p) =>
        `<p>Switchgear with two inputs (Utility ${p} and Generator ${p}), one output (Main Bus ${p}), and a controller that watches the grid voltage.</p>`,
      why: () =>
        `<p>Nobody can react fast enough by hand, and a generator must never be connected to the grid by accident; that can damage both and endanger line workers. The ATC makes the switch automatically and safely.</p>`,
      how: () =>
        `<p>Grid fails → the ATC waits a moment to be sure it is not a tiny blip → tells the generator to start → when the generator is stable, it opens the grid breaker and closes the generator breaker. When the grid comes back, it waits until the grid has been stable for a while (often several minutes) before switching back.</p><p>During each switch the bus is briefly dead. That gap is exactly why there is a UPS downstream.</p>`,
      conn: (p) => [`utility:${p}`, `gen:${p}`, `bus:${p}`],
      tries: ['grid', 'blackout'],
    },
    bus: {
      t: (p) => `Main Bus ${p}: main switchboard`,
      k: (p) => `The junction that splits path ${p} between the cooling plant and the IT`,
      what: () =>
        `<p>A switchboard: thick copper bars (busbars) inside metal cabinets, with large circuit breakers on each outgoing feeder.</p>`,
      why: (p) =>
        `<p>It is the one protected place where path ${p}'s power is divided between its two customers: the Mechanical Load (cooling plant) and the IT chain (UPS → busway → racks). Each breaker isolates a fault, so one problem does not take out everything on the bus.</p>`,
      how: (p) =>
        `<p>Power comes in from ATC ${p}. One feeder goes down to Mechanical Load ${p}; the other goes right to UPS ${p}1 (and its maintenance bypass).</p><p>Notice what is <b>not</b> here: no battery protects the mechanical feeder. When the bus blinks during a grid-to-generator transfer, the cooling plant briefly loses power.</p>`,
      conn: (p) => [`atc:${p}`, `mech:${p}`, `ups:${p}`, `mbp:${p}`],
      tries: ['grid', 'blackout'],
    },
    mech: {
      t: (p) => `Mechanical Load ${p}: cooling plant`,
      k: () => 'The machines that throw the pod’s heat outside',
      what: () =>
        `<p>Everything that moves heat out of the building: chillers or dry coolers, cooling towers, facility water pumps, and the air handlers or fan walls that cool the air-cooled part of the load.</p>`,
      why: () =>
        `<p>Every watt the IT uses turns into heat, 2,256 kW of it, non-stop. The CDUs move rack heat into facility water, but this equipment is what actually rejects it to the outdoors. It also removes the 624 kW that still leaves the racks as hot air. Without it, temperatures climb within minutes.</p>`,
      how: () =>
        `<p>It is fed straight from the main bus, not through a UPS, because it is huge and putting it on batteries would be very expensive. So in a grid failure it stops until the generator takes over, and chillers can take several minutes to restart. Designs cover that gap with the water already in the pipes, buffer tanks, or UPS-backed pumps.</p><p class="note">The facility-water pipes between this plant and the CDUs are not drawn on this schematic. The simulation assumes any 3 of the 4 plants can handle the full heat load.</p>`,
      conn: (p) => [`bus:${p}`, 'cdu:1'],
      tries: ['blackout', 'grid'],
    },
    ups: {
      t: (p) => `UPS ${p}1: uninterruptible power supply`,
      k: () => 'The battery bridge: power with zero gap, for seconds to minutes',
      what: () => `<p>A cabinet of power electronics plus a battery bank (today usually lithium-ion).</p>`,
      why: () =>
        `<p>A generator needs 10–15 s to take over, and every transfer blinks the bus. A GPU server loses its work in milliseconds without power, and one crashed node can knock a training job running on thousands of GPUs back to its last checkpoint. The UPS makes sure the racks never see a gap.</p>`,
      how: () =>
        `<p>It works by <b>double conversion</b>: incoming AC is turned into DC (which also keeps the batteries charged), then turned back into clean AC for the load. The battery sits on that DC link all the time, so when the input dies the output does not even flicker. It also filters spikes and sags from the grid.</p><p>The battery typically lasts a few minutes at full load, enough to cover a generator start with margin. If the UPS's own electronics fail, an internal <b>static bypass</b> instantly passes raw power straight through, so the load stays up, but without battery protection.</p>`,
      conn: (p) => [`bus:${p}`, `mbp:${p}`, `rpp:${p}`],
      nums: () => ['Battery in this simulation: about 5 minutes at full load'],
      tries: ['grid', 'genfail', 'upsfault'],
    },
    mbp: {
      t: (p) => `MBP ${p}1: maintenance bypass`,
      k: () => 'A manual detour around the UPS so it can be serviced',
      what: () =>
        `<p>A set of breakers wired in parallel with the UPS. Normally open (unused); it only lights up in the drawing when it is carrying load.</p>`,
      why: () =>
        `<p>UPSs need maintenance: battery replacement, fans, capacitors, firmware. You cannot switch off 16 AI racks every time. The bypass lets technicians take the UPS completely out while the racks stay powered.</p>`,
      how: (p) =>
        `<p>Technicians follow a written switching procedure (a MOP): put the UPS in static bypass, close the MBP breaker, then open the UPS input and output breakers. Interlocks stop anyone switching in the wrong order.</p><p>While on bypass, path ${p} has no battery: if the grid blips, path ${p} goes dark until its generator takes over. That is acceptable only because the other three paths are still fully protected. Being able to maintain any part without shutting down the IT is called <b>concurrent maintainability</b>, the core idea of an Uptime Tier III design.</p>`,
      conn: (p) => [`bus:${p}`, `ups:${p}`, `rpp:${p}`],
      tries: ['upsfault'],
    },
    rpp: {
      t: (p) => `RPP/Busway ${p}1: hall distribution`,
      k: (p) => `The last mile that carries path ${p} out to the racks`,
      what: () =>
        `<p><b>RPP</b> (remote power panel) is a cabinet of breakers near the racks. <b>Busway</b> is an overhead track of enclosed copper bars with plug-in <i>tap-off boxes</i> that drop cables down to each rack.</p>`,
      why: () =>
        `<p>AI halls change constantly as racks are added or swapped. With busway you clip in another tap-off box instead of pulling new cable from the switchboard, and every rack circuit gets its own breaker, so a fault at one rack trips only that rack's breaker.</p>`,
      how: (p) =>
        `<p>In the drawing, the output of RPP/Busway ${p}1 becomes line ${p}: it climbs the vertical riser, then runs along the top row and the bottom row of racks. Every black dot on a line is a tap-off point feeding a rack or a transfer switch.</p>`,
      conn: (p) => [`ups:${p}`, `mbp:${p}`, `line:${p}`],
      tries: ['busway'],
    },
    line: {
      t: (p) => `Power path ${p}: distribution line`,
      k: () => 'One of four independent paths. Every rack picks two',
      what: (p) =>
        `<p>The vertical riser and the two long runs (above the top row and below the bottom row) are path ${p}'s busway inside the hall. Racks fed by path ${p}: <b>${RACKS.filter(
          (r) => r.pair.includes(p),
        )
          .map((r) => r.id)
          .join(', ')}</b>.</p>`,
      why: () =>
        `<p>This is where the clever part of the design lives: <b>distributed redundancy</b>, also called <b>"4-to-make-3"</b>. Every rack is dual-corded and plugs into two different paths (A+B, A+C, B+D and so on). Lose any one path and every rack still has its other cord.</p>`,
      how: (p) =>
        `<p>Normally each path carries about a quarter of the load (~564 kW). If path ${p} dies, its racks draw everything from their other cord, so its load spreads across the other three paths and each rises to about a third (~776 kW here).</p><p>So each path only needs to be built for about a third of the pod, not all of it. Compare <b>2N</b> (two full mirrored systems): 2 × 2,256 kW of capacity, against 4 × 850 kW here, which is about 25% less equipment for the same one-failure protection. In DR terms, it is active-active across four sites, sized so that any three can carry production.</p>`,
      conn: (p) => [
        `rpp:${p}`,
        RACKS.find((r) => r.kind === 'C' && r.pair.includes(p)).id.replace(/^/, 'rack:'),
        'ats:1a',
      ],
      tries: ['busway', 'two', 'genfail'],
    },
    ats: {
      t: (k) => `ATS ${k.toUpperCase()}: transfer switch for CDU ${ATS[k].cdu}`,
      k: () => 'Gives a single-input pump set two possible power sources',
      what: (k) =>
        `<p>A small automatic transfer switch next to the CDU, with two inputs from two different paths (this one: <b>${ATS[k].p.join(' and ')}</b>) and one output to the CDU.</p>`,
      why: () =>
        `<p>Racks have two cords, but a CDU pump set has one power input. If that input died, every rack would lose part of its cooling. The ATS lets it take power from either of two paths. With two ATSs per CDU, one per pump set, each CDU can draw on all four paths.</p>`,
      how: () =>
        `<p>It prefers its first source. If that source disappears, it switches to the other within a fraction of a second while the pumps coast through.</p><p>Because both inputs come from UPS-backed busways, the coolant keeps circulating even during a grid blackout. That matters: GPUs overheat in seconds without flow.</p>`,
      conn: (k) => [`cdu:${ATS[k].cdu}`, ...ATS[k].p.map((p) => `line:${p}`)],
      nums: () => ['Which paths feed each ATS is not shown in the drawing; the pairs here are illustrative'],
      tries: ['genfail', 'busway'],
    },
    cdu: {
      t: (k) => `CDU ${k}: coolant distribution unit (544 kW)`,
      k: () => 'The heart of the liquid loop: pumps and a heat exchanger',
      what: () =>
        `<p>A cabinet with pumps, a plate heat exchanger, filters, valves, sensors and a controller. Each one can move up to 544 kW of heat.</p>`,
      why: () =>
        `<p>The cold plates in the racks have channels finer than a hair and need very clean coolant at a carefully controlled temperature and pressure. Facility water from the cooling plant is dirtier and less stable. The CDU keeps the two loops apart; they touch only through the heat-exchanger plates, like two hands pressed on either side of a window, sharing heat but never mixing.</p>`,
      how: () =>
        `<p>Pumps push coolant into the blue supply ring. It flows into each rack and through cold plates sitting directly on the GPUs, CPUs and switch chips, picks up their heat, and comes back warmer through the red return ring. In the CDU the warm coolant hands its heat to facility water and goes round again. The controller adjusts pump speed and valves to hold supply temperature and pressure steady.</p>`,
      conn: (k) => [
        ...CDUS.find((c) => c.id == k).ats.map((a) => `ats:${a.id}`),
        'hdr:supply',
        'hdr:return',
        'mech:A',
      ],
      nums: () => [
        '3 CDUs × 544 kW = 1,632 kW capacity',
        'Liquid heat load = 1,632 kW',
        'As drawn there is no spare CDU (this is "N"). Lose one and capacity falls to 1,088 kW',
      ],
      tries: ['cdu', 'blackout'],
    },
    rack: {
      t: (k) =>
        `${rackById[k].kind === 'C' ? 'Compute' : 'Support'} rack ${k}${rackById[k].kind === 'C' ? ': NVIDIA GB200 NVL72' : ''}`,
      k: (k) =>
        rackById[k].kind === 'C'
          ? 'A 127 kW AI "super-node": 72 GPUs acting as one'
          : 'The air-cooled racks that let the GPUs talk to each other',
      what: (k) =>
        rackById[k].kind === 'C'
          ? `<p>One rack holding <b>72 Blackwell GPUs and 36 Grace CPUs</b> in 18 compute trays, plus 9 NVLink switch trays. The NVLink switches connect all 72 GPUs so they can share memory and work like one giant GPU. The rack weighs about as much as a car (roughly 1.3–1.4 tonnes).</p>`
          : `<p>Air-cooled racks holding network switches (InfiniBand or Ethernet), storage, and management servers.</p>`,
      why: (k) =>
        rackById[k].kind === 'C'
          ? `<p>Training and running big AI models needs enormous computation with very fast GPU-to-GPU communication. Packing 72 GPUs into one rack keeps the copper links short enough to be fast, and that is exactly why the rack is so dense and so hot.</p>`
          : `<p>NVLink connects GPUs <i>inside</i> one rack. Big jobs span many racks, often many pods. The network switches here carry the constant traffic between racks, and storage feeds training data in and saves checkpoints out.</p>`,
      how: (k) =>
        rackById[k].kind === 'C'
          ? `<p><b>Power:</b> AC from two different paths (${rackById[k].pair.join(' and ')}) enters the rack's power shelves, which convert it to DC for a busbar running up the inside of the rack. One rack needs several cords, which is why it has several drops in the drawing.</p><p><b>Cooling:</b> 102 kW (80%) leaves through liquid; quick-disconnect hoses link the rack's manifold to the blue and red rings. 25 kW still leaves as warm air from power supplies, network cards and other parts, which the room air cooling handles.</p>`
          : `<p>Each draws 14 kW from two paths (${rackById[k].pair.join(' and ')}), like the compute racks, and is cooled by room air: fans pull cool air through and air handlers cool it again. 16 of them make the 224 kW support air load.</p>`,
      conn: (k) => {
        const r = rackById[k];
        return [
          ...r.pair.map((p) => `line:${p}`),
          ...(r.kind === 'C' ? ['hdr:supply', 'hdr:return'] : []),
          r.kind === 'C' ? 'rack:T1' : 'rack:T3',
        ];
      },
      nums: (k) => {
        const r = rackById[k];
        return r.kind === 'C'
          ? ['127 kW total', '102 kW to liquid', '25 kW to air', `Fed by paths ${r.pair.join(' + ')}`]
          : ['14 kW, air-cooled', `Fed by paths ${r.pair.join(' + ')}`];
      },
      tries: (k) => (rackById[k].kind === 'C' ? ['leak', 'cdu', 'two'] : ['net', 'two']),
    },
    hdr_supply: {
      t: () => 'Coolant supply ring (blue)',
      k: () => 'Cooler liquid on its way to the racks',
      what: () =>
        `<p>A loop of pipe (a <i>header</i>) running between the two rows of racks. Blue means coolant travelling <b>to</b> the racks.</p>`,
      why: () =>
        `<p>All CDUs push into one shared ring, and all racks draw from it, so no rack depends on one particular CDU. If a CDU stops, every rack gets a little less cooling instead of a few racks getting none.</p>`,
      how: () =>
        `<p>CDUs inject coolant into the ring; each compute rack takes its share through a supply hose with a quick-disconnect coupling and an isolation valve. Valves along the ring let technicians shut one section for repair while the rest keeps flowing. Leak-detection cable usually runs along the pipes and under the racks.</p>`,
      conn: () => ['cdu:1', 'cdu:2', 'cdu:3', 'hdr:return', 'rack:T3'],
      tries: ['cdu', 'leak'],
    },
    hdr_return: {
      t: () => 'Coolant return ring (red)',
      k: () => 'Warmer liquid carrying the heat back to the CDUs',
      what: () =>
        `<p>Red means coolant coming back <b>from</b> the racks, carrying their heat. "Hot" is relative: these loops run at temperatures that feel warm to the hand, not scalding.</p>`,
      why: () =>
        `<p>It closes the loop: heat collected at the GPUs has to get back to the CDUs' heat exchangers.</p>`,
      how: () =>
        `<p>Warm coolant leaves each rack through its return hose, joins the ring, and enters the CDUs, which pass the heat on to facility water. The temperature difference between supply and return, multiplied by the flow, equals the heat being moved, so operators watch both.</p>`,
      conn: () => ['cdu:1', 'cdu:2', 'cdu:3', 'hdr:supply', 'rack:T3'],
      tries: ['cdu', 'blackout'],
    },
    summary: {
      t: () => 'Load summary',
      k: () => 'How the 2,256 kW adds up',
      what: () =>
        `<p>224 kW of air from support racks (16 × 14) + 400 kW of air from compute racks (16 × 25) + 1,632 kW of liquid from compute racks (16 × 102) = <b>2,256 kW</b>.</p>`,
      why: () =>
        `<p>Every part is sized from these numbers: the four power paths must carry 2,256 kW even with one path lost, the CDUs must take 1,632 kW, and the room air cooling must take 624 kW.</p>`,
      how: () =>
        `<p>Notice the split: 72% of the heat leaves through liquid. That is the big shift AI brought. Older data centres were almost 100% air-cooled.</p>`,
      conn: () => ['rack:T3', 'rack:T1', 'cdu:1'],
      tries: ['cdu'],
    },
  };

  /* ---------- scenarios ---------- */
  const all = (v) => Object.fromEntries(PATHS.map((p) => [p, v]));
  const SC = {
    grid: {
      n: 'Grid outage on path A',
      d: 'The grid drops on one path; the generator takes over.',
      lesson:
        'UPS, generator and ATC work as a relay team: the UPS covers the first seconds, the generator covers hours, and the ATC makes the handover. The racks never notice.',
      steps: [
        {
          t: 'Before',
          h: 'Normal operation',
          x: 'All four paths run on grid power. Each carries about a quarter of the pod (~564 kW).',
          f: 'utility:A',
        },
        {
          t: 'T+0 s',
          h: 'Utility A drops',
          x: 'A grid fault cuts Utility A. UPS A1 switches to battery with zero gap (orange flow), so every rack keeps running. ATC A sees the voltage vanish and tells Generator A to start. Mechanical Load A loses power because it is not behind a UPS.',
          s: {
            util: { A: 0 },
            atc: { A: 'none' },
            gen: { A: 'starting' },
            ups: { A: 'battery' },
            batt: { A: 97 },
            mech: { A: 'off' },
          },
          f: 'ups:A',
        },
        {
          t: 'T+12 s',
          h: 'Generator A takes over',
          x: 'Generator A is up to speed and stable, so ATC A connects it to Main Bus A. UPS A1 goes back to normal and starts recharging. The cooling plant on path A begins restarting; the other three plants carry the heat meanwhile.',
          s: {
            gen: { A: 'on' },
            atc: { A: 'gen' },
            ups: { A: 'normal' },
            batt: { A: 93 },
            mech: { A: 'restarting' },
          },
          f: 'atc:A',
        },
        {
          t: 'T+5 min',
          h: 'Cooling plant A back',
          x: 'Path A is fully on generator. Operations get an alarm and contact the utility. Fuel level and generator health now matter.',
          s: { mech: { A: 'on' }, batt: { A: 100 } },
          f: 'mech:A',
        },
        {
          t: 'T+2 h',
          h: 'Grid returns and the switch goes back',
          x: 'Utility A returns. ATC A waits until the grid has been stable for a while, then transfers back (the UPS covers the brief gap). Generator A runs unloaded for a few minutes to cool down, then stops.',
          s: { util: { A: 1 }, atc: { A: 'util' }, gen: { A: 'standby' } },
          f: 'gen:A',
        },
      ],
    },
    blackout: {
      n: 'Total grid blackout',
      d: 'All four utilities fail at once.',
      lesson:
        'In a blackout the power side is well protected; the real danger is heat. The UPS keeps the electricity perfect, but nothing removes heat while the chillers restart. Keeping CDU pumps on UPS power and storing some cold (water mass, buffer tanks) buys those minutes.',
      steps: [
        {
          t: 'Before',
          h: 'Normal operation',
          x: 'All four paths on grid, cooling plants running.',
          f: 'overview:0',
        },
        {
          t: 'T+0 s',
          h: 'Whole grid down',
          x: 'All four UPSs go to battery at the same moment; the racks see no gap. All four cooling plants stop because they are not on UPS. The CDU pumps keep running (they are fed through the transfer switches from UPS-backed busways), so coolant keeps moving, but nothing is removing its heat. The loop starts warming.',
          s: {
            util: all(0),
            atc: all('none'),
            gen: all('starting'),
            ups: all('battery'),
            batt: all(97),
            mech: all('off'),
          },
          f: 'ups:A',
        },
        {
          t: 'T+12 s',
          h: 'All four generators on',
          x: 'Generators take over through the ATCs and the UPSs recharge. The cooling plants now have power but chillers need minutes to restart. Coolant is still warming. Large sites restart chillers in a staggered order so they do not overload the generators.',
          s: { gen: all('on'), atc: all('gen'), ups: all('normal'), batt: all(92), mech: all('restarting') },
          f: 'mech:A',
        },
        {
          t: 'T+3 min',
          h: 'Half the cooling back',
          x: 'Plants A and B are running again: heat removal is 1,088 kW against 1,632 kW of heat. If coolant gets too warm, the GPUs slow themselves down to protect the chips.',
          s: { mech: { A: 'on', B: 'on' }, batt: all(100) },
          f: 'hdr:supply',
        },
        {
          t: 'T+6 min',
          h: 'Stable on generators',
          x: 'All cooling is back. The pod now runs on diesel; fuel on site (often a day or two) plus refuelling contracts set how long it can last.',
          s: { mech: all('on') },
          f: 'gen:A',
        },
      ],
    },
    genfail: {
      n: 'Generator A fails to start',
      d: 'Grid lost and the backup does not come.',
      lesson:
        'This is "4-to-make-3" working: one whole path died and nothing went down. But redundancy is now spent. One more failure would take racks offline, so operators stop all risky work, try a manual generator start, and bring in a portable generator.',
      steps: [
        { t: 'Before', h: 'Normal operation', x: 'All paths on grid.', f: 'gen:A' },
        {
          t: 'T+0 s',
          h: 'Utility A drops',
          x: 'UPS A1 goes to battery and Generator A is told to start.',
          s: {
            util: { A: 0 },
            atc: { A: 'none' },
            gen: { A: 'starting' },
            ups: { A: 'battery' },
            batt: { A: 97 },
            mech: { A: 'off' },
          },
          f: 'ups:A',
        },
        {
          t: 'T+30 s',
          h: 'Generator A fails',
          x: 'Generator A does not start: a flat starter battery, a fuel problem or a control fault, the classic causes. UPS A1 is still holding the load, but the clock is running: about 5 minutes of battery.',
          s: { gen: { A: 'failed' }, batt: { A: 88 } },
          f: 'gen:A',
        },
        {
          t: 'T+5 min',
          h: 'Battery exhausted: path A goes dark',
          x: 'UPS A1 runs out and path A loses power everywhere. Every rack has a second cord on B, C or D, so all keep running; their power shelves simply draw everything from the other cord. The CDU transfer switches fed by A flip to B in a fraction of a second.',
          s: { ups: { A: 'depleted' }, batt: { A: 0 } },
          f: 'line:A',
        },
        {
          t: 'T+6 min',
          h: 'Look at the meters',
          x: 'Paths B, C and D now each carry about a third of the pod (~776 kW) instead of a quarter. That is close to their rating, as designed. Racks fed by A are now on one cord (yellow).',
          f: 'line:B',
        },
      ],
    },
    upsfault: {
      n: 'UPS B1 internal fault',
      d: 'The UPS breaks; bypass keeps the load up.',
      lesson:
        'Maintenance windows are when redundancy is thinnest. While a UPS is bypassed, its path has no battery, so a normal grid blip becomes a path outage. The design survives because the other three paths are untouched. This is why work is scheduled carefully and why the grid conditions are checked before switching.',
      steps: [
        { t: 'Before', h: 'Normal operation', x: 'UPS B1 online.', f: 'ups:B' },
        {
          t: 'T+0 s',
          h: 'UPS B1 fails, static bypass',
          x: 'An internal fault in UPS B1. It instantly flips to its built-in static bypass, so the racks keep their power, but it is raw grid power with no battery behind it (dashed outline).',
          s: { ups: { B: 'bypass' } },
          f: 'ups:B',
        },
        {
          t: 'T+20 min',
          h: 'Switched to maintenance bypass',
          x: 'Technicians follow the switching procedure: close MBP B1, then isolate UPS B1 so it can be repaired safely. Power now flows around it through MBP B1.',
          s: { ups: { B: 'maint' } },
          f: 'mbp:B',
        },
        {
          t: 'T+40 min',
          h: 'Bad luck: grid blip on path B',
          x: 'Utility B drops during the repair. With no battery in the way, path B goes dark until Generator B is ready. Racks on B ride through on their other cord.',
          s: { util: { B: 0 }, atc: { B: 'none' }, gen: { B: 'starting' }, mech: { B: 'off' } },
          f: 'line:B',
        },
        {
          t: 'T+40 min 12 s',
          h: 'Generator B restores path B',
          x: 'Generator B is on line and path B is powered again, still through the maintenance bypass.',
          s: { gen: { B: 'on' }, atc: { B: 'gen' }, mech: { B: 'restarting' } },
          f: 'gen:B',
        },
        {
          t: 'T+3 h',
          h: 'Repaired and back to normal',
          x: 'UPS B1 is repaired and switched back in, the grid is stable, and Generator B stands down.',
          s: {
            ups: { B: 'normal' },
            util: { B: 1 },
            atc: { B: 'util' },
            gen: { B: 'standby' },
            mech: { B: 'on' },
          },
          f: 'ups:B',
        },
      ],
    },
    busway: {
      n: 'Short circuit on busway C',
      d: 'A fault downstream of the UPS kills path C instantly.',
      lesson:
        'A UPS cannot help with a fault downstream of it. Protection here comes from the second cord on every rack. That only works if the four paths are physically separated (different routes, trays and rooms), so one fire or flood cannot hit two paths.',
      steps: [
        { t: 'Before', h: 'Normal operation', x: 'Path C carries ~564 kW.', f: 'rpp:C' },
        {
          t: 'T+0 s',
          h: 'Busway C faults',
          x: 'A damaged tap-off box or a loose joint overheating causes a short circuit on busway C. The upstream breaker trips within milliseconds to protect people and equipment, and path C is dead everywhere.',
          s: { rppFault: { C: 1 } },
          f: 'rpp:C',
        },
        {
          t: 'T+1 s',
          h: 'Racks ride through',
          x: 'Every rack with a C cord keeps running on its other cord. Dual-corded power shelves share the load between cords, so there is no switchover gap. The CDU transfer switches fed by C flip to D.',
          f: 'line:C',
        },
        {
          t: 'T+4 h',
          h: 'Repaired',
          x: 'Electricians find the fault (thermal cameras help), repair it, test, and re-energise path C.',
          s: { rppFault: { C: 0 } },
          f: 'line:C',
        },
      ],
    },
    two: {
      n: 'Two paths lost (beyond design)',
      d: 'What happens when a second failure arrives.',
      lesson:
        'The design guarantees survival of one failure, not two. With two paths gone, racks fed by exactly that pair go dark and the survivors are overloaded. Capping GPU power buys time; the deeper lesson is to keep planned maintenance short and never stack it on top of known risk.',
      steps: [
        { t: 'Before', h: 'Normal operation', x: 'Four healthy paths.', f: 'overview:0' },
        {
          t: 'Day 1, 09:00',
          h: 'Path A out for planned work',
          x: 'Path A is switched off for planned maintenance. Every rack runs on its other cord. B, C and D carry the whole pod.',
          s: { rppFault: { A: 1 } },
          f: 'line:A',
        },
        {
          t: 'Day 1, 10:15',
          h: 'Busway B faults',
          x: 'A second, unplanned failure on path B. The five racks fed only by A+B (look for "A+B" under the rack) lose both cords and go dark. Every other rack now hangs on C and D, which are pushed above their 850 kW rating (red bars). Their breakers will trip if nothing changes.',
          s: { rppFault: { B: 1 } },
          f: 'line:C',
        },
        {
          t: 'Day 1, 10:16',
          h: 'Emergency power cap',
          x: 'Operators (or automation) cap GPU power through the management software. The GPUs run slower but draw about 40% less. C and D drop back under their rating, and the remaining racks stay up.',
          s: { cap: 0.6 },
          f: 'line:D',
        },
      ],
    },
    cdu: {
      n: 'One CDU fails',
      d: 'Liquid cooling capacity drops by a third.',
      lesson:
        'In this drawing, 3 × 544 kW is exactly the 1,632 kW liquid load, so the CDU layer has no spare (N). Many designs add one extra CDU (N+1) or use CDUs with redundant pumps so a single failure does not slow the whole pod.',
      steps: [
        {
          t: 'Before',
          h: 'Normal operation',
          x: '3 CDUs, 1,632 kW of capacity for 1,632 kW of heat.',
          f: 'cdu:2',
        },
        {
          t: 'T+0 s',
          h: 'CDU 2 stops',
          x: 'CDU 2 trips on a pump and controller fault. Thanks to the shared ring, every rack still gets coolant, just less heat is removed overall: 1,088 kW of capacity against 1,632 kW of heat. Coolant temperature starts climbing.',
          s: { cdu: { 2: 'failed' } },
          f: 'cdu:2',
        },
        {
          t: 'T+1 min',
          h: 'GPUs throttle',
          x: 'Chips reach their temperature limits and slow down (lower clock speed means less heat). With power capped at about two-thirds, heat falls under the remaining capacity. Nothing crashes, but every AI job in the pod runs slower.',
          s: { cap: 0.66 },
          f: 'rack:T4',
        },
        {
          t: 'T+3 h',
          h: 'CDU repaired',
          x: 'CDU 2 is repaired and restarted; the power cap is lifted.',
          s: { cdu: { 2: 'ok' }, cap: 1 },
          f: 'cdu:2',
        },
      ],
    },
    leak: {
      n: 'Coolant leak at rack T4',
      d: 'Detect, isolate, contain.',
      lesson:
        'Liquid cooling is safe when leaks are detected and isolated fast. The power and cooling damage is contained to one rack, but the AI "blast radius" is bigger: one job spans many racks, so one rack down can stall the whole job.',
      steps: [
        { t: 'Before', h: 'Normal operation', x: 'All 16 compute racks running.', f: 'rack:T4' },
        {
          t: 'T+0 s',
          h: 'Leak detected',
          x: 'A leak sensor under rack T4 detects coolant, for example a weeping quick-disconnect fitting.',
          s: { rack: { T4: 'alarm' } },
          f: 'rack:T4',
        },
        {
          t: 'T+5 s',
          h: 'Rack isolated',
          x: "The control system closes T4's isolation valves and powers the rack down. The other 15 compute racks keep running, and the liquid loop now carries 102 kW less heat.",
          s: { rack: { T4: 'leak' } },
          f: 'rack:T4',
        },
        {
          t: 'T+10 min',
          h: 'The job feels it',
          x: 'Even though 15 racks are fine, a big training job spread across all 16 stops. It restarts from its last checkpoint on the remaining racks, or waits for the repair.',
          f: 'rack:T5',
        },
      ],
    },
    net: {
      n: 'Network switch failure',
      d: 'Power and cooling fine, AI still stops.',
      lesson:
        'Power and cooling are necessary but not sufficient. AI training is tightly synchronised: GPUs constantly wait for each other, so losing the network between racks can idle thousands of healthy GPUs.',
      steps: [
        {
          t: 'Before',
          h: 'Normal operation',
          x: 'Support racks carry the network between compute racks.',
          f: 'rack:T7',
        },
        {
          t: 'T+0 s',
          h: 'Switch in rack T7 fails',
          x: 'A network switch in support rack T7 fails. Power and cooling are perfect, but compute racks that relied on that switch can no longer exchange data at full speed.',
          s: { rack: { T7: 'net' } },
          f: 'rack:T7',
        },
        {
          t: 'T+30 s',
          h: 'GPUs wait',
          x: 'Training steps need every GPU to share results before moving on. The job hangs, then the scheduler restarts it from the last checkpoint, routing around the failed switch.',
          f: 'rack:T3',
        },
        {
          t: 'T+2 h',
          h: 'Switch replaced',
          x: 'The failed switch is swapped and the network is healthy again.',
          s: { rack: { T7: '' } },
          f: 'rack:T7',
        },
      ],
    },
  };

  /* ---------- state ---------- */
  const S0 = () => ({
    util: all(1),
    gen: all('standby'),
    atc: all('util'),
    ups: all('normal'),
    batt: all(100),
    mech: all('on'),
    cdu: { 1: 'ok', 2: 'ok', 3: 'ok' },
    rack: {},
    busFault: {},
    rppFault: {},
    cap: 1,
  });
  let S = S0(),
    cur = null,
    step = 0,
    timer = null,
    selId = 'overview:0';
  const apply = (st, pt) => {
    for (const k in pt) {
      if (typeof pt[k] === 'object') st[k] = { ...st[k], ...pt[k] };
      else st[k] = pt[k];
    }
    return st;
  };

  function derive(S) {
    const D = { bus: {}, live: {}, load: { A: 0, B: 0, C: 0, D: 0 }, rk: {}, ats: {}, cdu: {} };
    PATHS.forEach((p) => {
      D.bus[p] =
        !S.busFault[p] && ((S.util[p] && S.atc[p] === 'util') || (S.gen[p] === 'on' && S.atc[p] === 'gen'));
      const u = S.ups[p];
      D.live[p] =
        !S.rppFault[p] &&
        ((u === 'battery' && S.batt[p] > 0) || (D.bus[p] && ['normal', 'bypass', 'maint'].includes(u)));
    });
    let heat = 0;
    RACKS.forEach((r) => {
      const st = S.rack[r.id] || '',
        off = st === 'leak' || st === 'off';
      const live = r.pair.filter((p) => D.live[p]),
        run = !off && live.length > 0;
      const kw = r.kind === 'C' ? 127 * S.cap : 14;
      if (run) {
        live.forEach((p) => (D.load[p] += kw / live.length));
        if (r.kind === 'C') heat += 102 * S.cap;
      }
      D.rk[r.id] = { run, cords: live.length, st };
    });
    Object.values(ATS).forEach((a) => (D.ats[a.id] = a.p.find((p) => D.live[p]) || null));
    let ncdu = 0;
    CDUS.forEach((c) => {
      D.cdu[c.id] = S.cdu[c.id] === 'ok' && c.ats.some((a) => D.ats[a.id]);
      if (D.cdu[c.id]) ncdu++;
    });
    D.ncdu = ncdu;
    const plants = PATHS.filter((p) => S.mech[p] === 'on' && D.bus[p]).length;
    D.fac = Math.min(1, plants / 3);
    D.plants = plants;
    D.heat = heat;
    D.cap = ncdu * 544 * D.fac;
    D.warm = heat > D.cap + 1;
    return D;
  }

  /* ---------- render ---------- */
  function setCls(el, cls) {
    el.classList.remove(
      's-off',
      's-fault',
      's-warn',
      's-batt',
      's-live',
      's-down',
      's-single',
      's-warm',
      's-starting',
    );
    if (cls) cls.split(' ').forEach((c) => el.classList.add('s-' + c));
  }
  function render() {
    const D = derive(S);
    svg.querySelectorAll('[data-f]').forEach((el) => {
      const [k, v] = el.dataset.f.split(':');
      let on = false,
        b = false;
      switch (k) {
        case 'u':
          on = !!S.util[v];
          break;
        case 'g':
          on = S.gen[v] === 'on';
          break;
        case 'ab':
        case 'm':
        case 'bs':
          on = D.bus[v];
          break;
        case 'up':
          on = D.live[v] && ['normal', 'battery', 'bypass'].includes(S.ups[v]);
          b = S.ups[v] === 'battery';
          break;
        case 'mb':
          on = D.live[v] && S.ups[v] === 'maint';
          break;
        case 'j':
          on = D.live[v];
          b = S.ups[v] === 'battery';
          break;
        case 'ao':
          on = !!D.ats[v];
          b = on && S.ups[D.ats[v]] === 'battery';
          break;
        case 'h':
          on = D.ncdu > 0;
          break;
        case 'cs':
          on = D.cdu[v];
          break;
        case 'rs':
          on = D.ncdu > 0 && D.rk[v].run;
          break;
      }
      el.classList.toggle('off', !on);
      el.classList.toggle('batt', on && b);
    });
    const st = (id, c) => {
      const el = svg.querySelector(`[data-id="${id}"]`);
      if (el) setCls(el, c);
    };
    PATHS.forEach((p) => {
      st(`utility:${p}`, S.util[p] ? '' : 'fault');
      st(`gen:${p}`, { on: 'live', starting: 'starting warn', failed: 'fault', standby: '' }[S.gen[p]]);
      st(`atc:${p}`, S.atc[p] === 'none' ? 'warn' : S.atc[p] === 'gen' ? 'live' : '');
      st(`bus:${p}`, S.busFault[p] ? 'fault' : D.bus[p] ? '' : 'off');
      st(`mech:${p}`, !D.bus[p] || S.mech[p] === 'off' ? 'off' : S.mech[p] === 'restarting' ? 'warn' : '');
      st(
        `ups:${p}`,
        { normal: D.bus[p] ? '' : 'off', battery: 'batt', bypass: 'warn', maint: 'off', depleted: 'fault' }[
          S.ups[p]
        ],
      );
      st(`mbp:${p}`, S.ups[p] === 'maint' && D.live[p] ? 'live' : '');
      st(`rpp:${p}`, S.rppFault[p] ? 'fault' : D.live[p] ? (S.ups[p] === 'battery' ? 'batt' : '') : 'off');
    });
    Object.keys(ATS).forEach((k) => st(`ats:${k}`, D.ats[k] ? '' : 'off'));
    CDUS.forEach((c) => st(`cdu:${c.id}`, S.cdu[c.id] !== 'ok' ? 'fault' : D.cdu[c.id] ? '' : 'off'));
    RACKS.forEach((r) => {
      const x = D.rk[r.id];
      let c = '';
      if (['alarm', 'leak', 'net'].includes(x.st)) c = 'fault';
      else if (!x.run) c = 'down';
      else if (r.kind === 'C' && (D.warm || S.cap < 1)) c = 'warm';
      else if (x.cords === 1) c = 'single';
      st(`rack:${r.id}`, c);
    });
    renderMeters(D);
    renderExplain(D);
  }
  function srcText(p, D) {
    if (S.rppFault[p]) return 'Fault: no power';
    if (!D.live[p]) return S.ups[p] === 'depleted' ? 'Battery empty: dead' : 'No power';
    if (S.ups[p] === 'battery') return `On battery ${S.batt[p]}%`;
    const src = S.atc[p] === 'gen' ? 'Generator' : 'Grid';
    if (S.ups[p] === 'bypass') return src + ', UPS bypassed';
    if (S.ups[p] === 'maint') return src + ', via MBP';
    return src;
  }
  function renderMeters(D) {
    let h = '';
    PATHS.forEach((p) => {
      const kw = D.load[p],
        pc = (kw / RATING) * 100;
      const cls = pc > 100 ? 'over' : S.ups[p] === 'battery' && D.live[p] ? 'batt' : '';
      h += `<div class="mrow"><span class="lab">${p}</span><div class="bar" title="Path ${p} load"><b class="${cls}" data-style="width:${Math.min(100, pc)}%"></b></div><span class="val">${Math.round(kw)} kW · ${Math.round(pc)}%${pc > 100 ? ' <b data-style="color:var(--fault)">over</b>' : ''}<span class="sub">${srcText(p, D)}</span></span></div>`;
    });
    const cp = D.cap ? Math.min(100, (D.heat / D.cap) * 100) : 100;
    h += `<div class="mrow"><span class="lab" data-style="font-size:15px">Heat</span><div class="bar" title="Liquid heat produced versus heat the CDUs and plants can remove"><b class="${D.warm ? 'over' : 'cool'}" data-style="width:${cp}%"></b></div><span class="val">${Math.round(D.heat)} kW heat<span class="sub">${D.warm ? `Can remove only ${Math.round(D.cap)} kW: warming` : `Can remove ${Math.round(D.cap)} kW`}</span></span></div>`;
    const comp = RACKS.filter((r) => r.kind === 'C'),
      sup = RACKS.filter((r) => r.kind === 'S');
    const run = (a) => a.filter((r) => D.rk[r.id].run).length,
      one = RACKS.filter((r) => D.rk[r.id].run && D.rk[r.id].cords === 1).length;
    h += `<div class="kv"><span>Compute racks running</span><span>${run(comp)} / 16</span><span>Support racks running</span><span>${run(sup)} / 16</span><span>Racks on only one cord</span><span>${one}</span><span>CDUs running</span><span>${D.ncdu} / 3</span><span>Cooling plants running</span><span>${D.plants} / 4</span><span>GPU power cap</span><span>${S.cap < 1 ? Math.round(S.cap * 100) + '%' : 'None'}</span></div>`;
    document.getElementById('meters').innerHTML = h;
  }
  function liveStatus(type, k, D) {
    switch (type) {
      case 'utility':
        return S.util[k] ? ['Live', ''] : ['Lost', 'bad'];
      case 'gen':
        return {
          standby: ['Standby, ready', ''],
          starting: ['Starting…', 'bad'],
          on: ['Running, carrying path ' + k, ''],
          failed: ['Failed to start', 'bad'],
        }[S.gen[k]];
      case 'atc':
        return S.atc[k] === 'util'
          ? ['Connected to grid', '']
          : S.atc[k] === 'gen'
            ? ['Connected to generator', '']
            : ['Transferring: bus dead', 'bad'];
      case 'bus':
        return D.bus[k] ? ['Energised', ''] : ['De-energised', 'bad'];
      case 'mech':
        return !D.bus[k] || S.mech[k] === 'off'
          ? ['Stopped (no power)', 'bad']
          : S.mech[k] === 'restarting'
            ? ['Restarting…', 'bad']
            : ['Running', ''];
      case 'ups':
        return {
          normal: [D.bus[k] ? 'Online, battery full' : 'No input', ''],
          battery: [`On battery: ${S.batt[k]}% left`, 'bad'],
          bypass: ['Static bypass: no battery protection', 'bad'],
          maint: ['Isolated for maintenance', 'bad'],
          depleted: ['Battery exhausted: output dead', 'bad'],
        }[S.ups[k]];
      case 'mbp':
        return S.ups[k] === 'maint' ? ['Closed: carrying the load', 'bad'] : ['Open: idle (normal)', ''];
      case 'rpp':
      case 'line':
        return D.live[k]
          ? [
              `Live, ${Math.round(D.load[k])} kW (${Math.round((D.load[k] / RATING) * 100)}% of rating)`,
              D.load[k] > RATING ? 'bad' : '',
            ]
          : ['No power', 'bad'];
      case 'ats':
        return D.ats[k]
          ? [`Feeding CDU from path ${D.ats[k]}`, D.ats[k] !== ATS[k].p[0] ? 'bad' : '']
          : ['No source available', 'bad'];
      case 'cdu':
        return S.cdu[k] !== 'ok' ? ['Failed', 'bad'] : D.cdu[k] ? ['Running', ''] : ['No power', 'bad'];
      case 'rack': {
        const x = D.rk[k];
        if (x.st === 'alarm') return ['Leak alarm', 'bad'];
        if (x.st === 'leak') return ['Isolated and powered down', 'bad'];
        if (x.st === 'net') return ['Switch failed', 'bad'];
        if (!x.run) return ['Off: no power', 'bad'];
        const r = rackById[k];
        if (r.kind === 'C' && (D.warm || S.cap < 1)) return ['Running slowed (heat / power cap)', 'bad'];
        return x.cords === 2 ? ['Running on both cords', ''] : ['Running on one cord only', 'bad'];
      }
      case 'hdr':
        return D.ncdu
          ? [D.warm ? 'Flowing, but warming' : 'Flowing', D.warm ? 'bad' : '']
          : ['No flow', 'bad'];
    }
    return null;
  }
  const nameOf = (id) => {
    const [t, k] = id.split(':');
    return {
      utility: `Utility ${k}`,
      gen: `Generator ${k}`,
      atc: `ATC ${k}`,
      bus: `Main Bus ${k}`,
      mech: `Mechanical ${k}`,
      ups: `UPS ${k}1`,
      mbp: `MBP ${k}1`,
      rpp: `RPP/Busway ${k}1`,
      line: `Path ${k} line`,
      ats: `ATS ${k?.toUpperCase()}`,
      cdu: `CDU ${k}`,
      rack: `Rack ${k}`,
      hdr: k === 'supply' ? 'Supply ring' : 'Return ring',
      overview: 'Whole picture',
      summary: 'Load summary',
    }[t];
  };
  function renderExplain(D) {
    const [type, k] = selId.split(':');
    const e = EX[type === 'hdr' ? 'hdr_' + k : type];
    if (!e) return;
    const ls = liveStatus(type, k, D);
    const conn = e.conn(k) || [];
    const nums = e.nums ? e.nums(k) : [];
    const tries = typeof e.tries === 'function' ? e.tries(k) : e.tries || [];
    document.getElementById('ex').innerHTML =
      `<h2>${e.t(k)}</h2><p class="kick">${e.k(k)}</p>${ls ? `<span class="status ${ls[1]}">Now: ${ls[0]}</span>` : ''}
  <h3>What it is</h3>${e.what(k)}<h3>Why we need it</h3>${e.why(k)}<h3>How it works</h3>${e.how(k)}
  ${nums.length ? `<h3>In this drawing</h3><ul class="nums">${nums.map((n) => `<li>${n}</li>`).join('')}</ul>` : ''}
  <h3>How it connects</h3><div class="chips">${conn.map((c) => `<button class="chip" data-go="${c}">${nameOf(c)}</button>`).join('')}</div>
  ${tries.length ? `<h3>See it fail</h3><div class="chips">${tries.map((s) => `<button class="chip fail" data-run="${s}">${SC[s].n}</button>`).join('')}</div>` : ''}
  ${type !== 'overview' ? `<p data-style="margin-top:16px"><button class="chip" data-go="overview:0">Back to the whole picture</button></p>` : ''}`;
    svg.querySelectorAll('.sel,.rel').forEach((g) => g.classList.remove('sel', 'rel'));
    svg.querySelector(`[data-id="${selId}"]`)?.classList.add('sel');
    conn.forEach((c) => svg.querySelector(`[data-id="${c}"]`)?.classList.add('rel'));
  }
  function select(id, scroll) {
    selId = id;
    render();
    if (scroll) document.getElementById('ex').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- scenario player ---------- */
  document.getElementById('scenList').innerHTML = Object.entries(SC)
    .map(([k, s]) => `<button data-run="${k}"><b>${s.n}</b><span>${s.d}</span></button>`)
    .join('');
  function goStep(i) {
    const sc = SC[cur];
    step = Math.max(0, Math.min(sc.steps.length - 1, i));
    S = S0();
    for (let j = 0; j <= step; j++) if (sc.steps[j].s) apply(S, sc.steps[j].s);
    const s = sc.steps[step];
    document.getElementById('pName').textContent = `${sc.n} · step ${step + 1} of ${sc.steps.length}`;
    document.getElementById('pClock').textContent = s.t;
    document.getElementById('pHead').textContent = s.h;
    document.getElementById('pText').textContent = s.x;
    const L = document.getElementById('pLesson');
    L.hidden = step < sc.steps.length - 1;
    L.innerHTML = `<b>The lesson:</b> ${sc.lesson}`;
    document.getElementById('bPrev').disabled = step === 0;
    document.getElementById('bNext').disabled = step === sc.steps.length - 1;
    if (s.f) selId = s.f;
    render();
  }
  function run(k) {
    stop();
    cur = k;
    document.getElementById('scenList').hidden = true;
    document.getElementById('player').hidden = false;
    goStep(0);
    document.getElementById('player').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    document.getElementById('bPlay').textContent = 'Auto-play';
  }
  function exit() {
    stop();
    cur = null;
    S = S0();
    document.getElementById('scenList').hidden = false;
    document.getElementById('player').hidden = true;
    render();
  }
  document.getElementById('bNext').onclick = () => {
    stop();
    goStep(step + 1);
  };
  document.getElementById('bPrev').onclick = () => {
    stop();
    goStep(step - 1);
  };
  document.getElementById('bExit').onclick = exit;
  document.getElementById('bPlay').onclick = () => {
    if (timer) {
      stop();
      return;
    }
    document.getElementById('bPlay').textContent = 'Pause';
    timer = setInterval(() => {
      if (step >= SC[cur].steps.length - 1) {
        stop();
        return;
      }
      goStep(step + 1);
    }, 7000);
  };

  /* ---------- events ---------- */
  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-id]');
    if (g) select(g.dataset.id, innerWidth < 900);
  });
  svg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const g = e.target.closest('[data-id]');
      if (g) {
        e.preventDefault();
        select(g.dataset.id, true);
      }
    }
  });
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      select(go.dataset.go);
      return;
    }
    const r = e.target.closest('[data-run]');
    if (r) run(r.dataset.run);
  });
  let zl = 0;
  const zs = ['1080px', '1900px', '2700px'];
  document.getElementById('zin').onclick = () => {
    zl = Math.min(2, zl + 1);
    svg.style.minWidth = zs[zl];
  };
  document.getElementById('zfit').onclick = () => {
    zl = 0;
    svg.style.minWidth = zs[0];
  };
  select('overview:0');
}
