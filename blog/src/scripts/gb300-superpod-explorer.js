/* eslint-disable */
/*
 * GB300 SuperPOD Explorer: interactive drawing, failure simulator and workload traffic.
 * Ported from the author's single-file page. The site's CSP blocks style="" attributes, so the
 * markup below uses data-style and this observer applies it through the CSSOM (which CSP allows).
 */
const applyDataStyle = (root) => {
  const els = root.querySelectorAll ? root.querySelectorAll('[data-style]') : [];
  for (const el of els) {
    el.style.cssText = el.getAttribute('data-style');
    el.removeAttribute('data-style');
  }
};
new MutationObserver((records) => {
  for (const r of records)
    for (const n of r.addedNodes)
      if (n.nodeType === 1) {
        if (n.hasAttribute('data-style')) {
          n.style.cssText = n.getAttribute('data-style');
          n.removeAttribute('data-style');
        }
        applyDataStyle(n);
      }
}).observe(document.documentElement, { childList: true, subtree: true });
{
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- main drawing: nodes ---------- */
  const N = {
    spine1: { x: 470, y: 28, w: 170, h: 42, t: 'SU01-SPINE-01', k: 'spine', kind: 'sw' },
    spine2: { x: 760, y: 28, w: 170, h: 42, t: 'SU16-SPINE-26', k: 'spine', kind: 'sw' },
    edge: { x: 1040, y: 12, w: 180, h: 74, t: 'Customer Edge|Network', k: 'edge', kind: 'cloud' },
    cleaf1: { x: 40, y: 170, w: 120, h: 36, t: 'SU1-CLEAF-01', k: 'cleaf', kind: 'sw' },
    cleaf2: { x: 175, y: 170, w: 120, h: 36, t: 'SU1-CLEAF-02', k: 'cleaf', kind: 'sw' },
    cleaf3: { x: 310, y: 170, w: 120, h: 36, t: 'SU1-CLEAF-03', k: 'cleaf', kind: 'sw' },
    cleaf4: { x: 445, y: 170, w: 120, h: 36, t: 'SU1-CLEAF-04', k: 'cleaf', kind: 'sw' },
    sleaf1: { x: 600, y: 170, w: 112, h: 36, t: 'SU01-SLEAF-0', k: 'sleaf', kind: 'sw' },
    sleaf2: { x: 722, y: 170, w: 112, h: 36, t: 'SU16-SLEAF-8', k: 'sleaf', kind: 'sw' },
    bleaf1: { x: 868, y: 170, w: 112, h: 36, t: 'SU1-BLEAF-1', k: 'bleaf', kind: 'sw' },
    bleaf2: { x: 992, y: 170, w: 112, h: 36, t: 'SU1-BLEAF-2', k: 'bleaf', kind: 'sw' },
    oob1: { x: 1140, y: 170, w: 124, h: 36, t: 'SU1-OOBSPINE-1', k: 'oobspine', kind: 'sw' },
    oob2: { x: 1272, y: 170, w: 124, h: 36, t: 'SU1-OOBSPINE-2', k: 'oobspine', kind: 'sw' },
    hps: { x: 635, y: 300, w: 160, h: 98, t: 'High Performance Storage', k: 'hps', kind: 'stor' },
    mgmt: { x: 850, y: 362, w: 110, h: 54, t: 'Management Nodes', k: 'mgmt', kind: 'srv' },
    nfs: { x: 1000, y: 300, w: 110, h: 52, t: 'NFS Storage', k: 'nfs', kind: 'nas' },
    ufm: { x: 850, y: 480, w: 110, h: 46, t: 'C-UFM-1 / C-UFM-2', k: 'ufm', kind: 'ufm' },
    sn2201: { x: 1150, y: 300, w: 120, h: 104, t: 'Out-of-Band SN2201', k: 'sn2201', kind: 'oobsw' },
    oobdev: { x: 1296, y: 280, w: 100, h: 128, t: 'PDUs, iDRAC,|iLO, BF3,|COMe', k: 'oobdev', kind: 'cloud' },
    custoob: { x: 1252, y: 476, w: 144, h: 84, t: 'Customer OOB|Network', k: 'custoob', kind: 'cloud' },
  };
  for (let i = 1; i <= 8; i++)
    N['r' + i] = { x: 40 + (i - 1) * 67, y: 298, w: 58, h: 250, t: 'Rack ' + i, k: 'rack', kind: 'rack' };
  const cx = (n) => n.x + n.w / 2,
    cy = (n) => n.y + n.h / 2;

  /* ---------- links ---------- */
  const L = [],
    LM = {};
  const add = (a, b, ty, via) => L.push({ a, b, ty, via });
  for (const l of ['cleaf1', 'cleaf2', 'cleaf3', 'cleaf4', 'bleaf1', 'bleaf2'])
    for (const s of ['spine1', 'spine2']) add(l, s, 'g400');
  for (const l of ['sleaf1', 'sleaf2']) for (const s of ['spine1', 'spine2']) add(l, s, 'o3');
  for (const l of ['oob1', 'oob2']) for (const s of ['spine1', 'spine2']) add(l, s, 'gd');
  for (let i = 1; i <= 8; i++)
    (i <= 4 ? ['cleaf1', 'cleaf2'] : ['cleaf3', 'cleaf4']).forEach((c) => add('r' + i, c, 'gr'));
  add('sleaf1', 'hps', 'dr');
  add('sleaf2', 'hps', 'dr');
  add('bleaf1', 'edge', 'k2');
  add('bleaf2', 'edge', 'k2');
  add('bleaf1', 'mgmt', 'gr');
  add('bleaf2', 'mgmt', 'gr');
  add('bleaf1', 'nfs', 'dr');
  add('bleaf2', 'nfs', 'dr');
  add('ufm', 'bleaf1', 'gr', [
    [834, 503],
    [834, 250],
  ]);
  add('ufm', 'bleaf2', 'gr', [
    [978, 503],
    [978, 250],
  ]);
  add('oob1', 'sn2201', 'b1');
  add('oob2', 'sn2201', 'b1');
  add('sn2201', 'oobdev', 'lg');
  add('sn2201', 'custoob', 'k2', [
    [1279, 370],
    [1279, 470],
  ]);
  const LT = {
    g400: ['c-g', 2],
    o3: ['c-o', 4.5],
    gd: ['c-g', 1.8, '8 6'],
    gr: ['c-gr', 2.4],
    dr: ['c-k', 1.6, '6 4'],
    k2: ['c-k', 2.2],
    b1: ['c-b', 2.2],
    lg: ['c-lg', 3.5],
  };
  function anchor(n, p, vert) {
    const dx = p[0] - cx(n),
      dy = p[1] - cy(n);
    if (vert || n.kind === 'sw' || n.kind === 'rack' || Math.abs(dy) > Math.abs(dx) * 0.35) {
      const off = Math.max(-n.w / 2 + 8, Math.min(n.w / 2 - 8, dx * 0.12));
      return [cx(n) + off, dy < 0 ? n.y : n.y + n.h];
    }
    return [dx < 0 ? n.x : n.x + n.w, cy(n)];
  }
  for (const l of L) {
    const A = N[l.a],
      B = N[l.b],
      v = l.via || [];
    const pa = anchor(A, v[0] || [cx(B), cy(B)]),
      pb = anchor(B, v.length ? v[v.length - 1] : [cx(A), cy(A)]);
    l.pts = [pa, ...v, pb];
    LM[l.a + '|' + l.b] = l;
  }
  const linkOf = (a, b) => LM[a + '|' + b] || LM[b + '|' + a];
  const linkPts = (a, b) => {
    const l = LM[a + '|' + b];
    if (l) return l.pts;
    const r = LM[b + '|' + a];
    return r
      ? [...r.pts].reverse()
      : [
          [cx(N[a]), cy(N[a])],
          [cx(N[b]), cy(N[b])],
        ];
  };
  const idsPts = (ids) => {
    let o = [];
    for (let i = 0; i < ids.length - 1; i++) o = o.concat(linkPts(ids[i], ids[i + 1]));
    return o;
  };

  /* ---------- draw main svg ---------- */
  function cloudSVG(n) {
    const m = Math.min(n.w, n.h),
      C = [
        [0.24, 0.62, 0.3],
        [0.44, 0.36, 0.36],
        [0.7, 0.38, 0.32],
        [0.82, 0.64, 0.3],
        [0.52, 0.7, 0.32],
        [0.3, 0.4, 0.26],
      ];
    const circ = (cls) =>
      C.map(
        ([a, b, r]) =>
          `<circle class="${cls}" cx="${n.x + a * n.w}" cy="${n.y + b * n.h}" r="${r * m * (n.h > n.w ? 1.25 : 1)}"/>`,
      ).join('');
    const lines = n.t.split('|'),
      lh = 14;
    return (
      circ('cl-o') +
      circ('cl-f') +
      lines
        .map(
          (s, i) =>
            `<text class="lb cl-t" x="${cx(n)}" y="${cy(n) + (i - (lines.length - 1) / 2) * lh + 2}" data-style="font-size:12.5px">${s}</text>`,
        )
        .join('')
    );
  }
  function nodeSVG(id, n) {
    let a = '',
      lab = '',
      hh = n.h;
    const X = n.x,
      Y = n.y,
      W = n.w,
      H = n.h;
    if (n.kind === 'sw')
      a = `<rect class="body" x="${X}" y="${Y}" width="${W}" height="${H}" rx="3"/><rect x="${X + 8}" y="${Y + H - 8}" width="${W - 16}" height="4" fill="url(#pp)"/><text class="lb" x="${cx(n)}" y="${Y + H / 2 - 2}">${n.t}</text>`;
    else if (n.kind === 'rack') {
      a = `<use href="#rk" x="${X}" y="${Y}" width="${W}" height="${H}"/>`;
      lab = `<text class="sm" x="${cx(n)}" y="${Y + H + 17}">${n.t}</text>`;
      hh = H + 22;
    } else if (n.kind === 'stor') {
      for (let i = 0; i < 5; i++)
        a += `<rect class="dev" x="${X + 12}" y="${Y + i * 19.5}" width="${W - 24}" height="16" rx="1.5"/><circle class="led" cx="${X + W - 22}" cy="${Y + i * 19.5 + 8}" r="2.4"/><rect x="${X + 20}" y="${Y + i * 19.5 + 6}" width="${W - 60}" height="4" fill="url(#pp)"/>`;
      lab = `<text class="sm" x="${cx(n)}" y="${Y + H + 18}" data-style="font-weight:600;fill:var(--ink)!important">${n.t}</text>`;
      hh = H + 24;
    } else if (n.kind === 'srv' || n.kind === 'nas') {
      const k = n.kind === 'srv' ? 2 : 2;
      for (let i = 0; i < k; i++)
        a += `<rect class="dev" x="${X}" y="${Y + i * 28}" width="${W}" height="24" rx="2"/><circle class="led" cx="${X + W - 12}" cy="${Y + i * 28 + 12}" r="2.4"/><rect x="${X + 10}" y="${Y + i * 28 + 10}" width="${W - 36}" height="4" fill="url(#pp)"/>`;
      lab = `<text class="sm" x="${cx(n)}" y="${Y + H + 18}" data-style="font-weight:600;fill:var(--ink)!important">${n.t}</text>`;
      hh = H + 24;
    } else if (n.kind === 'ufm') {
      ['C-UFM-1', 'C-UFM-2'].forEach(
        (s, i) =>
          (a += `<rect class="dev" x="${X}" y="${Y + i * 24}" width="${W}" height="20" rx="2"/><text class="lb" x="${cx(n)}" y="${Y + i * 24 + 11}" data-style="font-size:12px">${s}</text>`),
      );
      lab = `<text class="sm" x="${cx(n)}" y="${Y + H + 18}" data-style="font-weight:600;fill:var(--ink)!important">UFM pair</text>`;
      hh = H + 24;
    } else if (n.kind === 'oobsw') {
      for (let i = 0; i < 6; i++)
        a += `<rect class="dev" x="${X}" y="${Y + i * 17.5}" width="${W}" height="14" rx="1.5"/><rect x="${X + 8}" y="${Y + i * 17.5 + 5}" width="${W - 16}" height="4" fill="url(#pp)"/>`;
      lab = `<text class="sm" x="${cx(n)}" y="${Y + H + 18}" data-style="font-weight:600;fill:var(--ink)!important">${n.t}</text>`;
      hh = H + 24;
    } else if (n.kind === 'cloud') a = cloudSVG(n);
    const p = n.kind === 'cloud' ? 2 : 6;
    return `<g class="node" data-id="${id}" data-k="${n.k}" tabindex="0" role="button" aria-label="${n.t.replace(/\|/g, ' ')}"><rect class="hl" x="${X - p}" y="${Y - p}" width="${W + 2 * p}" height="${hh + 2 * p}" rx="6"/><g class="art">${a}</g>${lab}<g class="xm"><line x1="${cx(n) - 16}" y1="${cy(n) - 16}" x2="${cx(n) + 16}" y2="${cy(n) + 16}"/><line x1="${cx(n) + 16}" y1="${cy(n) - 16}" x2="${cx(n) - 16}" y2="${cy(n) + 16}"/></g></g>`;
  }
  function buildNet() {
    let rk = '<symbol id="rk" viewBox="0 0 58 250"><rect class="rk-b" width="58" height="250" rx="2"/>';
    for (let i = 0; i < 10; i++)
      rk += `<rect class="rk-t" x="5" y="${9 + i * 9.6}" width="48" height="6.6"/>`;
    for (let j = 0; j < 9; j++)
      rk += `<rect class="rk-s" x="5" y="${108 + j * 8.4}" width="48" height="5.4"/>`;
    for (let i = 0; i < 8; i++)
      rk += `<rect class="rk-t" x="5" y="${186 + i * 7.6}" width="48" height="5.2"/>`;
    rk += '</symbol>';
    let s = `<defs>${rk}<pattern id="pp" width="7" height="4" patternUnits="userSpaceOnUse"><rect class="pp" width="4.5" height="4"/></pattern></defs>`;
    s += `<rect class="su-b" x="4" y="276" width="570" height="350" data-style="opacity:.45"/><rect class="su-b" x="12" y="268" width="570" height="350" data-style="opacity:.7"/>`;
    s += `<text class="ann" x="8" y="645">SU #16</text>`;
    s += `<g class="node" data-id="su" data-k="su" tabindex="0" role="button" aria-label="Scalable unit"><rect class="hl" x="20" y="260" width="570" height="350" rx="4"/><rect class="su-b" x="20" y="260" width="570" height="350" data-style="stroke-dasharray:none"/><text class="lb" x="58" y="596" data-style="font-size:14px">SU #1</text><text class="sm" x="305" y="596">8 × GB300 NVL72 racks = 576 GPUs</text></g>`;
    s += `<text class="ann" x="16" y="628">SU #8</text>`;
    s +=
      '<g id="links">' +
      L.map((l, i) => {
        const [c, w, d] = LT[l.ty];
        const dd = l.pts.map((p, j) => (j ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
        return `<g class="link" data-i="${i}" data-ty="${l.ty}"><path class="v ${c}" d="${dd}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/><path class="hit" d="${dd}"/></g>`;
      }).join('') +
      '</g>';
    s += `<text class="cap" x="302" y="232">Compute leaves (BlueField-3 port 1 / port 2)</text><text class="cap" x="717" y="232">Storage leaves</text><text class="cap" x="986" y="232">Management / border leaves</text><text class="cap" x="1268" y="232">OOB aggregator spines</text>`;
    s += `<text class="ann" x="466" y="92" text-anchor="end">97@400GbE</text><text class="ann" x="44" y="160">24@400GbE uplinks</text><text class="ann" x="600" y="160">80@400GbE</text><text class="ann" x="872" y="160">24@400GbE</text><text class="lb" x="700" y="50" data-style="font-size:20px">…</text>`;
    s += Object.entries(N)
      .map(([id, n]) => nodeSVG(id, n))
      .join('');
    s += `<text class="ann" x="1268" y="98" data-style="font-size:11.5px">*OOB either to uplink</text><text class="ann" x="1268" y="112" data-style="font-size:11.5px">or to aggregator</text>`;
    s += '<g id="fx1"></g>';
    $('#net').innerHTML = s;
  }

  /* ---------- content: components ---------- */
  const INFO = {
    spine: {
      k: 'Network core',
      t: 'Spine switches',
      what: `The top layer of this network. In the drawing they're named <b>SU01-SPINE-01 … SU16-SPINE-26</b>: one shared spine layer that grows as you add scalable units, up to 16. They are NVIDIA Spectrum-4 SN5600 Ethernet switches (64 ports of 800 Gb/s, each splittable into two 400 Gb/s ports).`,
      why: `A leaf switch on its own only connects what's plugged into it. Spines let any rack reach any storage, any management server or the outside world in exactly two switch hops (leaf → spine → leaf), so the delay is the same whether things sit next to each other or across the hall.`,
      how: `Spines never connect to servers, only to leaves, and every leaf connects to every spine. That gives many equally good paths, and the switches spread flows across all of them (ECMP). Adding a spine adds bandwidth; losing one only removes a slice. The "97@400GbE" label in the drawing annotates the number of 400 GbE links on a spine.`,
      conn: [
        ['cleaf', '1 × 400 Gb/s links from every compute leaf'],
        ['sleaf', 'Fatter 3 × 400 Gb/s bundles from the storage leaves'],
        ['bleaf', 'Links to the management/border leaves (the way out to the customer)'],
        ['oobspine', 'Optional uplinks carrying out-of-band traffic'],
      ],
      ana: `Highway interchanges. Local roads (leaves) never connect directly to each other; they all feed into the same set of interchanges, so every trip has the same shape.`,
      exam: `Leaf-spine is also called a Clos or fat-tree topology. Key idea: every leaf connects to every spine, and any-to-any traffic takes two hops.`,
    },
    cleaf: {
      k: 'Leaf switches · one group of four per SU',
      t: 'Compute leaves (CLEAF-01 … 04)',
      what: `The four switches sitting directly above the GB300 racks in each scalable unit. They connect to the <b>BlueField-3 DPU</b> in every compute tray, which is each tray's door to storage, management and users.`,
      why: `A compute tray needs a road to storage (to read training data and save checkpoints), to management (to be booted, monitored and updated) and to users. The compute leaf is that tray's on-ramp.<br><br><b>Important:</b> this is <i>not</i> the network GPUs use to talk to each other during training. That's NVLink inside the rack plus a separate compute fabric. See the Rack &amp; NVLink and GPU fabric tabs.`,
      how: `Each compute tray's BlueField-3 has two 400 Gb/s ports. Port 1 goes to one leaf of a pair and port 2 to the other ("to BF Port2" in the drawing). Both are active at the same time (EVPN multihoming), so a tray gets up to 800 Gb/s and keeps working if one leaf fails. Upstream, the drawing labels each leaf's spine uplinks as 24@400GbE. The GPU-facing side is deliberately a bit oversubscribed (NVIDIA's GB200 version of this design uses about 5:3) because not every tray hits storage at full speed at once.`,
      conn: [
        ['rack', '2 × 400 Gb/s per tray: BlueField port 1 to one leaf, port 2 to its partner'],
        ['spine', '1 × 400 Gb/s uplinks to every spine'],
        ['su', 'Four per scalable unit'],
      ],
      ana: `The two entrance gates of a housing block. Two of them, so one closed gate doesn't trap anybody inside.`,
      exam: `BlueField-3 DPUs handle north-south traffic (storage, management, users). ConnectX-8 SuperNICs handle east-west GPU-to-GPU traffic.`,
    },
    rack: {
      k: 'Compute · 8 per SU',
      t: 'GB300 NVL72 rack',
      what: `One liquid-cooled rack that behaves like one giant GPU: <b>72 Blackwell Ultra GPUs and 36 Grace CPUs</b> in <b>18 compute trays</b> (4 GPUs + 2 CPUs each), tied together by <b>9 NVLink switch trays</b>.`,
      why: `Large AI models don't fit on one GPU. Inside the rack, all 72 GPUs are linked by NVLink at 1.8 TB/s per GPU, so they can split one model between them almost as if it were one chip.`,
      how: `Every compute tray has four kinds of connection:<br>• <b>NVLink</b> to the other 71 GPUs in the rack (not drawn here).<br>• <b>4 × ConnectX-8 SuperNICs</b>, 800 Gb/s each, one per GPU, to GPUs in other racks over the compute fabric (also not drawn here).<br>• <b>1 × BlueField-3 DPU</b>, 2 × 400 Gb/s, to the compute leaves on this drawing.<br>• A <b>1 GbE BMC port</b> to the out-of-band SN2201 switch.<br>The rack draws well over 100 kW, which is why it's liquid-cooled.`,
      conn: [
        ['cleaf', 'BlueField-3 ports to the compute leaf pair'],
        ['sn2201', 'BMC, BlueField BMC, NVLink switch management and power shelves on 1 GbE'],
        ['su', '8 racks make one scalable unit'],
      ],
      ana: `A factory building with 72 workers at one shared table (NVLink), a private express tunnel to the other buildings (ConnectX-8 compute fabric), and doors to the warehouse and the office (BlueField-3).`,
      exam: `NVL72 = one NVLink domain of 72 GPUs. 18 compute trays + 9 NVLink switch trays per rack. 8 racks = 1 SU = 576 GPUs.`,
    },
    su: {
      k: 'Building block',
      t: 'Scalable Unit (SU)',
      what: `The repeating building block of a SuperPOD. Here, one SU = <b>8 GB300 NVL72 racks</b> (8 × 72 = <b>576 GPUs</b>) plus the four compute leaves above them. The faded boxes behind it (SU #8, SU #16) mean "repeat this block": up to 16 SUs, about 9,216 GPUs.`,
      why: `Building with identical blocks keeps a huge system manageable: every SU is cabled, tested and performs the same way. NVIDIA even recommends installing a full SU's switches and cables when some racks are missing, so traffic routing stays even.`,
      how: `Each SU has its own compute leaves. Everything an SU needs from outside (storage, management, users) goes up through those leaves into the spine layer that all SUs share.`,
      conn: [
        ['cleaf', "Its four leaves are the SU's on-ramp to this network"],
        ['spine', 'Shared by every SU'],
      ],
      ana: `One apartment block in a housing estate. You don't redesign each block; you repeat the plan and connect it to the same main roads.`,
      exam: `Remember: 1 rack = 72 GPUs; 1 SU = 8 racks = 576 GPUs.`,
    },
    sleaf: {
      k: 'Leaf switches · shared',
      t: 'Storage leaves (SLEAF)',
      what: `A dedicated pair of leaf switches where the high-performance storage system plugs in. Named SU01-SLEAF-0 … SU16-SLEAF-8 because the set grows with the number of SUs, and the whole SuperPOD shares them.`,
      why: `Training reads huge datasets and regularly saves checkpoints that can be terabytes each. Giving storage its own leaves, with extra-wide uplinks, keeps that flood from colliding with everything else.`,
      how: `Each storage leaf connects to the spines with 3 × 400 Gb/s bundles (orange), thicker than other leaves, because storage traffic from every rack converges here. The storage side is designed to be non-blocking (no bottleneck). Storage traffic runs in its own virtual network (VXLAN) using RoCE (RDMA over Ethernet) with congestion control and adaptive routing, so it stays fast and lossless. The drawing labels these switches 80@400GbE.`,
      conn: [
        ['spine', '3 × 400 Gb/s bundles to every spine'],
        ['hps', 'High-speed optics (at least 100G DR1) to the storage appliances'],
      ],
      ana: `The loading dock of a warehouse, with extra-wide roads straight to the highway.`,
      exam: `Storage traffic uses RDMA (RoCE on Ethernet), and GPUs can read straight into their memory with GPUDirect Storage.`,
    },
    hps: {
      k: 'Storage',
      t: 'High Performance Storage',
      what: `A parallel file system appliance from a certified storage partner (such as DDN, VAST Data, WEKA, NetApp, Pure Storage or IBM). It holds training datasets, model checkpoints and model weights for inference.`,
      why: `Thousands of GPUs read and write at the same time. If storage is slow, very expensive GPUs sit idle waiting. Its job is to feed the GPUs fast enough that they never starve.`,
      how: `Files are split into pieces spread across many storage servers, so they all serve data in parallel. With GPUDirect Storage, data travels over RDMA straight into GPU memory, skipping the CPU. Connected to the storage leaves with high-speed optics: "varies, at least 100G DR1" (dashed lines), depending on the vendor.`,
      conn: [
        ['sleaf', 'Its only connection to the cluster'],
        ['rack', 'Reached by every compute tray via BlueField-3 → compute leaf → spine → storage leaf'],
      ],
      ana: `The warehouse. The factory can only work as fast as the warehouse can deliver materials and take finished goods.`,
      exam: `Know the difference: high-performance parallel storage (datasets, checkpoints) vs NFS (home directories, small files).`,
    },
    bleaf: {
      k: 'Leaf switches',
      t: 'Management / border leaves (BLEAF-1, BLEAF-2)',
      what: `Labelled "Management Leaf" in the drawing. This pair is where the cluster's office plugs in: management nodes, NFS home storage and the UFM appliances. It's also where the cluster meets the <b>customer's own network</b>, which is most likely why it's called BLEAF ("border leaf").`,
      why: `The cluster needs one controlled doorway to the outside world (users, the internet, corporate data), and a place for the systems that run the cluster.`,
      how: `It talks to the customer edge using eBGP routing over at least 2 × 100 GbE (DR1 single-mode optics), announcing routes for the in-band, out-of-band and building management networks. Inside, traffic is split into separate virtual networks (EVPN-VXLAN): storage, in-band, OOB and uplink, so user traffic can't wander into the management plane. The drawing labels its spine uplinks 24@400GbE.`,
      conn: [
        ['edge', '2 × 100 Gb/s to the customer edge'],
        ['mgmt', '2 × 400 Gb/s, bonded'],
        ['nfs', 'High-speed optics'],
        ['ufm', 'UFM appliances'],
        ['spine', '1 × 400 Gb/s to every spine'],
      ],
      ana: `The reception desk and back office of the factory: visitors come in here, and the planners work here.`,
      exam: `In-band management (provisioning, user access, NFS) runs on the high-speed Ethernet. Out-of-band management (BMCs, PDUs) runs on a separate 1 GbE network.`,
    },
    edge: {
      k: 'Outside the SuperPOD',
      t: 'Customer Edge Network',
      what: `The customer's own data-center or corporate network: routers, firewalls and the internet. It's not part of NVIDIA's design, but the SuperPOD has to plug into it.`,
      why: `Users log in, upload datasets and call inference APIs through here. Without it, the cluster is an island.`,
      how: `The border leaves peer with the customer's routers over eBGP and exchange routes, using at least 2 × 100 Gb/s links (black lines). That's tiny compared with the internal fabric, which is fine for logins and API calls but a real limit when importing huge datasets.`,
      conn: [['bleaf', '2 × 100 Gb/s from each border leaf']],
      ana: `The public road outside the factory gate.`,
      exam: `Inference traffic is north-south and comes in through the edge; training traffic is mostly east-west inside the cluster.`,
    },
    mgmt: {
      k: 'Control plane',
      t: 'Management nodes',
      what: `Ordinary x86 servers that run the cluster rather than the AI: NVIDIA Mission Control / Base Command Manager, the job scheduler (Slurm or Run:ai), monitoring, and login nodes for users.`,
      why: `Someone has to install software on 144 compute trays per SU, decide which job runs on which GPUs, watch for failures and let users in. That's the control plane.`,
      how: `They provision compute trays over the network (network boot), schedule jobs, collect telemetry and health checks, and host user logins. They are deployed in pairs for high availability, and connected with bonded 2 × 400 Gb/s links.`,
      conn: [
        ['bleaf', '2 × 400 Gb/s, bonded across both leaves'],
        ['nfs', 'Serve and use home directories'],
        ['sn2201', 'Their own BMCs are on the OOB network too'],
      ],
      ana: `The factory's planning office: decides who works on what and keeps the records, but doesn't do the heavy lifting.`,
      exam: `Know the tools: Base Command Manager / Mission Control for cluster management, Slurm for scheduling, DCGM for GPU health monitoring.`,
    },
    nfs: {
      k: 'Storage',
      t: 'NFS storage',
      what: `A simpler, slower shared file server for users' home directories, scripts, configuration files and other small files.`,
      why: `Users constantly edit small files. Keeping that on NFS stops it competing with the multi-terabyte checkpoint streams on the high-performance storage, and keeps home directories reachable even when compute trays are busy.`,
      how: `Standard NFS over the in-band network, connected to the management leaves with high-speed optics (dashed lines).`,
      conn: [
        ['bleaf', 'High-speed optics to both management leaves'],
        ['mgmt', 'Management and login nodes mount it'],
      ],
      ana: `The office filing cabinet, as opposed to the warehouse.`,
      exam: `Home directories on NFS; datasets and checkpoints on high-performance parallel storage.`,
    },
    ufm: {
      k: 'Fabric management',
      t: 'C-UFM-1 / C-UFM-2 (Unified Fabric Manager)',
      what: `A redundant pair of NVIDIA UFM appliances. UFM manages an <b>InfiniBand</b> compute fabric (Quantum-X800), the GPU-to-GPU network between racks, which isn't drawn here. The "C" most likely stands for compute.`,
      why: `An InfiniBand fabric needs a Subnet Manager that calculates the route for every switch, plus constant health monitoring of tens of thousands of cables.`,
      how: `UFM runs and monitors the Subnet Manager, collects telemetry, spots bad cables and congestion, and alerts operators. One is active and the other is on standby. It sits on the management leaf because it's managed like a server. If the compute fabric is Spectrum-X Ethernet instead of InfiniBand, other tools take this role. NVLink switches are managed by NMX-Manager.`,
      conn: [
        ['bleaf', '2 × 400 Gb/s to the management leaves'],
        [
          'rack',
          'Manages the compute fabric that connects the ConnectX-8 SuperNICs (see the GPU fabric tab)',
        ],
      ],
      ana: `Air traffic control for the GPU-to-GPU network. The planes (switches) can keep flying their current routes for a while without it, but nobody replans if something changes.`,
      exam: `UFM manages InfiniBand fabrics; the Subnet Manager computes InfiniBand routing.`,
    },
    oobspine: {
      k: 'Out-of-band aggregation',
      t: 'OOB aggregator spines (OOBSPINE-1, 2)',
      what: `A pair of switches that collect the uplinks from every out-of-band SN2201 switch.`,
      why: `Hundreds of small OOB switches need one place to meet, so operators and management software can reach every BMC and PDU in the building.`,
      how: `Each SN2201 sends 1 × 100 Gb/s up to these aggregators (blue). The note "*OOB either to uplink or to aggregator" means a choice: OOB traffic can either ride up into the main spines as its own isolated virtual network (dashed green), or stay on a separate aggregator pair. Customers pick based on how separate they want the management network.`,
      conn: [
        ['sn2201', '1 × 100 Gb/s from every SN2201'],
        ['spine', 'Optional uplinks into the main spines'],
        ['custoob', "Path to the customer's operations team"],
      ],
      ana: `The main corridor that all the maintenance tunnels lead into.`,
      exam: `OOB is a physically separate 1 GbE network for BMCs, switch management ports and PDUs.`,
    },
    sn2201: {
      k: 'Out-of-band switch',
      t: 'Out-of-band switch: NVIDIA SN2201',
      what: `A small 1U switch with 48 × 1 GbE copper ports and 4 × 100 GbE uplinks, typically one or two per rack.`,
      why: `<b>Out-of-band</b> means a separate maintenance network that works even when the main system is broken or switched off. Through it you can power-cycle a frozen server, watch its console and update firmware without touching the production networks.`,
      how: `It connects the management ports of everything: compute tray BMCs, BlueField-3 BMCs, NVLink switch trays (their COMe management computers), power shelves and PDUs, the management ports of the other switches, and storage controllers. Uplinks go to the OOB aggregators.`,
      conn: [
        ['oobdev', '1 GbE to every management port'],
        ['oobspine', '1 × 100 Gb/s uplinks'],
        ['custoob', "Towards the customer's operations network"],
      ],
      ana: `The building's maintenance corridor and fuse box: staff can reach every room even when the main hallways are blocked.`,
      exam: `Out-of-band uses the BMC (IPMI/Redfish) for remote power control, sensors and console.`,
    },
    oobdev: {
      k: 'Things on the OOB network',
      t: 'PDUs, iDRAC, iLO, BF3, COMe',
      what: `The management ports the SN2201 switches connect to:<br>• <b>PDUs</b>: smart power strips that report power and can switch outlets.<br>• <b>iDRAC / iLO</b>: the BMC (a tiny management computer on a server board). vendors name theirs differently (for example iDRAC or iLO). Both appear because the design is vendor-neutral.<br>• <b>BF3</b>: the BlueField-3 DPU's own BMC.<br>• <b>COMe</b>: the small COM Express management computer inside each NVLink switch tray.`,
      why: `Each of these lets operators manage hardware without relying on the hardware's own main network.`,
      how: `They're all low-bandwidth: commands, sensor readings, console text, firmware images. 1 Gb/s per port is plenty.`,
      conn: [['sn2201', '1 GbE each']],
      ana: `The control panels and meters on every machine in the factory.`,
      exam: `BMCs expose IPMI or Redfish APIs for remote out-of-band management.`,
    },
    custoob: {
      k: 'Outside the SuperPOD',
      t: 'Customer OOB network',
      what: `The customer's own management network, where their operations team (NOC) works.`,
      why: `Operators need a way into the out-of-band plane that doesn't depend on the production network, for example during an outage of the customer edge.`,
      how: `Connected from the OOB layer, usually through a firewall or jump host. On liquid-cooled GB300 sites it also carries building management system (BMS) data, such as coolant and power plant telemetry.`,
      conn: [
        ['sn2201', 'Management access path'],
        ['oobspine', 'Aggregated OOB'],
      ],
      ana: `The staff entrance at the back, separate from the public front door.`,
      exam: `Keep management networks separate from user networks, for both security and resilience.`,
    },
  };
  const LINFO = {
    g400: {
      t: '1 × 400 Gb/s links (green)',
      x: `Leaf-to-spine uplinks. Each line is one 400 Gb/s Ethernet link over optical fibre. Every leaf has many of them, one or more to every spine, and the switches spread traffic across all of them (ECMP).`,
    },
    o3: {
      t: '3 × 400 Gb/s bundles (orange)',
      x: `From each storage leaf to each spine. Three times thicker than other uplinks because the storage traffic of every rack in the SuperPOD converges here.`,
    },
    gd: {
      t: 'Optional OOB uplinks (dashed green)',
      x: `Out-of-band traffic can ride into the main spines as its own isolated virtual network, or stay on a separate aggregator pair. That's why these links are dashed: they depend on the customer's choice.`,
    },
    gr: {
      t: '2 × 400 Gb/s (grey)',
      x: `Dual server connections. Each compute tray's BlueField-3 sends port 1 to one leaf and port 2 to the other; management nodes and UFM are bonded the same way. Two cables, two switches, so one failure never isolates a server.`,
    },
    dr: {
      t: 'Varies, at least 100G DR1 (dashed black)',
      x: `Connections to storage systems. The speed depends on the storage vendor's hardware, with a minimum of 100 Gb/s DR1 (one wavelength over single-mode fibre, up to 500 m).`,
    },
    k2: {
      t: '2 × 100 Gb/s (black)',
      x: `The hand-off to the customer's networks: border leaves to the customer edge, and the OOB layer to the customer OOB network. Small compared with the internal fabric, but enough for logins, API calls and management.`,
    },
    b1: { t: '1 × 100 Gb/s (blue)', x: `Each SN2201 out-of-band switch's uplink to the OOB aggregators.` },
    lg: {
      t: '1 × 1 Gb/s (light green)',
      x: `Management ports on BMCs, PDUs, BlueField BMCs and NVLink switch trays. 1 Gb/s is plenty for commands, sensor data and consoles.`,
    },
  };
  const TOUR = [
    'su',
    'rack',
    'cleaf',
    'spine',
    'sleaf',
    'hps',
    'bleaf',
    'edge',
    'mgmt',
    'nfs',
    'ufm',
    'oobspine',
    'sn2201',
    'oobdev',
    'custoob',
  ];
  const OVERVIEW = `<p class="kick">Start here</p><h2>What this drawing shows</h2><div class="cols"><div><p>A DGX SuperPOD is an AI supercomputer built from many GB300 NVL72 racks. To work, those racks need <b>four separate networks</b>, each with a different job:</p><ol class="nets">
<li><b>NVLink</b>: GPU-to-GPU inside one rack, 1.8 TB/s per GPU.<span class="pill out">Not drawn here</span></li>
<li><b>Compute fabric (east-west)</b>: GPU-to-GPU between racks, 800 Gb/s per GPU through ConnectX-8 SuperNICs, using InfiniBand or Spectrum-X Ethernet.<span class="pill out">Not drawn here</span></li>
<li><b>Converged Ethernet (north-south)</b>: storage, in-band management and user access, through each tray's BlueField-3 DPU.<span class="pill in">This drawing</span></li>
<li><b>Out-of-band management</b>: a 1 GbE maintenance network for BMCs, PDUs and switch management.<span class="pill in">This drawing, right side</span></li></ol>
<p>Networks 1 and 2 are covered in the <button class="go" data-tab-go="rack">Rack &amp; NVLink</button>, <button class="go" data-tab-go="tray">Compute tray</button> and <button class="go" data-tab-go="fabric">GPU fabric</button> tabs.</p></div>
<div><h3>How to read it, top to bottom</h3><p><b>Top row:</b> spine switches, the shared core.</p><p><b>Middle row:</b> leaf switches, grouped by what they serve: compute, storage, management/border, out-of-band.</p><p><b>Bottom row:</b> the things that do the work: GB300 racks, storage, management servers and the out-of-band gear.</p><p>Click anything, or <button class="btn" id="tourGo" data-style="margin-top:6px">Start the guided tour</button></p></div></div>`;

  /* ---------- failure scenarios ---------- */
  const pair = (i) => (i <= 4 ? ['cleaf1', 'cleaf2'] : ['cleaf3', 'cleaf4']);
  const RH = (i, k = 0, sl) => [
    'r' + i,
    pair(i)[k % 2],
    'spine' + (1 + ((i + k) % 2)),
    sl || 'sleaf' + (1 + (k % 2)),
    'hps',
  ];
  const F = (p, c, n = 2, sp = 150, r = 4, stop) => ({ p, c, n, sp, r, stop });
  const healthy = () => {
    const o = [];
    for (let i = 1; i <= 8; i++) {
      o.push(F([...RH(i, 0)].reverse(), 'read', 2, 110));
      o.push(F(RH(i, 1), 'write', 1, 130));
    }
    o.push(F(['r3', 'cleaf2', 'spine1', 'bleaf1', 'mgmt'], 'mgmt', 1, 90, 3));
    return o;
  };
  const S = [
    {
      t: 'A spine switch dies',
      sev: 1,
      down: ['spine1'],
      before: () => [
        F(RH(2, 0), 'write', 3),
        F([...RH(6, 1)].reverse(), 'read', 3),
        F(['r3', 'cleaf2', 'spine1', 'bleaf1', 'mgmt'], 'mgmt', 2, 100, 3),
        F(['edge', 'bleaf2', 'spine1', 'cleaf3', 'r7'], 'user', 2, 120, 3.5),
      ],
      after: () => [
        F(['r2', 'cleaf1', 'spine2', 'sleaf1', 'hps'], 'write', 3),
        F([...RH(6, 1)].reverse(), 'read', 3),
        F(['r3', 'cleaf2', 'spine2', 'bleaf1', 'mgmt'], 'mgmt', 2, 100, 3),
        F(['edge', 'bleaf2', 'spine2', 'cleaf3', 'r7'], 'user', 2, 120, 3.5),
      ],
      what: `SU01-SPINE-01 loses power or crashes. Every link plugged into it goes dark at once.`,
      auto: `Each leaf sees its links to that spine go down and, within about a second, stops sending traffic that way (the routing protocol withdraws the path, and ECMP spreads flows over the spines that are left). Packets that were in flight on the dead links are lost and re-sent.`,
      notice: `Monitoring dashboards turn red. Users mostly don't notice: they lose roughly one spine's share of the bandwidth. With 26 spines that's about 4%. In this simplified drawing only two spines are shown, so the survivor looks busier than it really would be.`,
      fix: `Repair or swap the switch during normal hours. There's no need to stop jobs.`,
      lesson: `This is why the network uses many medium-sized spines instead of one giant core switch: losing one costs a slice, not the whole cake.`,
    },
    {
      t: 'One compute leaf dies',
      sev: 2,
      down: ['cleaf1'],
      warn: ['r1', 'r2', 'r3', 'r4'],
      before: () =>
        [1, 2, 3, 4].flatMap((i) => [F(RH(i, 0), 'write', 2), F([...RH(i, 1)].reverse(), 'read', 2)]),
      after: () =>
        [1, 2, 3, 4].flatMap((i) => [
          F(['r' + i, 'cleaf1'], 'write', 1, 90, 4, 1),
          F(RH(i, 1), 'write', 2),
          F([...RH(i, 1)].reverse(), 'read', 2),
        ]),
      what: `CLEAF-01 fails. Racks 1–4 lose the path through their BlueField-3 port 1.`,
      auto: `Every compute tray is dual-homed: port 1 to one leaf, port 2 to its partner. Because both ports were already active (EVPN multihoming), traffic simply continues on port 2 through CLEAF-02. Failover is sub-second and nobody reconfigures anything.`,
      notice: `The 288 GPUs in racks 1–4 now have half their storage and management bandwidth. Training keeps running, but data loading and checkpoint saves on those racks get slower.`,
      fix: `Replace the leaf and re-cable; EVPN brings port 1 back into service automatically.`,
      lesson: `Dual-homing turns a would-be outage into a slowdown. It only works if the two leaves don't share a cause of failure, so put them on different power feeds and never upgrade both at once.`,
    },
    {
      t: 'Both leaves of a pair die',
      sev: 4,
      down: ['cleaf1', 'cleaf2'],
      warn: ['r1', 'r2', 'r3', 'r4'],
      before: () =>
        [1, 2, 3, 4]
          .flatMap((i) => [F(RH(i, 0), 'write', 2), F([...RH(i, 1)].reverse(), 'read', 2)])
          .concat([F(RH(6, 0), 'write', 2)]),
      after: () =>
        [1, 2, 3, 4]
          .flatMap((i) => [F(['r' + i, pair(i)[i % 2]], 'write', 2, 90, 4, 1)])
          .concat([F(RH(6, 0), 'write', 2), F([...RH(7, 1)].reverse(), 'read', 2)]),
      what: `CLEAF-01 and CLEAF-02 fail together: a shared power circuit trips, a bad firmware update is pushed to both, or someone unplugs the wrong pair.`,
      auto: `Nothing can save this. Racks 1–4 have no road to storage, management or users. Their GPUs can still talk to each other over NVLink and the compute fabric, but they can't read data or save checkpoints, so jobs stall and the scheduler eventually marks those nodes down. Racks 5–8 are unaffected.`,
      notice: `Everyone with jobs on racks 1–4: half the SU's capacity is effectively offline.`,
      fix: `Bring back one leaf as fast as possible (even one restores everything, at half bandwidth), then find out why both failed together.`,
      lesson: `Redundancy protects against independent failures, not correlated ones. Rolling upgrades (one leaf at a time, verify, then the next) exist because of exactly this scenario.`,
    },
    {
      t: 'A flapping cable or dirty optic',
      sev: 2,
      flap: [['r2', 'cleaf1']],
      warn: ['r2'],
      before: () => [F(RH(2, 0), 'write', 3), F([...RH(2, 1)].reverse(), 'read', 2), F(RH(3, 0), 'write', 2)],
      after: () => [
        F(['r2', 'cleaf1'], 'write', 3, 90, 4, 1),
        F(RH(2, 1), 'write', 2),
        F([...RH(2, 1)].reverse(), 'read', 2),
        F(RH(3, 0), 'write', 2),
      ],
      what: `The 400 Gb/s link from Rack 2's BlueField port 1 to CLEAF-01 keeps dropping and coming back every few seconds, because of a dusty fibre connector or a dying transceiver.`,
      auto: `A cleanly dead link is easy: traffic moves to port 2. A flapping link is worse: each time it comes back up, traffic is sent to it again and lost again. Storage requests time out and retry, and RDMA connections reset.`,
      notice: `It's subtle. The whole training job slows down, because in synchronous training every GPU waits for the slowest one (the "straggler"). One bad cable can slow down thousands of GPUs.`,
      fix: `Find it using link error counters and signal-quality (BER) telemetry. Shut the port down administratively so traffic stays on port 2, then clean or replace the optic.`,
      lesson: `In AI clusters, "slow" often does more damage than "down". Physical-layer hygiene (clean fibre ends, monitored optics, link tests at acceptance) is a real operational discipline.`,
    },
    {
      t: 'A storage leaf dies',
      sev: 2,
      down: ['sleaf1'],
      before: () =>
        [1, 3, 5, 7]
          .map((i) => F(RH(i, 0), 'write', 2))
          .concat([2, 4, 6, 8].map((i) => F([...RH(i, 1)].reverse(), 'read', 2))),
      after: () =>
        [1, 3, 5, 7]
          .flatMap((i) => [
            F(['r' + i, pair(i)[0], 'spine' + (1 + (i % 2)), 'sleaf1'], 'write', 1, 120, 4, 1),
            F(RH(i, 0, 'sleaf2'), 'write', 2),
          ])
          .concat([2, 4, 6, 8].map((i) => F([...RH(i, 1)].reverse(), 'read', 2))),
      what: `SU01-SLEAF-0 fails. It was one of the two doors into the high-performance storage.`,
      auto: `Storage is connected to both storage leaves, so all reads and writes move to the remaining door (SU16-SLEAF-8 here). Routing settles in about a second.`,
      notice: `Everyone, mildly. Total storage bandwidth roughly halves, so checkpoints take about twice as long, and GPUs sit idle while they finish.`,
      fix: `Replace the switch. If checkpoints were already close to their time budget, checkpoint less often for a while.`,
      lesson: `Storage is shared by the whole SuperPOD, so its network doors are built extra wide (3 × 400 Gb/s bundles to each spine) and doubled.`,
    },
    {
      t: 'The storage system slows down or fails',
      sev: 4,
      down: ['hps'],
      warn: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'],
      before: () => healthy(),
      after: () => {
        const o = [];
        for (let i = 1; i <= 8; i++)
          o.push(
            F(
              ['r' + i, pair(i)[i % 2], 'spine' + (1 + (i % 2)), 'sleaf' + (1 + (i % 2)), 'hps'],
              'write',
              2,
              120,
              4,
              1,
            ),
          );
        return o;
      },
      what: `The storage system itself has a problem: a controller fails, disks are rebuilding, or its metadata servers are overloaded.`,
      auto: `The network is fine, but requests reach storage and wait. If storage is merely slow, everything slows down. If it's down, jobs that need to read data or write checkpoints hang and eventually crash.`,
      notice: `Every job on every rack. GPU utilisation drops across the whole cluster at once. That cluster-wide pattern is the tell-tale sign that the cause is storage, not a single node.`,
      fix: `The storage vendor's failover or rebuild procedures. Afterwards, jobs restart from their last good checkpoint.`,
      lesson: `Storage is the biggest shared dependency in a SuperPOD. Monitor its latency, not just whether it's up: storage that is "up" but ten times slower can quietly waste thousands of GPU-hours.`,
    },
    {
      t: 'Link to the customer network is lost',
      sev: 3,
      downLinks: [
        ['bleaf1', 'edge'],
        ['bleaf2', 'edge'],
      ],
      before: () => [
        F(['edge', 'bleaf1', 'spine1', 'cleaf3', 'r5'], 'user', 2, 120, 3.5),
        F(['r6', 'cleaf4', 'spine2', 'bleaf2', 'edge'], 'user', 2, 120, 3.5),
        F(['edge', 'bleaf2', 'spine2', 'sleaf2', 'hps'], 'write', 2),
        F(RH(2, 0), 'write', 2),
        F([...RH(7, 1)].reverse(), 'read', 2),
      ],
      after: () => [
        F(['r5', 'cleaf3', 'spine1', 'bleaf1', 'edge'], 'user', 2, 120, 3.5, 4),
        F(['r6', 'cleaf4', 'spine2', 'bleaf2', 'edge'], 'user', 2, 120, 3.5, 4),
        F(RH(2, 0), 'write', 2),
        F([...RH(7, 1)].reverse(), 'read', 2),
      ],
      what: `Both 2 × 100 Gb/s uplinks from the border leaves to the customer edge go down: a customer router or firewall fails, or a fibre between rooms is cut.`,
      auto: `Inside the SuperPOD nothing changes. Training traffic, storage and management keep flowing. The border leaves withdraw the outside routes over eBGP.`,
      notice: `Anyone outside. Researchers can't log in, chatbot and API users get errors, and new data can't be uploaded. Long training jobs keep running, often without anyone noticing.`,
      fix: `The customer's network team restores the uplink. Operators can still reach the hardware through the separate out-of-band path, as long as it doesn't share the failed device.`,
      lesson: `For training, an edge outage is an inconvenience. For inference, it's a full outage. Inference clusters need the edge to be as redundant as the internal fabric.`,
    },
    {
      t: 'A management (head) node fails',
      sev: 2,
      warn: ['mgmt'],
      before: () => [
        F(['r2', 'cleaf2', 'spine1', 'bleaf1', 'mgmt'], 'mgmt', 2, 90, 3),
        F(['r6', 'cleaf3', 'spine2', 'bleaf2', 'mgmt'], 'mgmt', 2, 90, 3),
        F(RH(3, 0), 'write', 2),
        F([...RH(7, 1)].reverse(), 'read', 2),
      ],
      after: () => [
        F(['r2', 'cleaf2', 'spine1', 'bleaf1', 'mgmt'], 'mgmt', 2, 90, 3, 4),
        F(['r6', 'cleaf3', 'spine2', 'bleaf2', 'mgmt'], 'mgmt', 2, 90, 3, 4),
        F(RH(3, 0), 'write', 2),
        F([...RH(7, 1)].reverse(), 'read', 2),
      ],
      what: `The active management node, running Base Command Manager / Mission Control and the scheduler (for example Slurm), crashes.`,
      auto: `Management nodes are deployed as a high-availability pair: the standby takes over the services and the shared address. Jobs that are already running don't need the head node minute by minute, so they keep going (data still flows to storage).`,
      notice: `During failover, new jobs can't be submitted or scheduled, dashboards go blank and provisioning stops. Without HA, this would freeze everything new across the cluster.`,
      fix: `Repair the failed node and rejoin it as the new standby.`,
      lesson: `Control plane ≠ data plane. The control plane (decide, schedule, monitor) can blink without killing the data plane (GPUs computing, data moving), but only if it's built in pairs.`,
    },
    {
      t: 'A UFM appliance fails',
      sev: 1,
      warn: ['ufm'],
      before: () => [
        F(['ufm', 'bleaf1', 'spine1', 'cleaf1', 'r1'], 'mgmt', 2, 90, 3),
        F(RH(4, 0), 'write', 2),
      ],
      after: () => [
        F(['ufm', 'bleaf2', 'spine2', 'cleaf3', 'r5'], 'mgmt', 2, 90, 3),
        F(RH(4, 0), 'write', 2),
      ],
      what: `C-UFM-1, which manages the InfiniBand compute fabric (the GPU-to-GPU network, not drawn here), goes offline.`,
      auto: `C-UFM-2 is on standby and takes over the Subnet Manager role. Even before that, the InfiniBand switches keep forwarding with the routing tables they already have, so GPU traffic doesn't stop.`,
      notice: `Operators: fabric telemetry and alerts pause briefly. GPU jobs: nothing.`,
      fix: `Repair C-UFM-1 and rejoin it as standby. Danger zone: if both UFMs are down and a compute cable then fails, nobody recalculates routes around it.`,
      lesson: `Fabric managers are the brain; switches are the muscle. Brains need a twin; muscles keep working for a while without one.`,
    },
    {
      t: 'An out-of-band switch fails',
      sev: 1,
      down: ['sn2201'],
      before: () => [
        F(['oobdev', 'sn2201', 'oob1'], 'oob', 3, 80, 3),
        F(['oobdev', 'sn2201', 'custoob'], 'oob', 2, 80, 3),
        F(RH(5, 0), 'write', 2),
      ],
      after: () => [
        F(['oobdev', 'sn2201'], 'oob', 3, 70, 3, 1),
        F(RH(5, 0), 'write', 2),
        F([...RH(1, 1)].reverse(), 'read', 2),
      ],
      what: `One SN2201 dies. Every BMC, PDU, BlueField BMC and NVLink-switch management port wired to it becomes unreachable.`,
      auto: `Nothing visible happens: GPUs, storage and user traffic don't use the out-of-band network.`,
      notice: `Only operators, and often only later: they can't power-cycle a frozen tray remotely, read its hardware sensors or update firmware. They're flying blind on that rack.`,
      fix: `Replace it soon even though nothing seems broken. A hidden OOB outage turns the next small problem into a long one, because someone has to walk to the rack.`,
      lesson: `Out-of-band is the emergency exit. You don't notice it's blocked until there's a fire.`,
    },
    {
      t: 'A whole rack goes down',
      sev: 4,
      down: ['r3'],
      before: () => healthy(),
      after: () => [1, 2, 4, 5, 6, 7, 8].map((i) => F([...RH(i, i % 2)].reverse(), 'read', 4, 190, 4.5)),
      what: `Rack 3 loses power or cooling (power shelf fault, coolant leak alarm, CDU failure). All 72 of its GPUs shut down.`,
      auto: `Any job using those GPUs crashes, because they can no longer finish their share of each training step. The scheduler marks the rack down, and the job is restarted from its last checkpoint on the remaining racks. You can see that here as a big burst of reads from storage as everyone reloads.`,
      notice: `Everyone whose job touched Rack 3. All work done since the last checkpoint is lost.`,
      fix: `Facilities and hardware teams fix power or cooling, then run health checks (burn-in) before returning the rack to service.`,
      lesson: `A rack is one NVLink domain, and a natural unit of failure. That's why checkpoint frequency is a trade-off: checkpoint often and you waste time writing; checkpoint rarely and every crash throws away more work.`,
    },
    {
      t: 'One GPU or compute tray fails',
      sev: 3,
      warn: ['r6'],
      before: () => healthy(),
      after: () => {
        const o = healthy().filter((f) => f.p[0] !== 'r6' && f.p[f.p.length - 1] !== 'r6');
        o.push(F(['r6', 'cleaf3'], 'write', 1, 80, 4, 1));
        return o;
      },
      what: `One tray in Rack 6 reports a GPU error (for example an uncorrectable memory error) or drops off NVLink.`,
      auto: `The job using that GPU stops; jobs on other racks don't care. The rack's NVLink domain is now missing 4 GPUs. Health tools (DCGM, Mission Control) flag the tray and the scheduler drains it.`,
      notice: `The owners of that job. At this scale it's the most common failure: with tens of thousands of GPUs, something fails every day.`,
      fix: `Replace the tray (they slide out of the rack). Many operators keep some spare capacity so a job can restart immediately instead of waiting for the repair.`,
      lesson: `At this scale failure is normal, not exceptional. Good AI infrastructure is judged by how quickly it detects, isolates and recovers, not by never failing.`,
    },
  ];
  const SEVL = ['', 'Barely noticed', 'Slower, still running', 'Outage for some users', 'Jobs stop'];

  /* ---------- workloads ---------- */
  const allR = (fn) => [1, 2, 3, 4, 5, 6, 7, 8].flatMap(fn);
  const W = [
    {
      t: 'Large model pre-training',
      tags: ['Thousands of GPUs', 'Weeks to months', 'Synchronized bursts'],
      d: `Training a large language model from scratch. Every GPU in the job works in lockstep (compute a step, exchange results, repeat) millions of times.`,
      ph: [
        {
          n: 'Training steps',
          s: 7,
          x: `Each rack streams its next batch of training data from storage: steady, and modest for this network. The truly enormous traffic is the GPU-to-GPU gradient exchange, which runs on NVLink and the compute fabric. Open the Rack &amp; NVLink and GPU fabric tabs to watch that.`,
          f: () =>
            allR((i) => [F([...RH(i, i % 2)].reverse(), 'read', 1, 90, 3)]).concat([
              F(['r4', 'cleaf2', 'spine1', 'bleaf1', 'mgmt'], 'mgmt', 1, 80, 3),
            ]),
        },
        {
          n: 'Checkpoint burst',
          s: 5,
          x: `Every so often (commonly every half hour to every few hours), all racks save a snapshot of the model at the same moment. Terabytes leave the racks at once and converge on the storage leaves. This is the biggest spike this network sees.`,
          f: () => allR((i) => [F(RH(i, 0), 'write', 3, 210, 4.5), F(RH(i, 1), 'write', 3, 210, 4.5)]),
        },
      ],
      pat: `Long, quiet plateaus punctuated by synchronized write bursts toward storage.`,
      need: `Fat, non-blocking paths into storage, and storage that can absorb a cluster-wide write burst.`,
      watch: `If a checkpoint takes 10 minutes, thousands of GPUs idle for 10 minutes. Faster storage paths mean more training per day.`,
    },
    {
      t: 'Fine-tuning',
      tags: ['1–2 racks', 'Hours to days', 'Moderate'],
      d: `Adapting an existing model to a company's own data, for example a customer-service style or domain knowledge.`,
      ph: [
        {
          n: 'Upload data',
          s: 5,
          x: `The dataset comes in from the customer network, through the border leaves and spines, onto the high-performance storage.`,
          f: () => [
            F(['edge', 'bleaf1', 'spine1', 'sleaf1', 'hps'], 'write', 3, 150),
            F(['edge', 'bleaf2', 'spine2', 'sleaf2', 'hps'], 'write', 3, 150),
          ],
        },
        {
          n: 'Load base model',
          s: 4,
          x: `Racks 1 and 2 pull the base model weights (often hundreds of gigabytes) and the dataset from storage: a short, heavy read burst.`,
          f: () =>
            [1, 2].flatMap((i) => [
              F([...RH(i, 0)].reverse(), 'read', 4, 200, 4.5),
              F([...RH(i, 1)].reverse(), 'read', 4, 200, 4.5),
            ]),
        },
        {
          n: 'Train + checkpoint',
          s: 6,
          x: `Training runs inside the racks, with smaller periodic checkpoints back to storage. Researchers watch progress through the management nodes.`,
          f: () =>
            [1, 2]
              .map((i) => F(RH(i, i), 'write', 2, 140))
              .concat([F(['r1', 'cleaf2', 'spine1', 'bleaf1', 'mgmt'], 'mgmt', 1, 80, 3)]),
        },
      ],
      pat: `A small-scale version of pre-training. It often fits inside one NVLink domain (72 GPUs), so little traffic leaves the rack.`,
      need: `Fast model loading, and fair sharing with other teams through the scheduler.`,
      watch: `Many small jobs mean lots of model loading, so storage read speed matters more than raw write bursts.`,
    },
    {
      t: 'Online inference (chatbot, API)',
      tags: ['Always on', 'Latency-sensitive', 'Many small requests'],
      d: `A trained model answering live requests from users or applications.`,
      ph: [
        {
          n: 'Scale up: load model',
          s: 4,
          x: `When the service starts or adds replicas, the racks read the model weights from storage: a big, short read burst.`,
          f: () =>
            [5, 6, 7, 8].flatMap((i) => [
              F([...RH(i, 0)].reverse(), 'read', 3, 200, 4.5),
              F([...RH(i, 1)].reverse(), 'read', 3, 200, 4.5),
            ]),
        },
        {
          n: 'Serving',
          s: 8,
          x: `Requests arrive from the customer edge, cross the border leaves and spines to the racks running the model, and answers flow back. Each message is tiny, but there are many of them and users feel every millisecond.`,
          f: () =>
            [5, 6, 7, 8].flatMap((i) => [
              F(
                ['edge', 'bleaf' + (1 + (i % 2)), 'spine' + (1 + (i % 2)), pair(i)[i % 2], 'r' + i],
                'user',
                2,
                170,
                3,
              ),
              F(
                [
                  'r' + i,
                  pair(i)[(i + 1) % 2],
                  'spine' + (1 + ((i + 1) % 2)),
                  'bleaf' + (1 + ((i + 1) % 2)),
                  'edge',
                ],
                'user',
                2,
                170,
                3,
              ),
            ]),
        },
      ],
      pat: `Steady, two-way north-south traffic through the border leaves. Small packets, where latency matters more than bandwidth.`,
      need: `Redundant edge connectivity, low latency, predictable paths.`,
      watch: `Large models split across GPUs exchange KV-cache and activations over NVLink and the compute fabric, not here. On this drawing, the edge links are the narrowest pipe for inference.`,
    },
    {
      t: 'Batch inference / data processing',
      tags: ['Throughput-driven', 'Hours', 'Read-heavy'],
      d: `Running a model over a huge pile of data: embedding a document archive, labelling images, or generating synthetic training data.`,
      ph: [
        {
          n: 'Process',
          s: 8,
          x: `Every rack reads input data continuously from storage and writes results back. Nobody is waiting on a single answer, so it's all about throughput.`,
          f: () => allR((i) => [F([...RH(i, 0)].reverse(), 'read', 3, 150), F(RH(i, 1), 'write', 1, 120)]),
        },
      ],
      pat: `Sustained heavy reads and lighter writes, all north-south between racks and storage.`,
      need: `Sustained storage throughput.`,
      watch: `It can starve other jobs of storage bandwidth; scheduler policies and quality-of-service settings keep it fair.`,
    },
    {
      t: 'Data ingestion',
      tags: ['Edge-limited', 'One-off or nightly'],
      d: `Bringing a new dataset into the cluster from the company network or the internet.`,
      ph: [
        {
          n: 'Ingest',
          s: 8,
          x: `Data enters at the customer edge, passes the border leaves and spines, and lands on the high-performance storage through the storage leaves.`,
          f: () => [
            F(['edge', 'bleaf1', 'spine1', 'sleaf1', 'hps'], 'write', 5, 150),
            F(['edge', 'bleaf2', 'spine2', 'sleaf2', 'hps'], 'write', 5, 150),
            F(['edge', 'bleaf1', 'spine2', 'sleaf2', 'hps'], 'write', 3, 150),
          ],
        },
      ],
      pat: `One-way inbound flow. The bottleneck is the edge link, not the internal fabric.`,
      need: `Enough edge bandwidth, or a plan to stage data in advance.`,
      watch: `Quick maths: 1 petabyte over 200 Gb/s takes about 11 hours even at perfect speed. Very large datasets are often staged well before training starts.`,
    },
    {
      t: 'Cluster operations',
      tags: ['Always on', 'Low bandwidth', 'Critical'],
      d: `Everything that keeps the cluster running: installing software, monitoring health, user home directories and hardware management.`,
      ph: [
        {
          n: 'Provisioning',
          s: 5,
          x: `Management nodes install the operating system image onto compute trays over the in-band network (network boot). Re-imaging a whole SU at once makes a noticeable burst.`,
          f: () =>
            allR((i) => [
              F(
                ['mgmt', 'bleaf' + (1 + (i % 2)), 'spine' + (1 + (i % 2)), pair(i)[i % 2], 'r' + i],
                'mgmt',
                2,
                160,
                3.5,
              ),
            ]),
        },
        {
          n: 'Monitoring',
          s: 7,
          x: `Trays continuously send health metrics and logs to the management nodes, and users read home directories on NFS. In parallel, the out-of-band network polls every BMC and PDU.`,
          f: () =>
            [2, 4, 6, 8]
              .map((i) =>
                F(['r' + i, pair(i)[1], 'spine' + (1 + (i % 2)), 'bleaf1', 'mgmt'], 'mgmt', 1, 90, 3),
              )
              .concat([
                F(['nfs', 'bleaf2', 'mgmt'], 'mgmt', 2, 90, 3),
                F(['oobdev', 'sn2201', 'oob1'], 'oob', 3, 80, 3),
                F(['oobdev', 'sn2201', 'oob2'], 'oob', 2, 80, 3),
                F(['custoob', 'sn2201', 'oobdev'], 'oob', 2, 80, 3),
              ]),
        },
      ],
      pat: `Low bandwidth, constant, everywhere.`,
      need: `Isolation (separate VXLAN segments) so user traffic can't touch management, and an out-of-band path that still works when everything else is down.`,
      watch: `If telemetry stops, you lose the early warnings for every failure in the simulator.`,
    },
  ];
  const FLEG = [
    ['read', 'Storage → GPUs (read)'],
    ['write', 'GPUs → storage (write)'],
    ['user', 'User / edge traffic'],
    ['mgmt', 'Management & telemetry'],
    ['oob', 'Out-of-band'],
  ];

  /* ---------- shared: rack parts ---------- */
  const RC = ['gpu', 'read', 'user', 'write'],
    RCV = RC.map((c) => `var(--f-${c})`);
  const IINFO = {
    ctray: {
      k: 'Rack & NVLink',
      t: 'Compute trays (18 per rack)',
      x: `Ten at the top of the rack and eight at the bottom. Each tray holds <b>2 Grace CPUs and 4 Blackwell Ultra GPUs</b>, plus 4 ConnectX-8 SuperNICs, 1 BlueField-3 DPU, local NVMe drives and a BMC. Coolant runs through cold plates on the chips, and trays slide out for repair.</p><p><button class="go" data-tab-go="tray">Open the compute tray, part by part →</button>`,
    },
    nvsw: {
      k: 'Rack & NVLink',
      t: 'NVLink switch trays (9 per rack)',
      x: `Each switch tray holds <b>2 NVLink Switch chips</b>, so a rack has <b>18</b>. Every GPU has <b>18 NVLink links, exactly one to each chip</b>. That means any GPU reaches any other GPU in a single switch hop, and a GPU's traffic is spread over all 18 chips at once. Each link carries 100 GB/s (both directions combined), so a GPU gets 1.8 TB/s and the whole rack about 130 TB/s. Each switch tray also has a small COMe management computer on the out-of-band network, and the NVLink fabric is managed with NMX-Manager.`,
    },
    nvspine: {
      k: 'Rack & NVLink',
      t: 'NVLink spine (back of the rack)',
      x: `Bundles of copper cables at the back of the rack connect every compute tray to every NVLink switch tray. Copper works because the distances are short (inside one rack) and it needs no power-hungry optical transceivers. Trays plug into the spine with blind-mate connectors as they slide in, so a badly seated tray can show up as missing NVLink links. That's something worth checking during deployment.`,
    },
    power: {
      k: 'Rack & NVLink',
      t: 'Power shelves',
      x: `They convert facility power into the DC power that feeds the trays through a busbar. A GB300 NVL72 rack draws well over 100 kW, many times a normal server rack. Power shelves are monitored over the out-of-band network.`,
    },
    cool: {
      k: 'Rack & NVLink',
      t: 'Liquid cooling',
      x: `Coolant (blue in, orange out) runs through cold plates on the GPUs and CPUs. A coolant distribution unit (CDU) exchanges that heat with the building's water loop, because air simply can't remove 100+ kW from one rack. Coolant leaks and CDU faults are among the reasons a whole rack can go down.`,
    },
  };

  /* ---------- RACK TAB ---------- */
  const RX = 40,
    RW = 170;
  const ctY = [...Array(10)].map((_, i) => 94 + i * 17).concat([...Array(8)].map((_, i) => 407 + i * 17));
  const swY = [...Array(9)].map((_, j) => 268 + j * 15);
  const TY = (i) => 48 + i * 32,
    GD = (g) => 490 + g * 30,
    CHX = 1058;
  const gP = (t, g) => [GD(g) + 10, TY(t) + 12],
    chP = (c) => [CHX, TY(c) + 12];
  let rpA = [1, 0],
    rpB = [13, 2],
    rmode = 0;
  const RMODES = [
    {
      t: 'Pick two GPUs',
      pair: [
        [1, 0],
        [13, 2],
      ],
      x: `Click any GPU, then a second one. The animation shows how their data travels: it's split across all 18 NVLink links, one through each of the 18 NVLink switch chips, and lands in the other GPU's memory. One switch hop, whichever two GPUs you pick.`,
    },
    {
      t: 'Same tray, still through the switches',
      pair: [
        [4, 0],
        [4, 1],
      ],
      x: `Two GPUs sitting side by side on the same tray have no direct wire between them. Their traffic also goes out to the NVLink switches and back. That's why every GPU pair in the rack sees exactly the same speed, and why software can treat the 72 GPUs as one big pool.`,
    },
    {
      t: 'All-to-all (tensor & expert parallel)',
      all: true,
      x: `When one huge model is sliced across the rack (tensor parallel), or its "experts" are spread over many GPUs (mixture-of-experts), every GPU talks to many others at the same time, many times per step. The all-to-all NVLink design handles this without any GPU pair becoming a bottleneck. This is the traffic NVLink exists for, and it never leaves the rack.`,
    },
  ];
  function rackFront() {
    let s = `<text class="lb" x="${RX + RW / 2}" y="22" data-style="font-size:14px">Front of one GB300 NVL72 rack</text><rect x="${RX}" y="40" width="${RW}" height="555" rx="4" class="rk-b"/>`;
    s +=
      `<g class="node" data-ii="power" tabindex="0" role="button" aria-label="Power shelves"><rect class="hl" x="${RX + 6}" y="48" width="${RW - 12}" height="44"/><rect class="hl" x="${RX + 6}" y="542" width="${RW - 12}" height="46"/>` +
      [0, 1, 2]
        .map(
          (i) =>
            `<rect x="${RX + 14}" y="${52 + i * 13}" width="${RW - 28}" height="10" fill="#8a7d3b"/><rect x="${RX + 14}" y="${547 + i * 13}" width="${RW - 28}" height="10" fill="#8a7d3b"/>`,
        )
        .join('') +
      `</g>`;
    s +=
      `<g class="node" data-ii="ctray" tabindex="0" role="button" aria-label="Compute trays"><rect class="hl" x="${RX + 6}" y="90" width="${RW - 12}" height="176"/><rect class="hl" x="${RX + 6}" y="403" width="${RW - 12}" height="140"/>` +
      ctY
        .map(
          (y, i) =>
            `<rect class="rk-t" x="${RX + 14}" y="${y}" width="${RW - 28}" height="14" rx="1"/><rect x="${RX + 40}" y="${y + 5}" width="${RW - 80}" height="4" fill="url(#pp3)"/><text x="${RX + 20}" y="${y + 11}" data-style="font-size:9.5px;fill:#ddd!important">${i + 1}</text>`,
        )
        .join('') +
      `</g>`;
    s +=
      `<g class="node" data-ii="nvsw" tabindex="0" role="button" aria-label="NVLink switch trays"><rect class="hl" x="${RX + 6}" y="264" width="${RW - 12}" height="138"/>` +
      swY
        .map(
          (y, j) =>
            `<rect x="${RX + 14}" y="${y}" width="${RW - 28}" height="12" rx="1" fill="#2f6b38"/><text x="${RX + 20}" y="${y + 10}" data-style="font-size:9px;fill:#cfe8d2!important">S${j + 1}</text>`,
        )
        .join('') +
      `</g>`;
    s += `<g class="node" data-ii="cool" tabindex="0" role="button" aria-label="Liquid cooling"><rect class="hl" x="${RX - 6}" y="36" width="16" height="562"/><rect class="hl" x="${RX + RW - 10}" y="36" width="16" height="562"/><line class="cool-s" x1="${RX + 5}" y1="44" x2="${RX + 5}" y2="592"/><line class="cool-r" x1="${RX + RW - 5}" y1="44" x2="${RX + RW - 5}" y2="592"/></g>`;
    const lbl = (y, t) =>
      `<text class="ann" x="${RX + RW + 10}" y="${y}" data-style="font-size:13px;fill:var(--ink)!important">${t}</text>`;
    return (
      s +
      lbl(74, 'Power') +
      lbl(180, 'Trays 1–10') +
      lbl(330, '9 NVLink') +
      lbl(346, 'switch trays') +
      lbl(476, 'Trays 11–18') +
      lbl(568, 'Power') +
      `<text class="ann" x="${RX}" y="614">coolant in (blue) / out (orange)</text>`
    );
  }
  function buildRack() {
    let s =
      `<defs><pattern id="pp3" width="7" height="4" patternUnits="userSpaceOnUse"><rect class="pp" width="4.5" height="4"/></pattern></defs>` +
      rackFront();
    s += `<text class="lb" x="390" y="22" data-style="text-anchor:start;font-size:14px">The NVLink domain: 72 GPUs, 18 switch chips, every GPU wired to every chip</text>`;
    let m = '';
    for (let t = 0; t < 18; t++)
      for (let g = 0; g < 4; g++) {
        const a = gP(t, g);
        for (let c = 0; c < 18; c++) m += `M${a[0]} ${a[1]}L${CHX} ${TY(c) + 12}`;
      }
    s += `<path class="mesh" id="mesh" d="${m}"/>`;
    s += `<g class="node" data-ii="nvspine" tabindex="0" role="button" aria-label="NVLink spine"><rect class="hl" x="806" y="38" width="46" height="596"/><rect x="814" y="44" width="30" height="584" rx="3" fill="#b87333" opacity=".85"/><text transform="rotate(-90 834 336)" x="834" y="336" class="lb" data-style="font-size:12.5px;fill:#111!important">NVLink spine: copper cables at the back of the rack</text></g>`;
    s += '<g id="nvsel"></g>';
    s +=
      `<g class="node" data-ii="ctray" tabindex="0" role="button" aria-label="Compute trays">` +
      [...Array(18)]
        .map(
          (_, t) =>
            `<rect class="dev" x="392" y="${TY(t)}" width="226" height="24" rx="2"/><text x="400" y="${TY(t) + 16}" data-style="font-size:12px;font-weight:600">Tray ${t + 1}</text>`,
        )
        .join('') +
      `</g>`;
    for (let t = 0; t < 18; t++)
      for (let g = 0; g < 4; g++)
        s += `<g class="gdot" data-gpu="${t},${g}" tabindex="0" role="button" aria-label="Tray ${t + 1} GPU ${g + 1}"><circle cx="${GD(g)}" cy="${TY(t) + 12}" r="10"/><text x="${GD(g)}" y="${TY(t) + 12.5}">${g + 1}</text></g>`;
    s +=
      `<g class="node" data-ii="nvsw" tabindex="0" role="button" aria-label="NVLink switch trays">` +
      [...Array(9)]
        .map(
          (_, j) =>
            `<rect class="dev" x="${CHX - 8}" y="${TY(2 * j) - 3}" width="200" height="62" rx="3"/><text x="${CHX + 20}" y="${TY(2 * j) + 26}" data-style="font-size:12.5px;font-weight:700">Switch tray ${j + 1}</text><text x="${CHX + 20}" y="${TY(2 * j) + 42}" class="ann" data-style="font-size:11.5px">2 NVLink Switch chips</text>` +
            [0, 1]
              .map(
                (q) =>
                  `<rect x="${CHX - 4}" y="${TY(2 * j + q) + 4}" width="16" height="16" rx="2" fill="#2f6b38"/>`,
              )
              .join(''),
        )
        .join('') +
      `</g>`;
    s += `<text class="ann" x="1262" y="70" data-style="font-size:12px">Each faint line is one</text><text class="ann" x="1262" y="86" data-style="font-size:12px">NVLink link (100 GB/s).</text><text class="ann" x="1262" y="110" data-style="font-size:12px">72 GPUs × 18 links</text><text class="ann" x="1262" y="126" data-style="font-size:12px">= 1,296 links.</text><text class="ann" x="1262" y="160" data-style="font-size:12px">Click GPUs to trace</text><text class="ann" x="1262" y="176" data-style="font-size:12px">a path.</text>`;
    s += '<g id="fx3"></g>';
    $('#rkv').innerHTML = s;
  }
  function rackDraw() {
    const sel = $('#nvsel'),
      M = RMODES[rmode];
    $$('.gdot').forEach((d) => d.classList.remove('a', 'b'));
    $('#mesh').style.opacity = M.all ? 0.22 : '';
    if (M.all) {
      sel.innerHTML = '';
      const o = [];
      for (let i = 0; i < 30; i++) {
        const a = [(i * 7) % 18, (i * 3) % 4],
          b = [(i * 11 + 5) % 18, (i * 5 + 1) % 4],
          c = (i * 13) % 18;
        o.push({ pts: [gP(...a), chP(c), gP(...b)], c: 'gpu', n: 1, sp: 200, r: 3.5 });
      }
      setFlows('#fx3', o);
      return;
    }
    const L18 = (p, cls) => {
      const a = gP(...p);
      return [...Array(18)]
        .map((_, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${CHX}" y2="${TY(c) + 12}" class="${cls}"/>`)
        .join('');
    };
    sel.innerHTML = L18(rpA, 'nvA') + (rpB ? L18(rpB, 'nvB') : '');
    $(`.gdot[data-gpu="${rpA}"]`).classList.add('a');
    if (rpB) $(`.gdot[data-gpu="${rpB}"]`).classList.add('b');
    setFlows(
      '#fx3',
      rpB
        ? [...Array(18)].map((_, c) => ({
            pts: [gP(...rpA), chP(c), gP(...rpB)],
            c: 'gpu',
            n: 1,
            sp: 190,
            r: 4,
          }))
        : [],
    );
  }
  function rackPanel() {
    const M = RMODES[rmode],
      nm = (p) => `GPU ${p[1] + 1} in tray ${p[0] + 1}`;
    const pair = M.all
      ? ''
      : rpB
        ? `<h3>Your path: ${nm(rpA)} → ${nm(rpB)}</h3><p>The data is cut into pieces and sent over all <b>18 NVLink links</b> at once, one through each of the 18 switch chips, then into ${nm(rpB)}'s memory. Each link gives 100 GB/s, so the pair can move up to <b>1.8 TB/s</b> (900 GB/s each way). It takes <b>one switch hop</b>, with no CPU, no PCIe, no network card and no Ethernet or InfiniBand switch involved.</p>`
        : `<h3>${nm(rpA)} selected</h3><p>Its 18 links (green) reach every switch chip. Now click a second GPU.</p>`;
    pw.innerHTML = `<p class="kick">Rack &amp; NVLink: intra-rack GPU-to-GPU traffic</p><h2>${M.t}</h2><div class="cols"><div><p>${M.x}</p>${pair}</div><div><h3>Components on the intra-rack path</h3>${strip(
      [
        ['GPU', 'ti:gpu'],
        ['NVLink ports ×18', 'ti:nvl'],
        ['NVLink spine (copper)', 'ii:nvspine'],
        ['NVLink Switch chip', 'ii:nvsw'],
        ['NVLink spine', 'ii:nvspine'],
        ['GPU, any tray', 'ti:gpu'],
      ],
      'gpu',
    )}<h3>Never touched</h3>${skips(['Grace CPU', 'PCIe', 'ConnectX-8', 'BlueField-3', 'Ethernet / InfiniBand switches'])}<p class="exam"><b>For the NCA-AIIO exam:</b> NVLink <i>scales up</i> (one rack acts like one giant GPU); InfiniBand or Spectrum-X Ethernet <i>scales out</i> (many racks). One NVL72 rack = one NVLink domain of 72 GPUs.</p></div></div>`;
  }
  const strip = (st, c) =>
    `<div class="path">` +
    st
      .map(
        ([l, k], i) =>
          `${i ? '<i>→</i>' : ''}<button class="step" data-style="border-color:var(--f-${c})" data-step="${k}">${l}</button>`,
      )
      .join('') +
    `</div>`;
  const skips = (a) =>
    `<div class="path">` + a.map((x) => `<span class="skip">${x}</span>`).join('') + `</div>`;

  /* ---------- TRAY TAB (NVIDIA Figure 3, redrawn) ---------- */
  const TC = { y: '#f2b600', br: '#c55a11', bl: '#2e75b6', pu: '#7030a0', cl: '#538135', nv: '#1f9d55' };
  const TINFO = {
    gpu: {
      t: 'Blackwell Ultra GPU',
      x: `Four per tray. This is the chip that does the AI maths, with 288 GB of fast HBM3e memory. It has three ways out:<br>• <b>NVLink</b> (18 links, 1.8 TB/s) to the other 71 GPUs in the rack: the intra-rack path.<br>• <b>PCIe Gen6 x16</b> to its own ConnectX-8 SuperNIC, then out to GPUs in other racks: the inter-rack path.<br>• <b>NVLink-C2C</b> to its Grace CPU.`,
    },
    grace: {
      t: 'Grace CPU',
      x: `Two per tray, each paired with two GPUs (one Grace plus two Blackwell GPUs is what NVIDIA calls a superchip). It's an Arm CPU with 72 cores that runs the operating system, prepares data and launches work on the GPUs. It's also the PCIe hub for the BlueField-3 DPU and the boot drive. <b>It is not on the path of GPU-to-GPU traffic</b>, either inside or between racks.`,
    },
    c2c: {
      t: 'NVLink-C2C (purple)',
      x: `A chip-to-chip link between each Grace CPU and its two GPUs. NVIDIA rates NVLink-C2C at 900 GB/s, many times faster than PCIe. It's memory-coherent: the GPU can read and write the CPU's memory almost as if it were its own, which helps with very large models and data that doesn't fit in GPU memory.`,
    },
    clink: {
      t: 'CLinks (green, top)',
      x: `A CPU-to-CPU link joining the two Grace CPUs, so the tray works as one two-socket computer with shared memory. That's how the BlueField-3 DPU, attached to the right-hand Grace, can serve the GPUs on the left side too.`,
    },
    mezz: {
      t: 'ConnectX-8 mezzanine board',
      x: `A mezzanine is a daughter card mounted on top of the main board. Each tray has two, and each carries two ConnectX-8 chips, so four per tray: one for each GPU.`,
    },
    cx8: {
      t: 'ConnectX-8 SuperNIC (E-W)',
      x: `One per GPU, four per tray. Each is an 800 Gb/s network card for the <b>compute fabric</b> (east-west, GPU-to-GPU between racks), and it can break out as 2 × 400 Gb/s. It has a built-in PCIe switch, which is why the GPU (Gen6 x16), the Grace CPU (Gen5 x16) and local NVMe drives (Gen5 x4) all connect to it. With GPUDirect RDMA, data goes GPU memory → PCIe → ConnectX-8 → cable → remote ConnectX-8 → remote GPU memory, without either CPU touching it.`,
    },
    pcie6: {
      t: 'PCIe Gen6 x16 (yellow)',
      x: `The link between each GPU and its own ConnectX-8, about 128 GB/s each way. That's enough to keep an 800 Gb/s (100 GB/s) network port fully fed. It's the first hop of every inter-rack GPU message.`,
    },
    pcie5: {
      t: 'PCIe Gen5 x16 (brown)',
      x: `About 64 GB/s each way. It connects each Grace CPU to the ConnectX-8 chips (so the CPU can use the network and the local NVMe drives too) and connects the right-hand Grace to the BlueField-3 DPU.`,
    },
    pcie4: {
      t: 'PCIe Gen5 x4 (blue)',
      x: `Narrow lanes for drives. "4x Gen5 x4" most likely means up to four links of four lanes each, one per drive. They connect the ConnectX-8 chips to the local NVMe SSDs, and the right-hand Grace to the M.2 boot drive.`,
    },
    nvme: {
      t: 'Local NVMe drives (storage)',
      x: `Fast flash storage inside the tray, used as a local cache or scratch space: staging a dataset, or writing a quick local checkpoint before it's copied to shared storage. They hang off the ConnectX-8's PCIe switch, so a GPU can read them directly (GPUDirect Storage) without going through the CPU.`,
    },
    m2: {
      t: 'M.2 boot drive',
      x: `A small SSD holding the operating system, attached to the right-hand Grace CPU.`,
    },
    dpu: {
      t: 'BlueField-3 B3240 DPU (N-S)',
      x: `One per tray, with 2 × 400 Gb/s ports and PCIe Gen5 x16 to the Grace CPU. It handles <b>north-south</b> traffic: the storage network, plus the user, control and management plane. This is the card that plugs into the <b>compute leaves in the main drawing</b> (port 1 to one leaf, port 2 to its partner). It has its own Arm cores, so it can run networking, storage and security functions without using the host CPUs.`,
    },
    net800: {
      t: '800 Gbps (2 × 400) compute-fabric ports',
      x: `Each ConnectX-8's connection to the compute fabric, through optical transceivers, either as one 800 Gb/s link or split into two 400 Gb/s links. Four per tray means 3.2 Tb/s of east-west bandwidth per tray. On the GPU fabric tab, these are the coloured rail cables.`,
    },
    net400: {
      t: '2 × 400 Gbps DPU ports',
      x: `The BlueField-3's two ports: port 1 to one compute leaf and port 2 to its partner, as in the main drawing. Both are active at once, so a tray keeps working if one leaf fails.`,
    },
    nvl: {
      t: 'NVLink 5 connection (added to this figure)',
      x: `NVIDIA's figure focuses on PCIe and networking, so I've added NVLink here in dashed green to show the full picture. Each GPU has <b>18 NVLink links (1.8 TB/s)</b> leaving the back of the tray through a connector into the rack's copper NVLink spine, then to the 9 NVLink switch trays. <b>This is the intra-rack GPU-to-GPU path.</b>`,
    },
  };
  const TM = [
    {
      t: 'Intra-rack vs inter-rack GPU traffic',
      on: 'gpu nvl p6 mezz cx8 net dest',
      f: 'intra inter',
      x: `Both GPU-to-GPU paths at once. <b data-style="color:var(--f-gpu)">Green</b> goes up through NVLink to GPUs in <b>the same rack</b>. <b data-style="color:var(--f-write)">Orange</b> goes down through PCIe Gen6 to the ConnectX-8 SuperNIC and out to GPUs in <b>other racks</b>. The faded parts, including both Grace CPUs, the C2C links, the BlueField-3 and the drives, are not used by either path.`,
    },
    {
      t: 'Intra-rack only (NVLink)',
      on: 'gpu nvl',
      f: 'intra',
      x: `GPU to NVLink connector to the rack's NVLink spine and switch trays. It's the widest road in the system, and it's used for tensor and expert parallelism and for the first stage of every all-reduce.`,
    },
    {
      t: 'Inter-rack only (compute fabric)',
      on: 'gpu p6 mezz cx8 net dest',
      f: 'inter',
      x: `GPU to PCIe Gen6 x16 to its own ConnectX-8 SuperNIC, then 800 Gb/s out to the compute fabric. With GPUDirect RDMA, the CPU never touches the data. It's used for data-parallel gradient sync, pipeline hand-offs and KV-cache transfer between racks.`,
    },
    {
      t: 'Storage & management (north-south)',
      on: 'net400 dpu p5d graceR graceL clink c2c gpu destD',
      f: 'ns',
      x: `Data from shared storage arrives on the BlueField-3's 2 × 400 Gb/s ports, crosses PCIe Gen5 x16 to the right-hand Grace, and reaches GPU memory over NVLink-C2C. The left-side GPUs are reached through the CLinks between the two CPUs. Management, logins and provisioning use the same door.`,
    },
    {
      t: 'CPU ↔ GPU (C2C)',
      on: 'graceL graceR c2c gpu clink',
      f: 'c2c',
      x: `Each Grace feeds its two GPUs over NVLink-C2C, a fast, memory-coherent link, so the GPU can use CPU memory as extra space.`,
    },
    {
      t: 'Local drives (NVMe, M.2)',
      on: 'gpu p6 mezz cx8 p4 nvme graceR p4m m2',
      f: 'local',
      x: `GPUs read local NVMe SSDs through the ConnectX-8's built-in PCIe switch (GPUDirect Storage), without passing through the CPU. The M.2 drive holds the operating system and hangs off the right-hand Grace.`,
    },
    {
      t: 'Show everything',
      on: '',
      f: '',
      x: `NVIDIA's logical design of one GB300 compute tray, redrawn, plus the NVLink connection (dashed green) that the original figure leaves out. Click any box, line or legend entry.`,
    },
  ];
  let tmode = 0;
  const TP = {
    // figure coordinates
    intra: () =>
      [82, 372, 517, 807].flatMap((x) => [
        {
          pts: [
            [x, 127],
            [x, -20],
          ],
          c: 'gpu',
          n: 3,
          sp: 120,
          r: 4,
        },
        {
          pts: [
            [x + 10, -20],
            [x + 10, 127],
          ],
          c: 'gpu',
          n: 2,
          sp: 120,
          r: 3.5,
        },
      ]),
    inter: () =>
      [
        [
          [82, 181],
          [82, 240],
          [212, 240],
          [212, 300],
          [227, 330],
          [227, 440],
        ],
        [
          [395, 181],
          [395, 272],
          [348, 272],
          [348, 300],
          [332, 330],
          [332, 440],
        ],
        [
          [500, 181],
          [500, 268],
          [545, 268],
          [545, 300],
          [557, 330],
          [557, 440],
        ],
        [
          [808, 181],
          [808, 276],
          [678, 276],
          [678, 300],
          [662, 330],
          [662, 440],
        ],
      ].map((p) => ({ pts: p, c: 'write', n: 3, sp: 110, r: 4 })),
    ns: () => {
      const b = [
        [866, 440],
        [866, 248],
        [702, 248],
        [702, 181],
        [662, 154],
      ];
      return [
        [
          [575, 154],
          [517, 154],
        ],
        [
          [750, 154],
          [807, 154],
        ],
        [
          [662, 127],
          [662, 97],
          [227, 97],
          [227, 154],
          [140, 154],
          [82, 154],
        ],
        [
          [662, 127],
          [662, 97],
          [227, 97],
          [227, 154],
          [315, 154],
          [372, 154],
        ],
      ].map((t) => ({ pts: b.concat(t), c: 'read', n: 3, sp: 110, r: 4 }));
    },
    c2c: () =>
      [
        [
          [227, 154],
          [82, 154],
        ],
        [
          [227, 154],
          [372, 154],
        ],
        [
          [662, 154],
          [517, 154],
        ],
        [
          [662, 154],
          [807, 154],
        ],
        [
          [82, 160],
          [227, 160],
        ],
        [
          [372, 160],
          [227, 160],
        ],
        [
          [517, 160],
          [662, 160],
        ],
        [
          [807, 160],
          [662, 160],
        ],
        [
          [227, 127],
          [227, 97],
          [662, 97],
          [662, 127],
        ],
      ].map((p) => ({ pts: p, c: 'user', n: 2, sp: 80, r: 3.5 })),
    local: () =>
      [
        [
          [82, 181],
          [82, 240],
          [212, 240],
          [212, 300],
          [195, 330],
          [145, 330],
          [145, 402],
        ],
        [
          [395, 181],
          [395, 272],
          [348, 272],
          [348, 300],
          [364, 330],
          [412, 330],
          [412, 402],
        ],
        [
          [500, 181],
          [500, 268],
          [545, 268],
          [545, 300],
          [525, 330],
          [478, 330],
          [478, 402],
        ],
        [
          [808, 181],
          [808, 276],
          [678, 276],
          [678, 300],
          [694, 330],
          [735, 330],
          [735, 402],
        ],
        [
          [690, 181],
          [690, 228],
          [835, 228],
        ],
      ].map((p) => ({ pts: p, c: 'mgmt', n: 2, sp: 90, r: 3.5 })),
  };
  function buildTray() {
    const mk = (id, c) =>
      `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
    let s = `<defs>${mk('aY', TC.y)}${mk('aBr', TC.br)}${mk('aBl', TC.bl)}${mk('aPu', TC.pu)}${mk('aCl', TC.cl)}${mk('aNv', TC.nv)}${mk('aN', '#5b7fc4')}</defs><g transform="translate(0,48)">`;
    const tx = (x, y, lines, cls, fs = 13) =>
      lines
        .map(
          (l, i) =>
            `<text class="${cls}" x="${x}" y="${y + (i - (lines.length - 1) / 2) * (fs + 2)}" data-style="font-size:${fs}px">${l}</text>`,
        )
        .join('');
    const box = (e, ti, x, y, w, h, fill, lines, dark = true, fs = 13) =>
      `<g class="el" data-e="${e}" data-ti="${ti}" tabindex="0" role="button" aria-label="${lines.join(' ')}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#1d1d1b" stroke-width="1.3" rx="2"/>${tx(x + w / 2, y + h / 2 + 1, lines, dark ? 'lb dk' : 'lb wt', fs)}</g>`;
    const ln = (e, ti, pts, c, m, lab) => {
      const d = pts.map((p, j) => (j ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
      return `<g class="el" data-e="${e}" data-ti="${ti}" tabindex="0" role="button"><path class="tw" d="${d}" stroke="${c}" stroke-width="3.2" marker-start="url(#${m})" marker-end="url(#${m})"/><path class="hit" d="${d}"/>${lab || ''}</g>`;
    };
    const lt = (x, y, t, rot, anchor = 'middle') =>
      `<text class="ann" x="${x}" y="${y}" text-anchor="${anchor}" data-style="font-size:12.5px;fill:var(--ink)!important"${rot ? ` transform="rotate(-90 ${x} ${y})"` : ''}>${t}</text>`;
    // NVLink overlay (added)
    s +=
      `<g class="el" data-e="nvl" data-ti="nvl" tabindex="0" role="button"><rect x="25" y="-40" width="840" height="24" rx="3" fill="${TC.nv}"/><text class="lb wt" x="445" y="-27" data-style="font-size:12.5px">NVLink 5 → rack NVLink spine → NVLink switch trays (18 links per GPU)  ·  added, not in NVIDIA's figure</text>` +
      [82, 372, 517, 807]
        .map(
          (x) =>
            `<path class="tw" d="M${x} 127V-16" stroke="${TC.nv}" stroke-width="5" stroke-dasharray="7 4" marker-end="url(#aNv)"/><path class="hit" d="M${x} 127V-16"/>`,
        )
        .join('') +
      `</g>`;
    // mezz boards
    s += `<g class="el" data-e="mezzL" data-ti="mezz" tabindex="0" role="button"><rect x="182" y="285" width="246" height="98" fill="#c9e2b8" opacity=".85" rx="2"/><text class="lb dk" x="305" y="376" data-style="font-size:10.5px;paint-order:stroke;stroke:#c9e2b8;stroke-width:5px">ConnectX-8 Mezz Board</text></g><g class="el" data-e="mezzR" data-ti="mezz" tabindex="0" role="button"><rect x="512" y="285" width="246" height="98" fill="#c9e2b8" opacity=".85" rx="2"/><text class="lb dk" x="635" y="376" data-style="font-size:10.5px;paint-order:stroke;stroke:#c9e2b8;stroke-width:5px">ConnectX-8 Mezz Board</text></g>`;
    // lines
    s += ln(
      'clink',
      'clink',
      [
        [227, 127],
        [227, 97],
        [662, 97],
        [662, 127],
      ],
      TC.cl,
      'aCl',
      `<text class="ann" x="445" y="88" text-anchor="middle" data-style="font-size:13px;fill:${TC.cl}!important;font-weight:600">CLinks</text>`,
    );
    s +=
      ln(
        'c2cL1',
        'c2c',
        [
          [142, 154],
          [178, 154],
        ],
        TC.pu,
        'aPu',
        lt(160, 198, 'C2C'),
      ) +
      ln(
        'c2cL2',
        'c2c',
        [
          [277, 154],
          [313, 154],
        ],
        TC.pu,
        'aPu',
        lt(295, 198, 'C2C'),
      ) +
      ln(
        'c2cR1',
        'c2c',
        [
          [577, 154],
          [613, 154],
        ],
        TC.pu,
        'aPu',
        lt(595, 198, 'C2C'),
      ) +
      ln(
        'c2cR2',
        'c2c',
        [
          [712, 154],
          [748, 154],
        ],
        TC.pu,
        'aPu',
        lt(730, 198, 'C2C'),
      );
    s += ln(
      'p6L1',
      'pcie6',
      [
        [82, 183],
        [82, 240],
        [212, 240],
        [212, 293],
      ],
      TC.y,
      'aY',
      lt(100, 232, 'Gen6 x16', 0, 'start'),
    );
    s += ln(
      'p6L2',
      'pcie6',
      [
        [395, 183],
        [395, 272],
        [348, 272],
        [348, 293],
      ],
      TC.y,
      'aY',
      lt(410, 228, 'Gen6 x16', 1),
    );
    s += ln(
      'p6R1',
      'pcie6',
      [
        [500, 183],
        [500, 268],
        [545, 268],
        [545, 293],
      ],
      TC.y,
      'aY',
      lt(488, 228, 'Gen6 x16', 1),
    );
    s += ln(
      'p6R2',
      'pcie6',
      [
        [808, 183],
        [808, 276],
        [678, 276],
        [678, 293],
      ],
      TC.y,
      'aY',
      lt(782, 270, 'Gen6 x16'),
    );
    s += ln(
      'p5La',
      'pcie5',
      [
        [236, 183],
        [236, 293],
      ],
      TC.br,
      'aBr',
      lt(231, 230, 'Gen5 x16', 1),
    );
    s += ln(
      'p5Lb',
      'pcie5',
      [
        [254, 183],
        [254, 262],
        [318, 262],
        [318, 293],
      ],
      TC.br,
      'aBr',
      lt(266, 230, 'Gen5 x16', 1),
    );
    s += ln(
      'p5Ra',
      'pcie5',
      [
        [640, 183],
        [640, 258],
        [570, 258],
        [570, 293],
      ],
      TC.br,
      'aBr',
      lt(635, 225, 'Gen5 x16', 1),
    );
    s += ln(
      'p5Rb',
      'pcie5',
      [
        [656, 183],
        [656, 293],
      ],
      TC.br,
      'aBr',
      lt(670, 232, 'Gen5 x16', 1),
    );
    s += ln(
      'p5d',
      'pcie5',
      [
        [702, 183],
        [702, 248],
        [866, 248],
        [866, 291],
      ],
      TC.br,
      'aBr',
      lt(790, 242, 'Gen5 x16'),
    );
    s += ln(
      'p4m',
      'pcie4',
      [
        [690, 183],
        [690, 228],
        [833, 228],
      ],
      TC.bl,
      'aBl',
      lt(760, 222, '4x Gen5 x4'),
    );
    s += ln(
      'p4La',
      'pcie4',
      [
        [193, 330],
        [145, 330],
        [145, 400],
      ],
      TC.bl,
      'aBl',
      lt(120, 320, '4x Gen5 x4'),
    );
    s += ln(
      'p4Lb',
      'pcie4',
      [
        [366, 330],
        [412, 330],
        [412, 400],
      ],
      TC.bl,
      'aBl',
      lt(436, 345, '4x Gen5 x4', 1),
    );
    s += ln(
      'p4Ra',
      'pcie4',
      [
        [523, 330],
        [478, 330],
        [478, 400],
      ],
      TC.bl,
      'aBl',
      lt(466, 345, '4x Gen5 x4', 1),
    );
    s += ln(
      'p4Rb',
      'pcie4',
      [
        [696, 330],
        [735, 330],
        [735, 400],
      ],
      TC.bl,
      'aBl',
      lt(748, 320, '4x Gen5 x4'),
    );
    for (const [e, x] of [
      ['netLa', 227],
      ['netLb', 332],
      ['netRa', 557],
      ['netRb', 662],
    ])
      s += ln(
        e,
        'net800',
        [
          [x, 364],
          [x, 440],
        ],
        '#5b7fc4',
        'aN',
        lt(x, 457, '800 Gbps') + lt(x, 472, '(2x 400)'),
      );
    s += ln(
      'net400',
      'net400',
      [
        [866, 364],
        [866, 440],
      ],
      '#5b7fc4',
      'aN',
      lt(866, 457, '2x 400Gbps'),
    );
    s += `<g class="el" data-e="destL" data-ti="net800" tabindex="0" role="button"><text class="lb" x="280" y="497" data-style="font-size:12.5px;fill:var(--f-write)!important">↓ to compute fabric (GPUs in other racks)</text></g><g class="el" data-e="destR" data-ti="net800" tabindex="0" role="button"><text class="lb" x="610" y="497" data-style="font-size:12.5px;fill:var(--f-write)!important">↓ to compute fabric (GPUs in other racks)</text></g><g class="el" data-e="destD" data-ti="net400" tabindex="0" role="button"><text class="lb" x="866" y="497" data-style="font-size:12.5px;fill:var(--f-read)!important">↓ to compute leaves</text></g>`;
    // boxes
    const G = '#6aa84f',
      O = '#d0712a',
      Y = '#ffd966',
      B = '#2e75b6';
    s +=
      box('gpuL1', 'gpu', 25, 127, 115, 54, G, ['Blackwell', 'Ultra GPU']) +
      box('graceL', 'grace', 180, 127, 95, 54, G, ['Grace CPU']) +
      box('gpuL2', 'gpu', 315, 127, 115, 54, G, ['Blackwell', 'Ultra GPU']);
    s +=
      box('gpuR1', 'gpu', 460, 127, 115, 54, G, ['Blackwell', 'Ultra GPU']) +
      box('graceR', 'grace', 615, 127, 95, 54, G, ['Grace CPU']) +
      box('gpuR2', 'gpu', 750, 127, 115, 54, G, ['Blackwell', 'Ultra GPU']);
    s +=
      box('cx8La', 'cx8', 195, 295, 64, 66, O, ['CX-8', 'SuperNIC', '(E-W)'], true, 12) +
      box('cx8Lb', 'cx8', 300, 295, 64, 66, O, ['CX-8', 'SuperNIC', '(E-W)'], true, 12) +
      box('cx8Ra', 'cx8', 525, 295, 64, 66, O, ['CX-8', 'SuperNIC', '(E-W)'], true, 12) +
      box('cx8Rb', 'cx8', 630, 295, 64, 66, O, ['CX-8', 'SuperNIC', '(E-W)'], true, 12);
    s +=
      box('nvmeL1', 'nvme', 115, 402, 60, 32, B, ['NVMe'], false) +
      box('nvmeL2', 'nvme', 382, 402, 60, 32, B, ['NVMe'], false) +
      box('nvmeR1', 'nvme', 448, 402, 60, 32, B, ['NVMe'], false) +
      box('nvmeR2', 'nvme', 705, 402, 60, 32, B, ['NVMe'], false);
    s +=
      box('m2', 'm2', 835, 210, 62, 36, B, ['M.2'], false) +
      box('dpu', 'dpu', 835, 293, 62, 70, Y, ['B3240', 'DPU', '(N-S)'], true, 12);
    // legend
    const lg = (y, c, m, t, ti, dash) =>
      `<g class="el" data-e="lg${ti}" data-ti="${ti}" tabindex="0" role="button"><path class="tw" d="M955 ${y}H1010" stroke="${c}" stroke-width="5"${dash ? ' stroke-dasharray="7 4"' : ''} marker-start="url(#${m})" marker-end="url(#${m})"/><path class="hit" d="M955 ${y}H1010"/><text class="ann" x="1022" y="${y + 4}" data-style="font-size:12.5px;fill:var(--ink)!important">${t}</text></g>`;
    s +=
      lg(20, TC.y, 'aY', 'Up to PCIe Gen6 x16', 'pcie6') +
      lg(45, TC.br, 'aBr', 'Up to PCIe Gen5 x16', 'pcie5') +
      lg(70, TC.bl, 'aBl', 'Up to PCIe Gen5 x4', 'pcie4') +
      lg(95, TC.pu, 'aPu', 'NVLink C2C', 'c2c') +
      lg(120, TC.cl, 'aCl', 'CLinks (CPU ↔ CPU)', 'clink') +
      lg(145, TC.nv, 'aNv', 'NVLink 5 (added)', 'nvl', 1);
    const lb = (y, h, fill, lines, dark, desc, ti) =>
      `<g class="el" data-e="lb${ti}" data-ti="${ti}" tabindex="0" role="button"><rect x="955" y="${y}" width="62" height="${h}" fill="${fill}" stroke="#1d1d1b" rx="2"/>${tx(986, y + h / 2 + 1, lines, dark ? 'lb dk' : 'lb wt', 11)}${desc.map((d, i) => `<text class="ann" x="1028" y="${y + 14 + i * 16}" data-style="font-size:12px;fill:var(--ink)!important">${d}</text>`).join('')}</g>`;
    s +=
      lb(
        195,
        62,
        O,
        ['CX-8', 'SuperNIC', '(E-W)'],
        1,
        ['1×800Gb/s SuperNIC for', 'GPU compute (E-W)', 'Breakout 2×400Gb/s'],
        'cx8',
      ) +
      lb(
        275,
        58,
        Y,
        ['B3240', 'DPU', '(N-S)'],
        1,
        ['2×400Gb/s DPU for storage', 'network and user/control', 'management plane'],
        'dpu',
      ) +
      lb(352, 30, B, ['Storage'], 0, ['PCIe local storage'], 'nvme');
    s += `<text class="ann" x="955" y="420" data-style="font-size:12px">Redrawn from NVIDIA's "Sample logical</text><text class="ann" x="955" y="436" data-style="font-size:12px">design for the compute tray".</text>`;
    s += '<g id="fx4"></g></g>';
    $('#tray').innerHTML = s;
  }
  const TSET = {
    gpu: 'gpuL1 gpuL2 gpuR1 gpuR2',
    p6: 'p6L1 p6L2 p6R1 p6R2',
    mezz: 'mezzL mezzR',
    cx8: 'cx8La cx8Lb cx8Ra cx8Rb',
    net: 'netLa netLb netRa netRb',
    dest: 'destL destR',
    c2c: 'c2cL1 c2cL2 c2cR1 c2cR2',
    p4: 'p4La p4Lb p4Ra p4Rb',
    nvme: 'nvmeL1 nvmeL2 nvmeR1 nvmeR2',
  };
  function trayApply() {
    const M = TM[tmode],
      svg = $('#tray');
    const on = new Set(
      M.on
        .split(' ')
        .filter(Boolean)
        .flatMap((k) => (TSET[k] || k).split(' ')),
    );
    svg.classList.toggle('dim', on.size > 0);
    $$('#tray .el').forEach((el) =>
      el.classList.toggle(
        'on',
        on.has(el.dataset.e) || el.dataset.e.startsWith('lb') || el.dataset.e.startsWith('lg'),
      ),
    );
    setFlows(
      '#fx4',
      M.f
        .split(' ')
        .filter(Boolean)
        .flatMap((k) => TP[k]()),
    );
    const intra = strip(
      [
        ['GPU', 'ti:gpu'],
        ['NVLink ×18', 'ti:nvl'],
        ['NVLink spine', 'ii:nvspine'],
        ['NVLink Switch', 'ii:nvsw'],
        ['GPU, same rack', 'ti:gpu'],
      ],
      'gpu',
    );
    const inter = strip(
      [
        ['GPU', 'ti:gpu'],
        ['PCIe Gen6 x16', 'ti:pcie6'],
        ['ConnectX-8', 'ti:cx8'],
        ['800G optics', 'ti:net800'],
        ['Rail leaf', 'fi:railleaf'],
        ['Spine', 'fi:cspine'],
        ['Rail leaf', 'fi:railleaf'],
        ['ConnectX-8', 'ti:cx8'],
        ['PCIe Gen6', 'ti:pcie6'],
        ['GPU, other rack', 'ti:gpu'],
      ],
      'write',
    );
    const bars =
      `<h3>How wide is each road? (per GPU, each direction)</h3>` +
      [
        ['NVLink (intra-rack)', 900, 'gpu'],
        ['PCIe Gen6 x16 (GPU → CX-8)', 128, 'user'],
        ['ConnectX-8 network (inter-rack)', 100, 'write'],
        ['BlueField-3, shared by 4 GPUs', 25, 'read'],
      ]
        .map(
          ([l, v, c]) =>
            `<div class="bar"><span>${l}</span><b><i data-style="width:${v / 9}%;background:var(--f-${c})"></i></b><em>${v} GB/s</em></div>`,
        )
        .join('') +
      `<p class="hint">Approximate. NVLink is 1.8 TB/s per GPU counting both directions; 800 Gb/s = 100 GB/s.</p>`;
    pw.innerHTML = `<p class="kick">Compute tray: NVIDIA's figure, redrawn and clickable</p><h2>${M.t}</h2><div class="cols"><div><p>${M.x}</p><h3><span class="dot" data-style="background:var(--f-gpu)"></span> Intra-rack GPU → GPU uses</h3>${intra}<p class="hint">Skips: Grace CPU, PCIe, ConnectX-8, BlueField-3, network switches.</p><h3><span class="dot" data-style="background:var(--f-write)"></span> Inter-rack GPU → GPU uses</h3>${inter}<p class="hint">Skips: Grace CPU, C2C, BlueField-3. Software often makes one NVLink hop first, to reach the GPU on the right rail (see GPU fabric tab).</p></div><div>${bars}<p class="exam"><b>For the NCA-AIIO exam:</b> ConnectX-8 SuperNIC = east-west compute fabric (one per GPU). BlueField-3 DPU = north-south storage and management. GPUDirect RDMA lets NICs read and write GPU memory directly.</p></div></div>`;
  }

  /* ---------- FABRIC TAB ---------- */
  const gx0 = (k) => 22 + k * 345,
    spX = (k, s) => gx0(k) + 22 + s * 50,
    lfX = (k, r) => gx0(k) + 12 + r * 39,
    rkX = (r) => 22 + r * 172;
  const rp = (r, k) => [rkX(r) + 29 + k * 34, 440],
    rin = (r, k) => [rkX(r) + 29 + k * 34, 478],
    lb_ = (k, r) => [lfX(k, r) + 16, 274],
    lt_ = (k, r) => [lfX(k, r) + 16, 250],
    sb = (k, s) => [spX(k, s) + 20, 128],
    st_ = (k, s) => [spX(k, s) + 20, 104];
  const rail = (r1, r2, k, s) => [
    rin(r1, k),
    rp(r1, k),
    lb_(k, r1),
    lt_(k, r1),
    sb(k, s),
    lt_(k, r2),
    lb_(k, r2),
    rp(r2, k),
    rin(r2, k),
  ];
  const FINFO = {
    railgrp: {
      t: 'Rail group (spine-leaf group)',
      x: `One per rail, so four per scalable unit, because each tray has four GPUs and four ConnectX-8s. The Rail 1 group carries traffic for GPU 1 of every tray in the SU, Rail 2 for GPU 2, and so on. Each group is its own small, non-blocking fat tree. In NVIDIA's published GB200 SuperPOD design, that's 8 leaves (one per rack) and 6 spines per group.`,
    },
    railleaf: {
      t: 'Rail leaf switch',
      x: `One per rack per rail. The 18 ConnectX-8 ports for rail k in rack r plug into it, one per tray. Same rail in the same rack is one hop; the same rail in another rack is leaf → spine → leaf. In a GB300 SuperPOD these are InfiniBand (Quantum-X800) or Spectrum-X Ethernet switches at 800 Gb/s.`,
    },
    cspine: {
      t: 'Compute spine switch',
      x: `It connects all the leaves in its rail group. Every leaf links to every spine, so there are many equal paths, and adaptive routing sprays packets across them to avoid hot spots. Spines also uplink to the core layer for jobs that span several SUs.`,
    },
    frack: {
      t: 'A rack, seen from the compute fabric',
      x: `The four coloured ports on top are the rack's four rails. Each stands for 18 cables, one from each tray's ConnectX-8 for that GPU number. So a rack sends 72 cables into the compute fabric (more if the 2 × 400 breakout is used).`,
    },
    core: {
      t: 'Core layer (to other SUs)',
      x: `It joins scalable units together. NVIDIA's GB200 design attaches each SU to 6 core groups and scales to 16 SUs (9,216 GPUs). Traffic between SUs goes leaf → spine → core → spine → leaf.`,
    },
    cable: {
      t: 'Rail cables',
      x: `Each coloured line in this drawing stands for 18 real cables, one per tray. Rail-optimized cabling means GPU 1 of every tray in a rack lands on the same leaf, so collective operations that run "per rail" stay within one rail group.`,
    },
  };
  const FM = [
    {
      t: 'Same rail, different racks',
      x: `GPU 1 of a tray in Rack 1 sends to GPU 1 of a tray in Rack 5. The path is ConnectX-8 → Rail 1 leaf (Rack 1) → any Rail 1 spine → Rail 1 leaf (Rack 5) → ConnectX-8: three switch hops. Packets are spread over all six spines (watch the dots take different spines), so no single cable becomes the bottleneck.`,
      hops: [
        ['ConnectX-8', 'ti:cx8'],
        ['Rail leaf', 'fi:railleaf'],
        ['Spine', 'fi:cspine'],
        ['Rail leaf', 'fi:railleaf'],
        ['ConnectX-8', 'ti:cx8'],
      ],
      f: () => [0, 1, 2, 3, 4, 5].map((s) => ({ pts: rail(0, 4, 0, s), c: 'gpu', n: 1, sp: 220, r: 4.5 })),
    },
    {
      t: 'Different rails: hop over NVLink first',
      x: `GPU 1 in Rack 1 needs to reach GPU 3 in Rack 5, but they sit on different rail groups. Rather than crossing between groups high up in the network, the NCCL library first moves the data over NVLink inside Rack 1 to GPU 3 (green), then sends it on the Rail 3 group (purple). This trick, called PXN, keeps rail traffic within its own rail group.`,
      hops: [
        ['GPU 1', 'ti:gpu'],
        ['NVLink', 'ii:nvsw'],
        ['GPU 3, same tray', 'ti:gpu'],
        ['ConnectX-8 #3', 'ti:cx8'],
        ['Rail 3 leaf', 'fi:railleaf'],
        ['Spine', 'fi:cspine'],
        ['Rail 3 leaf', 'fi:railleaf'],
        ['GPU 3, Rack 5', 'ti:gpu'],
      ],
      f: () => [
        { pts: [rin(0, 0), [rkX(0) + 63, 500], rin(0, 2)], c: 'gpu', n: 3, sp: 90, r: 4.5 },
        ...[0, 2, 4].map((s) => ({ pts: rail(0, 4, 2, s), c: 'user', n: 1, sp: 220, r: 4.5 })),
      ],
    },
    {
      t: 'All-reduce across all racks',
      x: `Data-parallel training: after each step, every rack must share its gradients with every other rack. All four rail groups work at the same time, each carrying its own slice, so the rack's full 4 × 800 Gb/s per tray is used. This is the heaviest inter-rack pattern in training.`,
      hops: [
        ['ConnectX-8 ×4', 'ti:cx8'],
        ['4 rail groups in parallel', 'fi:railgrp'],
      ],
      f: () => {
        const o = [];
        for (let k = 0; k < 4; k++)
          for (let r = 0; r < 8; r++)
            o.push({ pts: rail(r, (r + 1) % 8, k, (r + k) % 6), c: RC[k], n: 1, sp: 240, r: 3.8 });
        return o;
      },
    },
    {
      t: 'Pipeline parallel',
      x: `The model is cut into stages across racks, like an assembly line: Rack 1 passes activations to Rack 2, Rack 2 to Rack 3, and gradients flow back. It's point-to-point between neighbours, lighter than all-reduce, but a slow hand-off stalls the whole line.`,
      hops: [
        ['Rack n', 'fi:frack'],
        ['Leaf', 'fi:railleaf'],
        ['Spine', 'fi:cspine'],
        ['Leaf', 'fi:railleaf'],
        ['Rack n+1', 'fi:frack'],
      ],
      f: () => {
        const o = [];
        for (let r = 0; r < 7; r++) {
          o.push({ pts: rail(r, r + 1, 0, r % 6), c: 'gpu', n: 1, sp: 200, r: 4 });
          o.push({ pts: rail(r + 1, r, 1, (r + 2) % 6), c: 'read', n: 1, sp: 200, r: 4 });
        }
        return o;
      },
    },
    {
      t: 'Jobs bigger than one SU',
      x: `A job spanning several SUs must climb to the core layer: leaf → spine → core → spine → leaf. The fabric is built non-blocking so this still runs at full speed. Schedulers still try to place tightly coupled work close together.`,
      hops: [
        ['Leaf', 'fi:railleaf'],
        ['Spine', 'fi:cspine'],
        ['Core', 'fi:core'],
        ['Spine (other SU)', 'fi:cspine'],
        ['Leaf', 'fi:railleaf'],
      ],
      f: () => {
        const o = [];
        for (let k = 0; k < 4; k++)
          for (let r = 0; r < 8; r += 2) {
            const s = (k + r) % 6;
            o.push({
              pts: [rin(r, k), rp(r, k), lb_(k, r), lt_(k, r), sb(k, s), st_(k, s), [spX(k, s) + 20, 34]],
              c: RC[k],
              n: 1,
              sp: 220,
              r: 3.8,
            });
          }
        return o;
      },
    },
    {
      t: 'Inference: KV-cache hand-off',
      x: `With disaggregated serving, "prefill" GPUs (reading the prompt) in Racks 1–2 hand the prompt's KV cache to "decode" GPUs (writing the answer) in Racks 5–6 over the compute fabric. It's latency-sensitive east-west traffic inside an inference cluster.`,
      hops: [
        ['Prefill rack', 'fi:frack'],
        ['Leaf', 'fi:railleaf'],
        ['Spine', 'fi:cspine'],
        ['Leaf', 'fi:railleaf'],
        ['Decode rack', 'fi:frack'],
      ],
      f: () => {
        const o = [];
        for (let k = 0; k < 4; k++)
          for (const r of [0, 1])
            o.push({ pts: rail(r, r + 4, k, (k * 2 + r) % 6), c: 'user', n: 1, sp: 230, r: 4 });
        return o;
      },
    },
  ];
  let fmode = 0;
  function buildFabric() {
    let s = `<text class="lb" x="22" y="20" data-style="text-anchor:start;font-size:14px">Compute fabric (east-west) for one SU: 4 rail groups, each a small leaf-spine fat tree</text>`;
    s += `<g class="node" data-fi="core" tabindex="0" role="button" aria-label="Core layer"><rect class="hl" x="1080" y="2" width="310" height="28"/><text class="ann" x="1384" y="22" text-anchor="end" data-style="font-size:12.5px;fill:var(--ink)!important">↑ to core layer and other SUs</text></g>`;
    for (let k = 0; k < 4; k++) {
      const x0 = gx0(k);
      let ls = '';
      for (let r = 0; r < 8; r++)
        for (let q = 0; q < 6; q++) {
          const a = lt_(k, r),
            b = sb(k, q);
          ls += `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
        }
      s += `<g class="node" data-fi="railgrp" tabindex="0" role="button" aria-label="Rail ${k + 1} group"><rect class="hl" x="${x0}" y="44" width="330" height="248"/><rect x="${x0}" y="44" width="330" height="248" rx="4" fill="var(--plane)" stroke="${RCV[k]}" stroke-width="2"/><text class="lb" x="${x0 + 12}" y="62" data-style="text-anchor:start;font-size:13px">Rail ${k + 1} group <tspan data-style="font-weight:400;fill:var(--muted)">(GPU ${k + 1} of every tray)</tspan></text><path d="${ls}" stroke="var(--lgr)" stroke-width=".8" fill="none" opacity=".7"/>`;
      for (let q = 0; q < 6; q++)
        s += `<line x1="${spX(k, q) + 20}" y1="104" x2="${spX(k, q) + 20}" y2="40" stroke="var(--lgr)" stroke-width=".8" stroke-dasharray="2 3"/>`;
      s +=
        `</g><g class="node" data-fi="cspine" tabindex="0" role="button" aria-label="Spines">` +
        [0, 1, 2, 3, 4, 5]
          .map(
            (q) =>
              `<rect class="body" x="${spX(k, q)}" y="104" width="40" height="24" rx="2"/><text class="lb" x="${spX(k, q) + 20}" y="116" data-style="font-size:10.5px">S${q + 1}</text>`,
          )
          .join('') +
        `</g>`;
      s +=
        `<g class="node" data-fi="railleaf" tabindex="0" role="button" aria-label="Rail leaves">` +
        [...Array(8)]
          .map(
            (_, r) =>
              `<rect class="body" x="${lfX(k, r)}" y="250" width="32" height="24" rx="2"/><text class="lb" x="${lfX(k, r) + 16}" y="262" data-style="font-size:10px">L${r + 1}</text>`,
          )
          .join('') +
        `</g>`;
    }
    s += `<text class="ann" x="22" y="306" data-style="font-size:12px">S = spine, L = leaf (L1 serves Rack 1, L2 Rack 2…). Counts follow NVIDIA's published GB200 SuperPOD layout.</text>`;
    let cab = '';
    for (let r = 0; r < 8; r++)
      for (let k = 0; k < 4; k++) {
        const a = rp(r, k),
          b = lb_(k, r);
        cab += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${RCV[k]}" stroke-width="1.6" opacity=".55" fill="none"/>`;
      }
    s += `<g class="node" data-fi="cable" tabindex="0" role="button" aria-label="Rail cables">${cab}</g>`;
    s +=
      `<g class="node" data-fi="frack" tabindex="0" role="button" aria-label="Racks">` +
      [...Array(8)]
        .map(
          (_, r) =>
            `<rect class="rk-b" x="${rkX(r)}" y="440" width="150" height="160" rx="3"/>` +
            [...Array(18)]
              .map(
                (_, i) =>
                  `<rect class="rk-t" x="${rkX(r) + 10}" y="${496 + i * 5.4}" width="130" height="3.4"/>`,
              )
              .join('') +
            [0, 1, 2, 3]
              .map(
                (k) =>
                  `<rect x="${rkX(r) + 18 + k * 34}" y="436" width="22" height="12" rx="2" fill="${RCV[k]}"/><text x="${rkX(r) + 29 + k * 34}" y="470" data-style="font-size:10px;fill:#ddd!important;text-anchor:middle">G${k + 1}</text>`,
              )
              .join('') +
            `<text class="sm" x="${rkX(r) + 75}" y="620">Rack ${r + 1}</text>`,
        )
        .join('') +
      `</g>`;
    s += `<text class="ann" x="22" y="400" data-style="font-size:12px">Each coloured line = 18 cables (one per tray). G1–G4 = GPU number on every tray = rail.</text>`;
    s += '<g id="fx5"></g>';
    $('#fab').innerHTML = s;
  }
  function fabricApply() {
    const M = FM[fmode];
    setFlows('#fx5', M.f());
    pw.innerHTML = `<p class="kick">GPU fabric: inter-rack GPU-to-GPU traffic</p><h2>${M.t}</h2><div class="cols"><div><p>${M.x}</p><h3>Hops</h3>${strip(M.hops, 'write')}</div><div><h3>What "rail-optimized" means</h3><p>Every tray has four GPUs, and each GPU has its own ConnectX-8. All the "GPU 1"s in the scalable unit are cabled into the Rail 1 group, all the "GPU 2"s into Rail 2, and so on. AI collectives naturally run per rail, so most traffic stays inside one small group of switches.</p><p class="hint">GB300 SuperPODs use either Quantum-X800 InfiniBand or Spectrum-X Ethernet here; exact switch counts depend on that choice and the plane design.</p><p class="exam"><b>For the NCA-AIIO exam:</b> rail-optimized, non-blocking fat-tree; GPUDirect RDMA; NCCL for collectives (all-reduce, all-to-all). InfiniBand uses UFM and a Subnet Manager.</p></div></div>`;
  }

  /* ---------- particle engine ---------- */
  let flows = [],
    t0 = performance.now();
  function geo(pts) {
    const seg = [];
    let T = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      seg.push(d);
      T += d;
    }
    return { pts, seg, T: T || 1 };
  }
  function at(g, f) {
    let d = f * g.T;
    for (let i = 0; i < g.seg.length; i++) {
      if (d <= g.seg[i] || i === g.seg.length - 1) {
        const q = g.seg[i] ? Math.min(1, d / g.seg[i]) : 0,
          a = g.pts[i],
          b = g.pts[i + 1];
        return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
      }
      d -= g.seg[i];
    }
    return g.pts[0];
  }
  function setFlows(layerSel, list) {
    const layer = $(layerSel);
    ['#fx1', '#fx3', '#fx4', '#fx5'].forEach((q) => {
      const e = $(q);
      if (e) e.innerHTML = '';
    });
    flows = list.map((f) => {
      let pts = f.pts;
      if (!pts) {
        let ids = f.p;
        if (f.stop != null) ids = ids.slice(0, f.stop + 1);
        pts = idsPts(ids);
      }
      const g = geo(pts),
        dots = [];
      for (let i = 0; i < f.n; i++) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', f.r || 4);
        c.setAttribute('class', 'f f-' + f.c);
        layer.appendChild(c);
        dots.push({ el: c, off: i / f.n + ((pts[0][0] * 7 + pts[0][1] * 3) % 100) / 400 });
      }
      return { g, dots, sp: f.sp || 150, blocked: f.stop != null };
    });
    draw(performance.now());
  }
  function draw(now) {
    const s = (now - t0) / 1000;
    for (const F2 of flows)
      for (const d of F2.dots) {
        const p = RM ? (d.off % 1) * 0.92 : (d.off + (s * F2.sp) / F2.g.T) % 1,
          [x, y] = at(F2.g, p);
        d.el.setAttribute('cx', x.toFixed(1));
        d.el.setAttribute('cy', y.toFixed(1));
        if (F2.blocked) {
          d.el.classList.toggle('dead', p > 0.72);
          d.el.style.opacity = p > 0.85 ? ((1 - p) / 0.15).toFixed(2) : 1;
        }
      }
  }
  function loop(now) {
    if (!RM) draw(now);
    phaseTick(now);
    requestAnimationFrame(loop);
  }

  /* ---------- state + UI ---------- */
  let tab = 'explore',
    sel = null,
    scen = 0,
    broken = false,
    wl = 0,
    ph = 0,
    phStart = 0,
    auto = true,
    im = 0,
    tourI = -1;
  const pw = $('#pw'),
    ctrl = $('#ctrl');
  function clearStates() {
    $$('#net .node').forEach((n) => n.classList.remove('sel', 'down', 'warn'));
    $$('#net .link').forEach((l) => l.classList.remove('on', 'down', 'flap'));
    $('#net').classList.remove('dim');
  }
  function select(key, fromClick) {
    sel = key;
    $$('#net .node').forEach((n) => n.classList.toggle('sel', n.dataset.k === key));
    const ids = Object.keys(N).filter((id) => N[id].k === key);
    if (tab === 'explore') {
      $('#net').classList.toggle('dim', ids.length > 0);
      $$('#net .link').forEach((el) => {
        const l = L[+el.dataset.i];
        el.classList.toggle('on', ids.includes(l.a) || ids.includes(l.b));
      });
    }
    showComp(key);
    if (fromClick) {
      const r = $('#panel').getBoundingClientRect();
      if (r.top > innerHeight - 140)
        $('#panel').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    }
  }
  function backBtn() {
    return tab === 'explore'
      ? ''
      : `<button class="btn alt back" id="backB">← Back to the ${tab === 'failures' ? 'scenario' : tab === 'traffic' ? 'workload' : 'view'}</button>`;
  }
  function showComp(key) {
    const d = INFO[key];
    if (!d) return;
    pw.innerHTML =
      backBtn() +
      `<p class="kick">${d.k}</p><h2>${d.t}</h2><div class="cols"><div><h3>What it is</h3><p>${d.what}</p><h3>Why we need it</h3><p>${d.why}</p><h3>How it works</h3><p>${d.how}</p></div><div><h3>How it connects</h3><ul class="conn">${d.conn.map(([id, tx]) => `<li><button class="go" data-go="${id}">${INFO[id].t}</button> ${tx}</li>`).join('')}</ul><div class="ana"><h3>Think of it as</h3><p>${d.ana}</p></div><p class="exam"><b>For the NCA-AIIO exam:</b> ${d.exam}</p>${tab === 'explore' && tourI >= 0 ? `<p data-style="margin-top:14px"><button class="btn alt" id="tPrev">← Previous</button> <button class="btn" id="tNext">Next: ${tourI < TOUR.length - 1 ? INFO[TOUR[tourI + 1]].t : 'finish'} →</button></p>` : ''}</div></div>`;
  }
  function showLink(ty) {
    const d = LINFO[ty];
    if (tab === 'explore') {
      clearStates();
      $('#net').classList.add('dim');
      $$('#net .link').forEach((el) => el.classList.toggle('on', el.dataset.ty === ty));
    }
    pw.innerHTML =
      backBtn() +
      `<p class="kick">Cable type</p><h2>${d.t}</h2><p>${d.x}</p><p class="exam"><b>Reading the drawing:</b> colour and dash pattern encode speed and link count. Lines highlighted above are every link of this type.</p>`;
  }
  function sevHTML(n) {
    return `<span class="sev">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  }
  function renderCtrl() {
    const leg = $('#legend');
    if (tab === 'explore') {
      ctrl.innerHTML = `<button class="btn" id="tourB">${tourI >= 0 ? 'Restart tour' : 'Start guided tour'}</button><button class="chip" id="ovB">Overview</button><span class="hint" data-style="margin:0">or click any part of the drawing</span>`;
      leg.innerHTML =
        `<span class="kick" data-style="margin:0">Cable legend:</span>` +
        Object.entries(LINFO)
          .map(([k, v]) => {
            const [c, w, dsh] = LT[k];
            return `<button class="lg" data-lt="${k}"><svg width="34" height="10"><line x1="1" y1="5" x2="33" y2="5" class="${c}" stroke-width="${Math.min(w, 4)}"${dsh ? ` stroke-dasharray="${dsh}"` : ''}/></svg><span>${v.t.replace(/ \(.*\)/, '')}</span></button>`;
          })
          .join('');
    } else if (tab === 'failures') {
      ctrl.innerHTML =
        S.map(
          (s, i) =>
            `<button class="chip" aria-pressed="${i === scen}" data-sc="${i}">${sevHTML(s.sev)}${s.t}</button>`,
        ).join('') +
        `<div data-style="width:100%;display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px"><button class="btn ${broken ? 'alt' : 'break'}" id="brk">${broken ? 'Repair it' : 'Break it'}</button><span class="status ${broken ? 'bad' : ''}">${broken ? 'Failed: watch how the network reacts' : 'Healthy: watch normal traffic, then press Break it'}</span></div>`;
      leg.innerHTML =
        flowLegend() +
        `<span class="lg"><span class="dot" data-style="background:var(--red)"></span><span>Failed / blocked</span></span><span class="lg"><span class="dot" data-style="background:var(--amber)"></span><span>Affected</span></span>`;
    } else if (tab === 'traffic') {
      const w = W[wl];
      ctrl.innerHTML =
        W.map(
          (x, i) => `<button class="chip" aria-pressed="${i === wl}" data-wl="${i}">${x.t}</button>`,
        ).join('') +
        `<div class="phases" data-style="margin-top:6px"><span class="kick" data-style="margin:0 4px 0 0">Phases:</span>${w.ph.map((p, i) => `<button class="chip ph" aria-pressed="${i === ph}" data-ph="${i}">${i + 1}. ${p.n}<b></b></button>`).join('')}${w.ph.length > 1 ? `<button class="btn alt" id="autoB">${auto ? 'Pause cycling' : 'Auto-cycle phases'}</button>` : ''}</div>`;
      leg.innerHTML =
        flowLegend() + `<span class="hint" data-style="margin:0">More dots and faster = more data.</span>`;
    } else if (tab === 'rack') {
      ctrl.innerHTML = RMODES.map(
        (x, i) => `<button class="chip" aria-pressed="${i === rmode}" data-rm="${i}">${x.t}</button>`,
      ).join('');
      leg.innerHTML = `<span class="lg"><span class="dot" data-style="background:var(--f-gpu)"></span><span>GPU A and its 18 links</span></span><span class="lg"><span class="dot" data-style="background:var(--f-read)"></span><span>GPU B and its 18 links</span></span><span class="lg"><span class="dot" data-style="background:#b87333"></span><span>Copper NVLink spine</span></span><span class="hint" data-style="margin:0">Click GPUs (numbered circles) to trace a path.</span>`;
    } else if (tab === 'tray') {
      ctrl.innerHTML = TM.map(
        (x, i) => `<button class="chip" aria-pressed="${i === tmode}" data-tm="${i}">${x.t}</button>`,
      ).join('');
      leg.innerHTML = `<span class="lg"><span class="dot" data-style="background:var(--f-gpu)"></span><span>Intra-rack GPU traffic (NVLink)</span></span><span class="lg"><span class="dot" data-style="background:var(--f-write)"></span><span>Inter-rack GPU traffic (ConnectX-8)</span></span><span class="lg"><span class="dot" data-style="background:var(--f-read)"></span><span>Storage / north-south</span></span><span class="lg"><span class="dot" data-style="background:var(--f-user)"></span><span>CPU ↔ GPU</span></span><span class="lg"><span class="dot" data-style="background:var(--f-mgmt)"></span><span>Local drives</span></span>`;
    } else {
      ctrl.innerHTML = FM.map(
        (x, i) => `<button class="chip" aria-pressed="${i === fmode}" data-fm="${i}">${x.t}</button>`,
      ).join('');
      leg.innerHTML =
        ['Rail 1', 'Rail 2', 'Rail 3', 'Rail 4']
          .map(
            (t, k) =>
              `<span class="lg"><span class="dot" data-style="background:${RCV[k]}"></span><span>${t}</span></span>`,
          )
          .join('') +
        `<span class="hint" data-style="margin:0">Click switches, racks or cables for explanations.</span>`;
    }
  }
  const flowLegend = () =>
    FLEG.map(
      ([c, t]) =>
        `<span class="lg"><span class="dot f-${c}" data-style="background:var(--f-${c})"></span><span>${t}</span></span>`,
    ).join('');
  function applyScenario() {
    clearStates();
    const s = S[scen];
    if (broken) {
      (s.down || []).forEach((id) => {
        $(`#net .node[data-id="${id}"]`).classList.add('down');
        L.forEach((l, i) => {
          if (l.a === id || l.b === id) $(`#net .link[data-i="${i}"]`).classList.add('down');
        });
      });
      (s.warn || []).forEach((id) => $(`#net .node[data-id="${id}"]`).classList.add('warn'));
      (s.downLinks || []).forEach(([a, b]) =>
        $(`#net .link[data-i="${L.indexOf(linkOf(a, b))}"]`).classList.add('down'),
      );
      (s.flap || []).forEach(([a, b]) =>
        $(`#net .link[data-i="${L.indexOf(linkOf(a, b))}"]`).classList.add('flap'),
      );
    }
    setFlows('#fx1', broken ? s.after() : s.before());
    pw.innerHTML = `<p class="kick">Failure scenario ${scen + 1} of ${S.length}</p><h2>${s.t}</h2><div class="cols"><div><h3>What breaks</h3><p>${s.what}</p><h3>What happens next, automatically</h3><p>${s.auto}</p><h3>Who notices</h3><p>${s.notice}</p></div><div><h3>Impact</h3><div class="meter">${[1, 2, 3, 4].map((i) => `<i class="${i <= s.sev ? 'on' : ''}"></i>`).join('')}</div><p class="sevl">${SEVL[s.sev]}</p><h3>How operators fix it</h3><p>${s.fix}</p><div class="ana"><h3>The lesson</h3><p>${s.lesson}</p></div>${broken ? '' : `<p data-style="margin-top:14px"><button class="btn break" id="brk2">Break it</button></p>`}</div></div>`;
  }
  function applyWorkload() {
    clearStates();
    const w = W[wl],
      p = w.ph[ph];
    setFlows('#fx1', p.f());
    phStart = performance.now();
    pw.innerHTML = `<p class="kick">Workload traffic pattern</p><h2>${w.t}</h2><div class="tags">${w.tags.map((t) => `<span>${t}</span>`).join('')}</div><div class="cols"><div><p>${w.d}</p><h3>Now showing: phase ${ph + 1}, ${p.n}</h3><p>${p.x}</p>${w.ph.length > 1 ? `<h3>All phases</h3><ol>${w.ph.map((q) => `<li><b>${q.n}:</b> ${q.x.split('. ')[0]}.</li>`).join('')}</ol>` : ''}</div><div><h3>The pattern in one line</h3><p>${w.pat}</p><h3>What the network must be good at</h3><p>${w.need}</p><div class="ana"><h3>Watch out</h3><p>${w.watch}</p></div></div></div>`;
  }
  function phaseTick(now) {
    if (tab !== 'traffic') return;
    const w = W[wl];
    const el = $$('.ph b')[ph];
    if (!el) return;
    const e = (now - phStart) / 1000,
      dur = w.ph[ph].s;
    el.style.width = Math.min(100, (e / dur) * 100) + '%';
    if (auto && w.ph.length > 1 && e > dur) {
      ph = (ph + 1) % w.ph.length;
      renderCtrl();
      applyWorkload();
    }
  }
  function modeApply() {
    if (tab === 'rack') {
      rackDraw();
      rackPanel();
    } else if (tab === 'tray') trayApply();
    else if (tab === 'fabric') fabricApply();
  }
  function infoPanel(d, k) {
    pw.innerHTML = backBtn() + `<p class="kick">${k}</p><h2>${d.t}</h2><p>${d.x}</p>`;
    const r = $('#panel').getBoundingClientRect();
    if (r.top > innerHeight - 140)
      $('#panel').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  }
  function setTab(t, noHash) {
    tab = t;
    $$('.tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === t));
    $('#fw1').hidden = !['explore', 'failures', 'traffic'].includes(t);
    $('#fw2').hidden = t !== 'rack';
    $('#fw3').hidden = t !== 'tray';
    $('#fw4').hidden = t !== 'fabric';
    clearStates();
    flows = [];
    ['#fx1', '#fx3', '#fx4', '#fx5'].forEach((q) => ($(q).innerHTML = ''));
    if (t === 'explore') {
      tourI = -1;
      pw.innerHTML = OVERVIEW;
    }
    if (t === 'failures') {
      broken = false;
      applyScenario();
    }
    if (t === 'traffic') {
      ph = 0;
      applyWorkload();
    }
    if (['rack', 'tray', 'fabric'].includes(t)) modeApply();
    renderCtrl();
    if (!noHash)
      try {
        history.replaceState(null, '', '#' + t);
      } catch (e) {}
  }
  function tour(i) {
    tourI = Math.max(0, i);
    if (tourI >= TOUR.length) {
      tourI = -1;
      clearStates();
      pw.innerHTML = OVERVIEW;
      renderCtrl();
      return;
    }
    select(TOUR[tourI]);
    renderCtrl();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button,.node,.link,.el,.gdot');
    if (!t) return;
    if (t.dataset.tab) {
      setTab(t.dataset.tab);
      return;
    }
    if (t.dataset.tabGo) {
      setTab(t.dataset.tabGo);
      return;
    }
    if (t.id === 'tourB' || t.id === 'tourGo') {
      tour(0);
      return;
    }
    if (t.id === 'tNext') {
      tour(tourI + 1);
      return;
    }
    if (t.id === 'tPrev') {
      tour(tourI - 1);
      return;
    }
    if (t.id === 'ovB') {
      tourI = -1;
      clearStates();
      pw.innerHTML = OVERVIEW;
      renderCtrl();
      return;
    }
    if (t.id === 'backB') {
      if (tab === 'failures') applyScenario();
      else if (tab === 'traffic') applyWorkload();
      else modeApply();
      return;
    }
    if (t.dataset.go) {
      select(t.dataset.go, true);
      return;
    }
    if (t.dataset.lt) {
      showLink(t.dataset.lt);
      return;
    }
    if (t.dataset.sc) {
      scen = +t.dataset.sc;
      broken = false;
      renderCtrl();
      applyScenario();
      return;
    }
    if (t.id === 'brk' || t.id === 'brk2') {
      broken = !broken;
      renderCtrl();
      applyScenario();
      return;
    }
    if (t.dataset.wl) {
      wl = +t.dataset.wl;
      ph = 0;
      renderCtrl();
      applyWorkload();
      return;
    }
    if (t.dataset.ph) {
      ph = +t.dataset.ph;
      auto = false;
      renderCtrl();
      applyWorkload();
      return;
    }
    if (t.id === 'autoB') {
      auto = !auto;
      phStart = performance.now();
      renderCtrl();
      return;
    }
    if (t.dataset.rm) {
      rmode = +t.dataset.rm;
      const M = RMODES[rmode];
      if (M.pair) {
        rpA = M.pair[0];
        rpB = M.pair[1];
      }
      renderCtrl();
      modeApply();
      return;
    }
    if (t.dataset.tm) {
      tmode = +t.dataset.tm;
      renderCtrl();
      modeApply();
      return;
    }
    if (t.dataset.fm) {
      fmode = +t.dataset.fm;
      renderCtrl();
      modeApply();
      return;
    }
    if (t.dataset.gpu) {
      const p = t.dataset.gpu.split(',').map(Number);
      if (rmode !== 0) {
        rmode = 0;
        renderCtrl();
      }
      if (rpB || !rpA) {
        rpA = p;
        rpB = null;
      } else if (p + '' !== rpA + '') rpB = p;
      rackDraw();
      rackPanel();
      return;
    }
    if (t.dataset.step) {
      const [ns, k] = t.dataset.step.split(':');
      const D = ns === 'ti' ? TINFO[k] : ns === 'ii' ? IINFO[k] : FINFO[k];
      infoPanel(D, ns === 'ti' ? 'Compute tray' : ns === 'ii' ? 'Rack & NVLink' : 'GPU fabric');
      return;
    }
    if (t.dataset.ii) {
      $$('#rkv .node').forEach((n) => n.classList.toggle('sel', n.dataset.ii === t.dataset.ii));
      infoPanel(IINFO[t.dataset.ii], 'Rack & NVLink');
      return;
    }
    if (t.dataset.ti) {
      $$('#tray .el').forEach((n) => n.classList.toggle('sel', n.dataset.ti === t.dataset.ti));
      infoPanel(TINFO[t.dataset.ti], 'Compute tray');
      return;
    }
    if (t.dataset.fi) {
      $$('#fab .node').forEach((n) => n.classList.toggle('sel', n.dataset.fi === t.dataset.fi));
      infoPanel(FINFO[t.dataset.fi], 'GPU fabric');
      return;
    }
    if (t.classList.contains('node') && t.dataset.k) {
      if (tab === 'explore') tourI = -1;
      select(t.dataset.k, true);
      return;
    }
    if (t.classList.contains('link')) {
      showLink(t.dataset.ty);
      return;
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('node')) {
      e.preventDefault();
      e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
  });
  addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (['explore', 'failures', 'traffic', 'rack', 'tray', 'fabric'].includes(h) && h !== tab)
      setTab(h, true);
  });

  buildNet();
  buildRack();
  buildTray();
  buildFabric();
  const h0 = location.hash.slice(1);
  setTab(['explore', 'failures', 'traffic', 'rack', 'tray', 'fabric'].includes(h0) ? h0 : 'explore', true);
  requestAnimationFrame(loop);
}
