/* eslint-disable */
import './data-style.js';

/* =====================================================================
   CONTENT DATA
   ===================================================================== */
const t = (k, txt) => `<span class="t" data-k="${k}">${txt}</span>`;

/* ---------- Glossary (also powers the jargon tooltips) ---------- */
const GLOSSARY = {
  gb300: {
    term: 'GB300 NVL72',
    def: 'NVIDIA\'s rack-scale AI system built on Blackwell Ultra GPUs. "NVL72" means 72 GPUs connected by NVLink inside one rack so they behave like one giant GPU. Delivered as a complete, pre-integrated, liquid-cooled 48U rack.',
  },
  gpu: {
    term: 'GPU (Blackwell Ultra)',
    def: "Graphics Processing Unit – the chip that does the AI maths. The GB300 uses NVIDIA's Blackwell Ultra generation; 72 per rack.",
  },
  grace: {
    term: 'Grace CPU',
    def: 'NVIDIA\'s Arm-based general-purpose processor. In the GB300 each Grace CPU is paired with two GPUs (a "superchip"); 36 per rack.',
  },
  computetray: {
    term: 'Compute tray',
    def: 'A 1U drawer that slides into the rack holding the chips (approx. 4 GPUs + 2 Grace CPUs), memory, network cards and cold plates. 18 per rack. It is a field-replaceable unit.',
  },
  nvswitch: {
    term: 'NVLink switch tray',
    def: 'A 1U drawer containing NVLink switch chips that connect all 72 GPUs to each other. 9 per rack.',
  },
  nvlink: {
    term: 'NVLink',
    def: 'NVIDIA\'s very fast chip-to-chip connection. Inside a GB300 NVL72 it runs over copper cables in the back of the rack (the "spine" / cable cartridges), not over the building network.',
  },
  nvdomain: {
    term: 'NVLink domain',
    def: 'The group of GPUs that can talk to each other directly over NVLink. In an NVL72 the domain is the whole rack (72 GPUs). Communication between racks goes over the compute fabric instead.',
  },
  spine: {
    term: 'NVLink cable cartridges (spine)',
    def: 'Bundles of copper cables at the rear of the rack that connect every compute tray to every NVLink switch tray. Factory-installed; damage in transit or mis-seating causes NVLink errors.',
  },
  powershelf: {
    term: 'Power shelf',
    def: 'A 1U unit that converts building AC power into low-voltage DC for the rack. A GB300 NVL72 typically has 6–8 shelves of ~33 kW each, more than the rack draws, to provide redundancy.',
  },
  busbar: {
    term: 'DC busbar',
    def: 'A thick vertical copper bar at the back of the rack that carries DC power (~50 V class, very high current) from the power shelves to every tray. Trays plug into it blindly when slid in.',
  },
  busway: {
    term: 'Busway / tap-off',
    def: "Overhead power distribution in the data hall: a long enclosed conductor ('busway') runs above the rack rows and plug-in 'tap-off' boxes drop power cables (whips) to each rack. Owned and energized by the colo.",
  },
  whip: {
    term: 'Power whip',
    def: "The flexible power cable from a tap-off or PDU to the rack's power shelf. The connector type and count per rack must match the rack's spec.",
  },
  abfeed: {
    term: 'A/B feeds (redundancy)',
    def: 'Two independent power paths to each rack so that one can fail or be maintained without the rack going down. Testing both feeds is part of site readiness.',
  },
  cdu: {
    term: 'CDU (Coolant Distribution Unit)',
    def: "A pump-and-heat-exchanger unit that takes the building's facility water and uses it to cool a separate, very clean coolant loop that goes to the racks. Can be in-row (beside the racks) or in-rack. The CDU is the boundary between 'building water' and 'IT coolant'.",
  },
  coldplate: {
    term: 'Cold plate',
    def: 'A metal plate with tiny internal channels sitting directly on top of a GPU or CPU. Coolant flows through it and carries the heat away. The channels are very fine, so any dirt in the coolant can block them.',
  },
  qd: {
    term: 'Quick disconnect (QD)',
    def: 'A dripless coupling that lets a liquid hose or tray be connected/disconnected without draining the loop. Mis-seated or damaged QDs are the most common leak point.',
  },
  tcs: {
    term: 'Secondary loop (TCS)',
    def: "The Technology Cooling System – the clean coolant loop between the CDU and the racks' cold plates. Must be flushed, filtered and chemically treated before racks connect.",
  },
  fws: {
    term: 'Facility water (FWS)',
    def: "The building's primary water loop from chillers / dry coolers to the CDUs. Owned by the colo. Warmer than traditional chilled water is often acceptable for direct-to-chip cooling.",
  },
  chemistry: {
    term: 'Coolant chemistry sign-off',
    def: "Laboratory confirmation that the secondary-loop coolant (e.g. treated water or glycol mix) meets the vendor's limits for particles, bacteria, pH and inhibitors. Without it, warranty and cold plates are at risk.",
  },
  flush: {
    term: 'Flushing & filtration',
    def: 'Circulating fluid through new pipework, through fine filters, until it runs clean – removing welding debris, oils and particles before the expensive IT equipment is connected.',
  },
  pressuretest: {
    term: 'Pressure test',
    def: 'Pressurizing a new liquid loop and watching for pressure drop over time to prove there are no leaks before coolant and IT equipment are connected.',
  },
  leakdet: {
    term: 'Leak detection',
    def: 'Sensors (in trays, rack and floor) that detect coolant leaks and raise alarms or shut down power. The GB300 NVL72 includes tray- and rack-level leak detection; the facility usually adds floor-level sensing.',
  },
  dlc: {
    term: 'Direct-to-chip liquid cooling (DLC)',
    def: "Cooling method where coolant flows through cold plates directly on the chips. Removes most (approx. 85–90%) of the GB300's heat; the remainder (fans, power shelves, network cards) still needs air cooling.",
  },
  crah: {
    term: 'CRAH / air cooling',
    def: 'Computer Room Air Handler – the data-hall air-conditioning units that remove the remaining heat that is not captured by liquid. For a ~135 kW rack, ~15–20 kW may still go to air.',
  },
  whitespace: {
    term: 'White space',
    def: "The data-hall floor area where IT racks sit (as opposed to 'grey space' – plant rooms for power and cooling).",
  },
  mep: {
    term: 'MEP',
    def: 'Mechanical, Electrical and Plumbing – the building services (power, cooling, piping, fire systems) and the contractors who install them.',
  },
  floorload: {
    term: 'Floor loading',
    def: 'How much weight per square metre the floor (slab or raised floor) and the move-in path (ramps, lifts, plates) can safely carry. A fully loaded NVL72 is well over a tonne on a ~0.6 × 1.2 m footprint – verify with a structural engineer.',
  },
  movein: {
    term: 'Move-in path',
    def: "The route from the truck to the rack position: dock, doors, corridors, ramps, lifts and turns. Every point must clear the rack's height, width, weight and turning radius (crated and uncrated).",
  },
  fabric: {
    term: 'Compute fabric (east-west network)',
    def: 'The high-speed network connecting racks to each other so thousands of GPUs can work on one job. Built with InfiniBand or Spectrum-X Ethernet at 800 Gb/s per GPU port. Usually the largest cabling effort in the program.',
  },
  ib: {
    term: 'InfiniBand',
    def: 'A low-latency, high-bandwidth network technology widely used for AI/HPC compute fabrics (NVIDIA Quantum switches).',
  },
  spcx: {
    term: 'Spectrum-X Ethernet',
    def: "NVIDIA's Ethernet platform optimized for AI compute fabrics – an alternative to InfiniBand.",
  },
  frontend: {
    term: 'Front-end / storage network',
    def: "The network that connects the cluster to storage, users and the outside world ('north-south'). Separate from the compute fabric.",
  },
  oob: {
    term: 'OOB (out-of-band) management network',
    def: "A separate, low-speed network used only to manage hardware (power on/off, firmware, monitoring) via each device's BMC. It must work first – nothing else can be configured without it. Each NVL72 has in-rack OOB switches.",
  },
  bmc: {
    term: 'BMC',
    def: "Baseboard Management Controller – a tiny always-on computer inside each tray that lets engineers power on, monitor and update the hardware remotely over the OOB network. 'BMC reachable' is the first proof of life.",
  },
  optics: {
    term: 'Transceiver / optics',
    def: 'The plug-in module at each end of a fiber cable that converts electrical signals to light. Tens of thousands are needed at this scale; they are delicate, expensive and a common shortage and failure item.',
  },
  cx8: {
    term: 'ConnectX-8 SuperNIC',
    def: "NVIDIA's network interface card providing 800 Gb/s compute-fabric connectivity; in the GB300 NVL72 there is roughly one 800G port per GPU (verify against the delivered configuration).",
  },
  trunk: {
    term: 'Fiber trunk / structured cabling',
    def: 'Pre-terminated bundles of many fibers that run between rows and network racks through cable trays, ending in patch panels. Installed before the racks arrive, so that per-rack patching is short and fast.',
  },
  fiberclean: {
    term: 'Fiber cleaning & inspection',
    def: 'Every fiber end-face must be inspected with a scope and cleaned before connecting. A speck of dust causes link errors – one of the top causes of failed link tests.',
  },
  cablemap: {
    term: 'Cable map',
    def: 'The master list of every cable: from port, to port, cable type, length and label. One version, under change control, is the single source of truth for installers, testers and NVIDIA PS.',
  },
  su: {
    term: 'Scalable Unit (SU)',
    def: "A standard building block of the cluster – a group of racks plus their share of network switches that is designed, cabled and tested as a unit. This page uses 8 racks/SU as an illustrative default; the real size comes from the customer's architecture.",
  },
  burnin: {
    term: 'Burn-in',
    def: 'Running hardware under heavy load for a period (hours to days) to flush out early-life failures before handing over to the customer.',
  },
  perftest: {
    term: 'Fabric & performance tests',
    def: 'Tests run (typically by NVIDIA PS) to prove the cluster performs as designed: link health, collective-communication bandwidth, GPU stress and benchmark workloads. Exact tests and thresholds are set in the acceptance criteria.',
  },
  cms: {
    term: 'Cluster management',
    def: 'Software used to provision, monitor and manage thousands of nodes – OS images, drivers, job scheduling and health monitoring.',
  },
  firmware: {
    term: 'Firmware / BMC baseline',
    def: "The low-level software inside trays, switches, NICs and power shelves. All racks must be on the agreed, compatible versions (the 'baseline') before software validation – mismatches cause hard-to-diagnose failures.",
  },
  punch: {
    term: 'Punch list',
    def: 'A list of small defects or unfinished items found at inspection (a missing label, a loose panel, a scratched door) that must be closed before final sign-off.',
  },
  rma: {
    term: 'RMA',
    def: 'Return Merchandise Authorization – the process to return a failed part to the manufacturer and get a replacement. RMA lead time is why you keep spares on site.',
  },
  doa: { term: 'DOA', def: 'Dead On Arrival – a part that fails at first power-on or first test.' },
  fru: {
    term: 'FRU / spares depot',
    def: 'Field Replaceable Unit – any part that can be swapped on site (tray, PSU, optic, fan, cable). An on-site spares depot lets you swap immediately and process the RMA in the background.',
  },
  rackstack: {
    term: 'Rack & stack',
    def: "The physical work of moving racks into position, levelling, anchoring and connecting them. For NVL72, the rack arrives pre-integrated, so 'stack' is mostly done at the factory.",
  },
  factory: {
    term: 'Factory (rack-level) integration & test',
    def: 'Building and testing the complete rack at the manufacturing site before shipping, so the site work is mostly connect-and-verify rather than assemble.',
  },
  colo: {
    term: 'Colocation (colo) provider',
    def: 'A company that owns and operates the data center building and rents space, power and cooling to customers. Here it owns power, cooling plant, white space, security and the loading dock.',
  },
  raci: {
    term: 'RACI',
    def: 'Responsible (does it), Accountable (owns the outcome; exactly one), Consulted (gives input), Informed (kept up to date).',
  },
  steerco: {
    term: 'SteerCo',
    def: 'Steering Committee – the senior decision-making group (customer, HW Vendor and partners) that approves scope, budget and priority changes and resolves escalations.',
  },
  rag: {
    term: 'RAG',
    def: 'Red / Amber / Green status rating. Always show a label and icon with the colour, and state the rule behind it.',
  },
  ims: {
    term: 'Integrated Master Schedule (IMS)',
    def: "One schedule that links every party's activities (colo, HW Vendor, NVIDIA PS, customer) and their dependencies. The single source of truth for dates.",
  },
  src: {
    term: 'Site-Ready Certificate',
    def: 'A per-row sign-off (illustrative name) confirming every facility input is installed, tested and documented – power, liquid, air, leak detection, fire, monitoring, access, path. Issued at least 2 weeks before racks ship.',
  },
  foak: {
    term: 'First-of-a-kind (FOAK) / pilot',
    def: 'Deploying one small unit (e.g. one SU) end-to-end before full rate, to flush out design, process and site problems while the cost of learning is small.',
  },
  critpath: {
    term: 'Critical path',
    def: 'The chain of dependent activities that determines the earliest finish date. Any delay on it delays the whole program.',
  },
  wave: {
    term: 'Wave / rolling wave',
    def: "A batch of racks deployed together (here, one week's worth). In a rolling wave, a new wave starts every week, so several waves are in different stages at the same time.",
  },
  handover: {
    term: 'Handover 1 / Handover 2',
    def: 'Handover 1: HW Vendor hands a physically accepted SU to NVIDIA PS for software installation and validation. Handover 2: the validated cluster is accepted by the customer.',
  },
  hypercare: {
    term: 'Hypercare',
    def: 'A period of heightened support right after customer acceptance – faster response, on-site spares and daily check-ins – before normal support takes over.',
  },
  asbuilt: {
    term: 'As-built documentation',
    def: 'Documents showing exactly what was installed – rack positions, serial numbers, cable maps, firmware versions, test results – as opposed to what was planned.',
  },
  fpy: {
    term: 'First-pass yield (FPY)',
    def: 'The percentage of items (e.g. links) that pass their test the first time without rework. A key quality KPI.',
  },
  kw: {
    term: 'kW / MW',
    def: 'Kilowatt / megawatt – units of electrical power. 1 MW = 1,000 kW. A GB300 NVL72 draws roughly 132–142 kW.',
  },
  ru: {
    term: 'U (rack unit)',
    def: 'Standard height unit for rack equipment: 1U = 44.45 mm. The GB300 NVL72 rack is 48U.',
  },
  dock: {
    term: 'Dock appointment',
    def: "A booked time slot at the colo's loading dock. With ~10 racks/day, docks, forklifts and receiving staff are a real constraint.",
  },
  shocktilt: {
    term: 'Shock / tilt indicators',
    def: "Stickers or sensors on the crate that show if it was dropped or tipped in transit. A triggered indicator means 'inspect before accepting delivery'.",
  },
  co: {
    term: 'Change order',
    def: 'A formal, priced change to scope, schedule or cost, approved through change control.',
  },
  mr: {
    term: 'Contingency / management reserve',
    def: 'Budget held back for known risks (contingency) and unknown risks (management reserve). Burn-down tracks how fast it is being used.',
  },
  eac: {
    term: 'EAC / BAC',
    def: "Budget At Completion (BAC) is the approved budget. Estimate At Completion (EAC) is today's best forecast of the final cost.",
  },
  ld: {
    term: 'LDs (liquidated damages)',
    def: 'Pre-agreed penalties payable if contractual dates or performance are missed. Exposure depends entirely on the contract – illustrative here.',
  },
  revrec: {
    term: 'Revenue recognition',
    def: 'Accounting rules for when revenue can be booked – often tied to delivery or acceptance milestones. HW Vendor Finance owns the rules; the PM owns hitting the milestones.',
  },
  scurve: {
    term: 'S-curve',
    def: 'A cumulative plan-vs-actual chart. Slow start, steep middle, flattening end – the shape of most deployment programs.',
  },
  wip: {
    term: 'WIP (work in progress)',
    def: 'Racks that have started but not finished a stage. Growing WIP in front of a stage means that stage is a bottleneck.',
  },
  pmo: {
    term: 'PMO analyst',
    def: 'A Program Management Office analyst who maintains the schedule, tracker, dashboards and reports so the PM can manage rather than compile data.',
  },
  nvps: {
    term: 'NVIDIA Professional Services (PS)',
    def: "NVIDIA's services team that installs and validates the software stack on the racks: OS, drivers and firmware, cluster management, and fabric/performance testing.",
  },
  oem: {
    term: 'Physical acceptance test',
    def: "HW Vendor's checks that a rack/SU is physically complete and healthy: powered on, BMCs reachable, firmware at baseline, coolant flow and temperatures normal, links up – before Handover 1.",
  },
};

/* ---------- Parties ---------- */
const PARTIES = [
  {
    id: 'cust',
    name: 'Customer',
    c: 'var(--cust)',
    role: 'Bought and owns the AI racks. Owns the network design (cable plan, IP plan) and gives final acceptance.',
  },
  {
    id: 'colo',
    name: 'Colocation provider',
    c: 'var(--colo)',
    role: 'Owns the building and facility: power, cooling plant, white space, security, loading dock.',
  },
  {
    id: 'hwv',
    name: 'HW Vendor',
    c: 'var(--pgm)',
    role: 'Delivers the racks, performs rack & stack and physical integration, then hands over to NVIDIA PS.',
  },
  {
    id: 'nvps',
    name: 'NVIDIA Professional Services',
    c: 'var(--nvps)',
    role: 'Installs and validates the software stack: OS, drivers & firmware, cluster management, fabric and performance tests.',
  },
];

/* ---------- Workstreams ---------- */
const WS = {
  pm1: {
    id: 'PM-1',
    c: 'var(--pm1)',
    name: 'Site Readiness & Facility Interface',
    short: 'Verifies every rack position is ready before any rack ships.',
    scope: [
      'Per-row readiness of the ' + t('whitespace', 'white space'),
      'Floor loading and ' + t('movein', 'move-in path') + ' (door heights, ramps, lifts)',
      'Power at each rack position – ' +
        t('busway', 'busway/tap-offs') +
        ' energized and tested, ' +
        t('abfeed', 'A/B feeds') +
        ' verified',
      'Liquid cooling: ' +
        t('fws', 'facility water') +
        ' → ' +
        t('cdu', 'CDU') +
        ' → ' +
        t('tcs', 'secondary loop') +
        ' – ' +
        t('flush', 'flushed, filtered') +
        ', ' +
        t('pressuretest', 'pressure-tested') +
        ', ' +
        t('chemistry', 'coolant chemistry') +
        ' signed off',
      'Air cooling for the air-cooled share of the heat (' + t('crah', 'CRAH') + ')',
      t('leakdet', 'Leak detection') + ', fire suppression, environmental monitoring',
      'Access/badging, dock and staging space',
    ],
    deliv: [
      'Row readiness checklist & evidence pack',
      '<b>' + t('src', 'Site-Ready Certificate') + ' per row, ≥2 weeks before racks ship</b>',
      'Readiness look-ahead (rows ready vs rows needed, 6 weeks out)',
      'Facility punch list with owner and due date',
    ],
    intf: [
      'Colo facility manager',
      'Customer DC engineering',
      'MEP contractor',
      'PM-2 (ship sequence), PM-3 (hook-up)',
    ],
    kpis: [
      'Readiness buffer ≥ 2 weeks',
      '% rows certified on time',
      'Open facility punch items > 7 days',
      'Coolant sample pass rate',
    ],
    risks: ['R01', 'R02', 'R03', 'R05', 'R15'],
    raci: [
      ['Walk-down & readiness checklist', 'R', 'C', 'I', 'I'],
      ['Fix facility gaps', 'I', 'R/A', 'C', 'I'],
      ['Issue Site-Ready Certificate', 'R', 'A', 'C', 'I'],
      ['Coolant chemistry sign-off', 'C', 'R/A', 'C', 'I'],
    ],
  },
  pm2: {
    id: 'PM-2',
    c: 'var(--pm2)',
    name: 'Supply Chain & Logistics',
    short: 'Gets the right rack to the right dock on the right day.',
    scope: [
      'Factory build slots and ' + t('factory', 'rack-level factory integration & test'),
      'Ship sequencing matched to row readiness (ship-to-readiness)',
      'Freight, import/customs if cross-border, insurance',
      t('shocktilt', 'Shock/tilt indicators') + ' and receiving inspection',
      t('dock', 'Dock appointment') + ' scheduling (≈10 racks/day)',
      'Serial/asset reconciliation and staging',
      'Crate & packaging waste removal',
      'On-site ' + t('fru', 'spares/FRU depot'),
      'Optics and cable deliveries (if in HW Vendor scope)',
    ],
    deliv: [
      'Build & ship plan by wave',
      'Dock schedule (daily)',
      'Receiving inspection records & damage claims',
      'Serial/asset reconciliation report',
      'Spares stock levels',
    ],
    intf: [
      'HW Vendor factory & logistics',
      'Freight forwarder / customs broker',
      'Colo dock & security',
      'PM-1 (readiness), PM-3 (crew)',
    ],
    kpis: [
      'On-time-in-full delivery %',
      'Transit damage rate',
      'Racks in staging > 3 days',
      'Serial match rate 100%',
      'Spares fill rate',
    ],
    risks: ['R06', 'R07', 'R08', 'R16'],
    raci: [
      ['Factory slot & ship plan', 'R/A', 'I', 'I', 'I'],
      ['Dock appointments', 'R', 'A', 'I', 'I'],
      ['Receiving inspection', 'R/A', 'C', 'I', 'I'],
      ['Waste removal', 'R', 'C', 'I', 'I'],
    ],
  },
  pm3: {
    id: 'PM-3',
    c: 'var(--pm3)',
    name: 'Rack Installation & Physical Hook-up',
    short: 'Positions, connects and powers on each rack safely.',
    scope: [
      'Uncrating and move-in',
      'Positioning to the floor plan, levelling and anchoring',
      'Power connection (with colo-licensed electricians)',
      'Liquid connection to manifolds via ' + t('qd', 'quick disconnects') + ', leak test',
      'First power-on, ' + t('bmc', 'BMC') + ' reachable',
      'Crew & shift planning',
      'On-site safety: heavy lift, electrical, liquid',
    ],
    deliv: [
      'Daily install plan & crew roster',
      'Per-rack install checklist (photos, torque, leak test)',
      'Power-on & BMC reachability record',
      'Safety plan, RAMS and toolbox talks',
    ],
    intf: [
      'Colo electricians & facility team',
      'PM-1 (ready rows), PM-2 (racks at dock)',
      'PM-4 (cabling starts behind install)',
      'PM-5 (acceptance)',
    ],
    kpis: [
      'Racks installed/day vs target',
      'Leak-test first-pass %',
      'Safety incidents (target 0)',
      'Crew utilization',
    ],
    risks: ['R04', 'R13', 'R14'],
    raci: [
      ['Move-in & positioning', 'R/A', 'C', 'I', 'I'],
      ['Electrical connection', 'R', 'A (licensed)', 'I', 'I'],
      ['Liquid connection & leak test', 'R/A', 'C', 'I', 'I'],
      ['First power-on', 'R/A', 'I', 'I', 'I'],
    ],
    why: '<b>Why positioning and MEP hook-up sit together:</b> it is the same crew, at the same rack, in the same hour. Splitting them between two PMs would create a handoff in the middle of a 2-hour task – and a rack that is positioned but not connected is the most dangerous and least useful state to leave it in.',
  },
  pm4: {
    id: 'PM-4',
    c: 'var(--pm4)',
    name: 'Network & Cabling',
    short: 'Builds the networks that turn 500 racks into one cluster. Usually the critical path.',
    scope: [
      'Install network racks: ' +
        t('fabric', 'compute fabric') +
        ', ' +
        t('frontend', 'storage/front-end') +
        ', ' +
        t('oob', 'OOB management'),
      t('trunk', 'Structured cabling & fiber trunks'),
      'Inter-rack compute-fabric cabling (' + t('cx8', '800G ConnectX-8') + ' ports)',
      t('optics', 'Transceiver') + ' install',
      t('fiberclean', 'Fiber cleaning & inspection'),
      'Labeling to the ' + t('cablemap', 'cable map'),
      'Link testing',
      'OOB network bring-up',
    ],
    deliv: [
      'Cable map (one version, under change control)',
      'Daily cabling progress by SU',
      'Link test results & ' + t('fpy', 'first-pass yield'),
      'Optics inventory & DOA log',
    ],
    intf: [
      '<b>Customer network team</b> (cable plan, IP plan)',
      'Optics/cable suppliers',
      'PM-3 (racks powered), PM-5 (link health)',
      'NVIDIA PS (fabric tests)',
    ],
    kpis: ['Links tested vs plan', 'Link FPY ≥ 97%', 'Optics on hand ≥ 2 waves', 'Mis-patch rate'],
    risks: ['R09', 'R10', 'R17'],
    raci: [
      ['Cable plan / IP plan', 'C', 'I', 'R/A', 'C'],
      ['Cabling & optics install', 'R/A', 'I', 'C', 'I'],
      ['Link testing', 'R/A', 'I', 'C', 'C'],
      ['OOB bring-up', 'R', 'I', 'A', 'C'],
    ],
    why: '<b>Usually the critical path:</b> each rack has around 72 compute-fabric links plus OOB and front-end connections, and every fiber must be cleaned, inspected, labelled and tested. At 50 racks/week that is thousands of links per week.',
  },
  pm5: {
    id: 'PM-5',
    c: 'var(--pm5)',
    name: 'Quality, Validation & Handover',
    short: 'Proves each SU is physically complete and hands it to NVIDIA PS.',
    scope: [
      t('oem', 'Physical acceptance tests') +
        ' per rack and per ' +
        t('su', 'SU') +
        ': power-on health, ' +
        t('firmware', 'firmware/BMC baseline') +
        ', coolant flow & temperatures, link health',
      t('punch', 'Punch-list') + ' management',
      t('asbuilt', 'As-built documentation'),
      'Handover package (serial list, cable maps, test results)',
      t('doa', 'DOA') + '/' + t('rma', 'RMA') + ' management and spares pool',
      'Handover meeting with NVIDIA PS per SU',
      'Defect trend analysis',
    ],
    deliv: [
      'Physical acceptance report per SU',
      'Handover package per SU',
      'Punch list & aging report',
      'RMA tracker',
      'Defect Pareto by wave',
    ],
    intf: [
      'NVIDIA PS (Handover 1)',
      'Customer (witness tests)',
      'All PMs (defects)',
      'HW Vendor support / RMA',
    ],
    kpis: ['SUs handed over vs plan', 'Punch items > 7 days', 'Open RMAs & age', 'Defects per rack trend'],
    risks: ['R11', 'R12', 'R18'],
    raci: [
      ['Physical acceptance test', 'R/A', 'I', 'C', 'C'],
      ['Handover 1 package', 'R', 'I', 'C', 'A (accepts)'],
      ['RMA management', 'R/A', 'I', 'I', 'I'],
      ['Defect trend analysis', 'R/A', 'I', 'I', 'C'],
    ],
  },
  pgm: {
    id: 'PgM',
    c: 'var(--pgm)',
    name: 'Program Manager',
    short: 'Accountable end-to-end through NVIDIA PS validation and customer acceptance.',
    scope: [
      t('ims', 'Integrated master schedule'),
      'Governance & meeting cadence',
      t('raci', 'RACI') + ' across the 4 parties',
      'Change control',
      t('nvps', 'NVIDIA PS') + ' and customer interface',
      t('steerco', 'SteerCo') + ' and escalations',
      'Commercial & finance tracking with HW Vendor Finance',
      'Final customer acceptance and ' + t('hypercare', 'hypercare'),
      'Suggest a ' + t('pmo', 'PMO analyst') + ' for reporting',
    ],
    deliv: [
      'IMS & weekly look-ahead',
      'SteerCo pack (bi-weekly)',
      'Risk & issue register',
      'Change log',
      'Finance report (HW Vendor internal)',
      'Acceptance certificates (Handover 2)',
    ],
    intf: [
      'Customer program lead',
      'Colo account manager',
      'NVIDIA PS lead',
      'HW Vendor Finance, sales & support',
    ],
    kpis: [
      'Forecast vs baseline completion',
      'Racks accepted vs plan',
      'EAC vs BAC, margin',
      'Open escalations',
    ],
    risks: ['R18', 'R19', 'R20'],
    raci: [
      ['IMS & governance', 'R/A', 'C', 'C', 'C'],
      ['Change control', 'R', 'C', 'A', 'C'],
      ['Customer acceptance', 'C', 'I', 'A', 'R'],
      ['Finance & billing', 'R/A', 'I', 'C', 'I'],
    ],
  },
};
const WS_ORDER = ['pm1', 'pm2', 'pm3', 'pm4', 'pm5', 'pgm'];

/* ---------- RACI (Customer, Colo, HW Vendor, NVIDIA PS) ---------- */
const RACI = [
  ['Network design: cable plan & IP plan', 'A/R', 'I', 'C', 'C', 'PM-4'],
  ['Facility power to each rack position', 'C', 'A/R', 'C', 'I', 'PM-1'],
  ['Liquid loop commissioning & coolant chemistry', 'C', 'A/R', 'C', 'I', 'PM-1'],
  ['Site readiness verification & Site-Ready Certificate', 'C', 'A', 'R', 'I', 'PM-1'],
  ['Factory build & rack-level test', 'I', 'I', 'A/R', 'I', 'PM-2'],
  ['Freight, customs & insurance', 'I', 'I', 'A/R', 'I', 'PM-2'],
  ['Dock access, badging & security', 'I', 'A/R', 'C', 'I', 'PM-2'],
  ['Receiving inspection & asset reconciliation', 'I', 'C', 'A/R', 'I', 'PM-2'],
  ['Move-in, positioning & anchoring', 'I', 'C', 'A/R', 'I', 'PM-3'],
  ['Electrical connection (licensed electricians)', 'I', 'A', 'R', 'I', 'PM-3'],
  ['Liquid connection & leak test', 'I', 'C', 'A/R', 'I', 'PM-3'],
  ['Network racks, cabling & optics install', 'C', 'I', 'A/R', 'I', 'PM-4'],
  ['OOB network bring-up', 'A', 'I', 'R', 'C', 'PM-4'],
  ['Physical acceptance per SU', 'C', 'I', 'A/R', 'C', 'PM-5'],
  ['Handover 1 (HW Vendor → NVIDIA PS)', 'I', 'I', 'R', 'A', 'PM-5'],
  ['Software stack install & cluster validation', 'C', 'I', 'C', 'A/R', 'PgM'],
  ['Acceptance criteria definition (signed before Wave 1)', 'A', 'C', 'R', 'R', 'PgM'],
  ['Handover 2 – customer acceptance', 'A/R', 'I', 'R', 'R', 'PgM'],
  ['Change control (scope, schedule, cost)', 'A', 'C', 'R', 'C', 'PgM'],
  ['Hypercare & RMA during hypercare', 'C', 'I', 'A/R', 'R', 'PgM'],
];
const RACI_COLS = ['Customer', 'Colo', 'HW Vendor', 'NVIDIA PS'];

/* ---------- Rack journey ---------- */
const JOURNEY = [
  {
    k: 'G0',
    name: 'Row Site-Ready',
    owner: 'pm1',
    gate: true,
    dur: 'Complete by N−2',
    entry: 'Facility work for the row complete per colo plan; MEP commissioning records available.',
    exit: 'Site-Ready Certificate signed: power energized & tested, liquid loop flushed/pressure-tested/chemistry OK, air cooling, leak detection, fire, monitoring, access, move-in path verified.',
    note: 'This gate is the single most important control in the program. No certificate, no shipment.',
  },
  {
    k: 'S1',
    name: 'Built & factory-tested',
    owner: 'pm2',
    gate: true,
    dur: '~2–3 weeks in factory (N−4 → N−1)',
    entry: 'Factory slot booked; configuration and firmware baseline frozen.',
    exit: 'Rack-level factory test passed; test report and serial list attached to the rack record.',
    note: "Lock the firmware baseline before build so racks don't arrive on mixed versions.",
  },
  {
    k: 'S2',
    name: 'Shipped',
    owner: 'pm2',
    gate: false,
    dur: 'Days to ~1 week (N−1 → N)',
    entry: 'G0 certificate for destination row exists (ship-to-readiness).',
    exit: 'Rack on truck with shock/tilt indicators, insurance, customs docs; dock appointment booked.',
    note: 'Ship to readiness, not to plan.',
  },
  {
    k: 'S3',
    name: 'Received & inspected',
    owner: 'pm2',
    gate: true,
    dur: '≈1 day per batch',
    entry: 'Truck at dock within appointment window.',
    exit: 'Crate and indicators inspected, damage photographed, serials reconciled to the asset list, rack staged.',
    note: 'A tripped tilt indicator means inspect before signing the delivery note.',
  },
  {
    k: 'S4',
    name: 'Positioned & anchored',
    owner: 'pm3',
    gate: false,
    dur: '~1–2 hours per rack',
    entry: 'Rack uncrated; path and floor position verified.',
    exit: 'Rack at its floor-plan position, levelled, anchored/seismic-braced as specified.',
    note: 'Heavy-lift safety: team lift plan, floor protection, no lone working.',
  },
  {
    k: 'S5',
    name: 'Power + liquid connected, leak test passed',
    owner: 'pm3',
    gate: true,
    dur: 'Same shift as positioning',
    entry: 'Rack positioned; tap-offs and manifolds at the position certified (G0).',
    exit: 'Power whips connected by licensed electricians; QDs connected; leak test passed and recorded.',
    note: 'Same crew, same rack, same hour as positioning.',
  },
  {
    k: 'S6',
    name: 'Powered on, BMC reachable',
    owner: 'pm3',
    gate: true,
    dur: 'Hours',
    entry: 'Leak test passed; OOB uplink available.',
    exit: 'All trays powered, power shelves healthy, every BMC reachable over OOB; DOAs logged.',
    note: "First proof of life. DOAs go straight to PM-5's RMA flow and the spares depot.",
  },
  {
    k: 'S7',
    name: 'Cabled & links tested',
    owner: 'pm4',
    gate: true,
    dur: 'N → N+1',
    entry: 'Rack powered; network racks and trunks for the SU in place; optics on hand.',
    exit: 'All links installed per cable map, cleaned, labelled, tested; failures re-worked.',
    note: 'Usually the critical path. Fiber cleanliness and labelling drive the yield.',
  },
  {
    k: 'S8',
    name: 'Physical acceptance (full SU)',
    owner: 'pm5',
    gate: true,
    dur: 'N+1',
    entry: 'All racks and network gear in the SU at S7.',
    exit: 'SU-level physical acceptance passed: health, firmware/BMC baseline, coolant flow & temps, link health; punch list agreed.',
    note: 'The unit of acceptance is the SU, not the rack.',
  },
  {
    k: 'H1',
    name: 'HANDOVER 1 → NVIDIA PS',
    owner: 'pm5',
    gate: true,
    ho: true,
    dur: 'Handover meeting per SU',
    entry: 'Physical acceptance passed; handover package complete (serials, cable maps, test results).',
    exit: "NVIDIA PS accepts the SU for software work. HW Vendor PMs' scope for that SU ends here.",
    note: 'Pre-agree the package contents and acceptance criteria with NVIDIA PS before Wave 1.',
  },
  {
    k: 'S9',
    name: 'Software installed & cluster validated',
    owner: 'nvps',
    gate: true,
    dur: 'N+1 → N+3',
    entry: 'SU handed over; access and credentials in place.',
    exit: 'OS, drivers & firmware, cluster management installed; fabric & performance tests passed to the agreed criteria.',
    note: "HW Vendor's PgM stays accountable: hardware defects found here flow back to PM-5's RMA process.",
  },
  {
    k: 'H2',
    name: 'HANDOVER 2 / customer acceptance',
    owner: 'pgm',
    gate: true,
    ho: true,
    dur: '≈N+3 / N+4',
    entry: 'NVIDIA PS validation report; open punch items within agreed limits.',
    exit: 'Customer signs acceptance for the SU / wave. Typically triggers billing & revenue milestones (contract-specific).',
    note: 'Ambiguous acceptance criteria are the #1 cause of acceptance disputes.',
  },
  {
    k: 'S10',
    name: 'Hypercare',
    owner: 'pgm',
    gate: false,
    dur: '~2 weeks (illustrative)',
    entry: 'Customer acceptance signed.',
    exit: 'Stability criteria met; hand off to steady-state support; lessons learned captured.',
    note: 'Keep spares and a small on-site team until early-life failures settle.',
  },
];
const OWNER_LABEL = {
  pm1: 'PM-1',
  pm2: 'PM-2',
  pm3: 'PM-3',
  pm4: 'PM-4',
  pm5: 'PM-5',
  pgm: 'PgM',
  nvps: 'NVIDIA PS',
  cust: 'Customer',
};
const OWNER_COLOR = {
  pm1: 'var(--pm1)',
  pm2: 'var(--pm2)',
  pm3: 'var(--pm3)',
  pm4: 'var(--pm4)',
  pm5: 'var(--pm5)',
  pgm: 'var(--pgm)',
  nvps: 'var(--nvps)',
  cust: 'var(--cust)',
};

/* ---------- Risks ---------- */
const RISKS = [
  {
    id: 'R01',
    cat: 'Facility',
    owner: 'pm1',
    L: 4,
    I: 5,
    status: 'Open',
    title: 'Facility power not energized on time',
    desc: 'Busway/tap-offs at rack positions not installed, energized or tested when the row is due.',
    signals: [
      'Electrical commissioning dates slipping in colo schedule',
      'Missing test certificates at walk-down',
      'Utility/switchgear delivery delays',
    ],
    prevent: [
      'Weekly readiness walk-downs from N−6',
      'Contract-backed readiness dates with colo',
      'Site-Ready Certificate gate before ship',
    ],
    respond: [
      'Hold shipment (ship-to-readiness)',
      'Resequence: pull a ready row forward',
      'Escalate via colo account manager',
    ],
    trigger: 'Any row not certified at N−2',
  },
  {
    id: 'R02',
    cat: 'Facility',
    owner: 'pm1',
    L: 3,
    I: 5,
    status: 'Open',
    title: 'Liquid loop not commissioned or flushed',
    desc: 'Secondary loop (CDU → racks) not flushed, filtered or pressure-tested by the readiness date.',
    signals: ['CDU delivery or start-up late', 'No flushing records', 'Pressure test re-runs'],
    prevent: [
      'Commissioning plan with witness points',
      'Flushing & filter-change records in readiness pack',
      'CDU start-up by vendor before G0',
    ],
    respond: [
      'Hold racks; do not connect to an un-flushed loop',
      'Temporary resequence',
      'Daily recovery call with colo + MEP',
    ],
    trigger: 'Flush/pressure records missing at N−3',
  },
  {
    id: 'R03',
    cat: 'Facility',
    owner: 'pm1',
    L: 3,
    I: 5,
    status: 'Monitoring',
    title: 'Coolant contamination',
    desc: 'Particles, bacteria or wrong chemistry in the secondary loop – risk of blocked cold plates and warranty issues.',
    signals: ['Filter differential pressure rising', 'Lab sample out of spec', 'Discoloured coolant'],
    prevent: [
      'Chemistry sign-off as a G0 criterion',
      'Scheduled sampling cadence',
      'Clean-handling procedures for QDs',
    ],
    respond: [
      'Isolate affected loop, stop new connections',
      'Re-flush and re-sample',
      'Engage vendor for cold-plate inspection',
    ],
    trigger: 'Any sample out of spec',
  },
  {
    id: 'R04',
    cat: 'Installation',
    owner: 'pm3',
    L: 3,
    I: 4,
    status: 'Open',
    title: 'Leaks at quick disconnects',
    desc: 'Mis-seated or damaged QDs leak during connection or first fill.',
    signals: ['Leak-detection alarms', 'Wet floor sensors', 'Leak-test first-pass < 98%'],
    prevent: [
      'QD inspection and training',
      'Leak test before power-on (gate S5)',
      'Spill kits and drip trays at every rack',
    ],
    respond: ['Isolate rack, shut valves, power off', 'Clean-up and root cause', 'Replace QD from spares'],
    trigger: 'Any leak on energized equipment',
  },
  {
    id: 'R05',
    cat: 'Facility',
    owner: 'pm1',
    L: 2,
    I: 4,
    status: 'Open',
    title: 'Floor loading or move-in path blocked',
    desc: 'Ramp, lift, door or floor cannot take rack weight/size; path obstructed by other works.',
    signals: ['No structural sign-off', 'Construction materials in corridors', 'Lift certification expiring'],
    prevent: [
      "Path survey with a crated rack's dimensions and weight",
      'Structural engineer sign-off',
      'Floor protection plates',
    ],
    respond: ['Alternate route / temporary ramp', 'Uncrate earlier with care', 'Re-plan daily sequence'],
    trigger: 'Path not verified at N−2',
  },
  {
    id: 'R06',
    cat: 'Supply chain',
    owner: 'pm2',
    L: 3,
    I: 4,
    status: 'Open',
    title: 'Factory slot slip',
    desc: 'Build slot moves due to component allocation or factory capacity.',
    signals: ['Allocation warnings', 'Build start later than N−4', 'Factory test failure rate up'],
    prevent: [
      'Lock slots for all waves early',
      'Weekly factory call',
      'Buffer of one wave of built racks if possible',
    ],
    respond: ['Resequence waves', 'Expedite (cost/approval)', 'Inform SteerCo of forecast impact'],
    trigger: "Any wave's build start > 1 week late",
  },
  {
    id: 'R07',
    cat: 'Supply chain',
    owner: 'pm2',
    L: 3,
    I: 3,
    status: 'Open',
    title: 'Freight / customs delay',
    desc: 'Cross-border shipments held at customs or freight capacity issues.',
    signals: ['Missing import permits / classifications', 'Carrier capacity alerts', 'Port congestion'],
    prevent: ['Pre-clear classifications & permits', 'Licensed customs broker', 'Ship N−1.5 with float'],
    respond: ['Expedite clearance', 'Air freight for critical items (approval)', 'Swap waves'],
    trigger: 'Shipment not cleared 3 days before dock slot',
  },
  {
    id: 'R08',
    cat: 'Supply chain',
    owner: 'pm2',
    L: 2,
    I: 4,
    status: 'Monitoring',
    title: 'Transit damage',
    desc: 'Rack dropped, tilted or damaged in transit.',
    signals: ['Tripped shock/tilt indicators', 'Damaged crates', 'Carrier incidents'],
    prevent: [
      'Approved carriers & air-ride trucks',
      'Indicators on every crate',
      'Receiving inspection checklist',
    ],
    respond: [
      'Photograph, note on delivery receipt',
      'Quarantine & inspect',
      'Insurance claim, replacement build',
    ],
    trigger: 'Any tripped indicator or visible damage',
  },
  {
    id: 'R09',
    cat: 'Network',
    owner: 'pm4',
    L: 4,
    I: 4,
    status: 'Open',
    title: 'Optics / cable shortage or DOA',
    desc: 'Transceivers or cables not on site in quantity, or arrive with high DOA rate.',
    signals: ['Optics stock < 2 waves', 'Supplier ship-date pushes', 'DOA > 1%'],
    prevent: [
      'Order to full program + spares early',
      'Track optics as a critical item in the IMS',
      'Incoming inspection sampling',
    ],
    respond: [
      'Prioritize complete SUs over partial',
      'Expedite / alternate approved part',
      'Escalate to SteerCo',
    ],
    trigger: "Stock below one wave's need",
  },
  {
    id: 'R10',
    cat: 'Network',
    owner: 'pm4',
    L: 4,
    I: 3,
    status: 'Open',
    title: 'Dirty fiber / mis-patching',
    desc: 'Link failures from contaminated end-faces or cables patched to the wrong port.',
    signals: ['Link FPY < 95%', 'Repeated failures on same crew/row', 'Cable-map version confusion'],
    prevent: [
      'Inspect-clean-inspect every connection',
      'One cable map under change control',
      'Labels printed from the cable map',
    ],
    respond: ['Targeted re-clean & re-test', 'Crew re-training', 'Audit sample of patching'],
    trigger: 'FPY < 95% for 2 consecutive days',
  },
  {
    id: 'R11',
    cat: 'Quality',
    owner: 'pm5',
    L: 4,
    I: 3,
    status: 'Open',
    title: 'Component DOA / early failures and RMA lead time',
    desc: 'Trays, PSUs or NICs fail at power-on or burn-in; replacement lead time holds up SUs.',
    signals: ['DOA rate trend', 'RMA age > 5 days', 'Spares depot below minimum'],
    prevent: [
      'On-site spares depot sized per wave',
      'Advance-replacement RMA terms',
      'Factory test feedback loop',
    ],
    respond: ['Swap from spares immediately', 'Expedite RMA', 'Pull spare from later wave (approval)'],
    trigger: 'Spares below minimum or SU blocked > 2 days',
  },
  {
    id: 'R12',
    cat: 'Quality',
    owner: 'pm5',
    L: 3,
    I: 4,
    status: 'Open',
    title: 'Firmware mismatch',
    desc: 'Racks arrive or are left on different firmware versions, breaking validation.',
    signals: ['Version drift in BMC inventory scans', 'Unexplained test failures'],
    prevent: [
      'Frozen baseline agreed with NVIDIA PS',
      'Baseline check in physical acceptance',
      'Controlled update procedure',
    ],
    respond: ['Bulk update to baseline', 'Re-test affected SU', 'Root cause in factory'],
    trigger: 'Any rack off-baseline at S8',
  },
  {
    id: 'R13',
    cat: 'Installation',
    owner: 'pm3',
    L: 3,
    I: 4,
    status: 'Open',
    title: 'Crew shortage or low productivity',
    desc: 'Not enough trained installers, electricians or cablers to sustain 50 racks/week.',
    signals: ['Daily install rate < target 3 days running', 'Overtime > 15%', 'Turnover / absences'],
    prevent: [
      'Crew plan per wave with 10–15% buffer',
      'Train & certify crews on pilot SU',
      'Shift patterns agreed with colo',
    ],
    respond: ['Add shift / subcontract crew', 'Overtime (approval)', 'Re-baseline rate via change control'],
    trigger: 'Rate < 80% of target for one week',
  },
  {
    id: 'R14',
    cat: 'Safety',
    owner: 'pm3',
    L: 2,
    I: 5,
    status: 'Open',
    title: 'Safety incident',
    desc: 'Injury or near-miss during heavy lift, electrical or liquid work.',
    signals: ['Near-miss reports', 'Rushed work under schedule pressure', 'PPE non-compliance'],
    prevent: [
      'Site safety plan & method statements',
      'Daily toolbox talks',
      'Stop-work authority for everyone',
    ],
    respond: [
      'Stop work, make safe, first aid',
      'Report per HW Vendor/colo procedure',
      'Root cause before restart',
    ],
    trigger: 'Any recordable incident – immediate',
  },
  {
    id: 'R15',
    cat: 'Facility',
    owner: 'pm1',
    L: 3,
    I: 3,
    status: 'Open',
    title: 'Colo access / badging delays',
    desc: 'Crews or vendors cannot get badges or escorts in time.',
    signals: ['Badge requests pending > 3 days', 'Escort availability limits', 'New security rules'],
    prevent: ['Pre-register crews 2 weeks ahead', 'Agreed escort ratios', 'Named colo security contact'],
    respond: ['Escalate to colo account manager', 'Re-sequence crews', 'Temporary escorted access'],
    trigger: 'Crew blocked at gate',
  },
  {
    id: 'R16',
    cat: 'Supply chain',
    owner: 'pm2',
    L: 3,
    I: 3,
    status: 'Open',
    title: 'Dock congestion & packaging waste',
    desc: 'Too many deliveries per day or crates/packaging not removed, blocking the dock and staging.',
    signals: ['Trucks waiting', 'Staging area > 80% full', 'Waste skips not collected'],
    prevent: [
      'Dock appointment schedule (~10 racks/day)',
      'Daily waste removal contract',
      'Ship-to-readiness to avoid parked racks',
    ],
    respond: ['Extra waste pickups', 'Off-site staging', 'Defer shipments'],
    trigger: 'Truck turned away or staging full',
  },
  {
    id: 'R17',
    cat: 'Network',
    owner: 'pm4',
    L: 3,
    I: 4,
    status: 'Open',
    title: 'Customer-supplied network gear late',
    desc: "Switches, cables or optics in the customer's scope arrive late.",
    signals: ['No delivery confirmation', 'Network design not frozen', 'IP plan not issued'],
    prevent: [
      'Customer deliverables tracked in IMS',
      'Need-by dates agreed per SU',
      'Design freeze before Wave 1',
    ],
    respond: [
      'Escalate via customer program lead',
      'Re-sequence SUs',
      'Change order if HW Vendor must procure',
    ],
    trigger: 'Customer item not on site at N−1',
  },
  {
    id: 'R18',
    cat: 'Software / validation',
    owner: 'pgm',
    L: 3,
    I: 4,
    status: 'Open',
    title: 'NVIDIA PS capacity or acceptance-criteria disputes',
    desc: "NVIDIA PS can't validate SUs as fast as HW Vendor hands them over, or criteria are interpreted differently.",
    signals: [
      'SUs waiting for PS > 3 days',
      'Tests re-run without clear pass/fail',
      'Disagreement on defect ownership',
    ],
    prevent: [
      'PS capacity plan matched to the wave plan',
      'Joint acceptance criteria signed before Wave 1',
      'Weekly three-way review',
    ],
    respond: [
      'Escalate to NVIDIA PS lead / SteerCo',
      'Prioritize SUs by customer need',
      'Joint triage of failing tests',
    ],
    trigger: 'PS queue > 1 wave',
  },
  {
    id: 'R19',
    cat: 'Governance',
    owner: 'pgm',
    L: 3,
    I: 3,
    status: 'Open',
    title: 'Scope creep / unclear RACI',
    desc: 'Extra work requested on site or tasks falling between parties.',
    signals: ["'Can you just…' requests", 'Tasks with no owner in huddle', 'Repeated disputes on who pays'],
    prevent: [
      'RACI signed by all 4 parties',
      'Change control process & thresholds',
      'Single point of contact per party',
    ],
    respond: ['Log and price change orders', 'SteerCo decision', 'Update RACI'],
    trigger: 'Unapproved work > 1 day',
  },
  {
    id: 'R20',
    cat: 'Commercial',
    owner: 'pgm',
    L: 2,
    I: 4,
    status: 'Open',
    title: 'Billing-milestone disputes',
    desc: 'Customer disputes whether a milestone (e.g. acceptance) has been achieved, delaying invoicing and cash.',
    signals: [
      'Acceptance certificates unsigned > 5 days',
      'Disputed punch items',
      'Changes to evidence requirements',
    ],
    prevent: [
      'Milestone definitions and evidence agreed up front',
      'Acceptance per SU, not per program',
      'Track evidence in the handover package',
    ],
    respond: [
      'Escalate with evidence pack',
      'Partial acceptance with agreed punch list',
      'HW Vendor Finance & legal involvement',
    ],
    trigger: 'Invoice blocked > 10 days',
  },
];
const RISK_CATS = [...new Set(RISKS.map((r) => r.cat))];

/* ---------- Rack anatomy components ---------- */
const RACK_PARTS = {
  oob: {
    name: 'In-rack OOB management switches',
    owner: 'pm4',
    what:
      "Small switches (typically two) that connect every tray's " +
      t('bmc', 'BMC') +
      ' and the power shelves to the ' +
      t('oob', 'out-of-band management network') +
      '. Powered from the DC busbar.',
    wrong:
      'No uplink to the OOB network → nothing can be managed. Wrong VLAN/IP plan, uplink not patched, or the OOB core not ready before racks arrive.',
  },
  psu: {
    name: 'Power shelves (×8, ~33 kW each)',
    owner: 'pm3',
    what:
      "Convert facility AC into DC for the rack's " +
      t('busbar', 'busbar') +
      '. Total installed capacity (~264 kW) is well above the ~135 kW draw so the rack can tolerate shelf or feed failures.',
    wrong:
      'Wrong whip connector or count, feed not energized, phase imbalance, or a shelf DOA at first power-on. Shelves fed from the wrong A/B side defeat the redundancy.',
  },
  ctray: {
    name: 'Compute trays (×18)',
    owner: 'pm5',
    what:
      'Each 1U tray holds the ' +
      t('gpu', 'GPUs') +
      ' (approx. 4) and ' +
      t('grace', 'Grace CPUs') +
      ' (approx. 2) on ' +
      t('coldplate', 'cold plates') +
      ', plus memory, local storage and ' +
      t('cx8', 'ConnectX-8') +
      ' network ports.',
    wrong:
      'DOA trays at power-on, unseated trays (busbar or liquid), firmware off-baseline, cold-plate flow alarms. Trays are the most common ' +
      t('rma', 'RMA') +
      ' item.',
  },
  nvsw: {
    name: 'NVLink switch trays (×9)',
    owner: 'pm5',
    what:
      'Contain the NVLink switch chips that join all 72 GPUs into one ' +
      t('nvdomain', 'NVLink domain') +
      '. Sit in the middle of the rack so cable lengths to all compute trays are short.',
    wrong:
      'NVLink link errors from transit damage to the rear cable cartridges or a mis-seated tray; firmware mismatch between switch trays.',
  },
  spine: {
    name: 'NVLink cable cartridges (rear)',
    owner: 'pm5',
    what: 'Factory-installed bundles of copper cables at the rear connecting every compute tray to every NVLink switch tray.',
    wrong:
      'Bent pins or loose cartridges after shipping; they are hard to inspect on site, so tilt/shock indicators and factory test results matter.',
  },
  bus: {
    name: 'DC busbar (rear)',
    owner: 'pm3',
    what: 'Vertical copper bar distributing ~50 V-class DC at very high current to every tray. Trays blind-mate into it.',
    wrong:
      'Very high current: never work on it energized. Foreign objects or damage at the rear can cause shorts – inspect before power-on.',
  },
  mani: {
    name: 'Liquid manifolds & quick disconnects (rear)',
    owner: 'pm3',
    what:
      "Supply and return manifolds run vertically at the rear and feed each tray's cold plates through dripless " +
      t('qd', 'quick disconnects') +
      '. The rack manifold connects to the ' +
      t('cdu', 'CDU') +
      '/secondary loop.',
    wrong:
      'Leaks at QDs, air trapped in the loop, wrong flow direction, or connection to an un-flushed loop that contaminates the cold plates.',
  },
  leak: {
    name: 'Leak detection',
    owner: 'pm1',
    what:
      'Integrated tray-level and rack-level ' +
      t('leakdet', 'leak sensors') +
      ', which can raise alarms and trigger protective power-off. The facility usually adds floor-level sensing.',
    wrong:
      "Sensors not wired into the facility monitoring system, so a leak alarms locally but nobody sees it; nuisance alarms after clean-up if sensors aren't dried/reset.",
  },
  fans: {
    name: 'Air-cooled components',
    owner: 'pm1',
    what: 'Not everything is liquid-cooled: power shelves, switches, NICs and some tray components still need air. Roughly 10–15% of the heat goes to air.',
    wrong:
      'Hall air cooling sized for liquid-only assumptions; hot-aisle containment gaps; blanking panels missing.',
  },
};
const RACK_SPECS = [
  ['Form factor', '48U MGX rack (~600 mm W × ~1,068–1,200 mm D)'],
  ['GPUs / CPUs', '72 Blackwell Ultra GPUs / 36 Grace CPUs'],
  ['Trays', '18 compute trays, 9 NVLink switch trays'],
  ['Power shelves', 'Typically 8 × ~33 kW (6 in some builds) feeding a DC busbar'],
  ['Power draw', '~132–142 kW per rack (peak can be higher)'],
  ['Cooling split', '~85–90% direct-to-chip liquid, remainder air'],
  ['Compute-fabric ports', '~72 × 800G (ConnectX-8) per rack'],
  ['Weight', 'Well over a tonne, fully loaded (~1.3–1.5 t class) – verify'],
  ['Management', '2 in-rack OOB switches; integrated leak detection'],
];

/* ---------- Playbook ---------- */
const PRINCIPLES = [
  [
    'Readiness gates before shipping',
    'No rack ships to a row without a Site-Ready Certificate issued at least 2 weeks ahead. The cheapest delay is the one that happens at the factory, not on the dock.',
  ],
  [
    'Ship-to-readiness, not ship-to-plan',
    "Shipping to a date when the row isn't ready fills the dock, starts warranty and insurance clocks, and invites damage. The schedule follows readiness.",
  ],
  [
    'One integrated master schedule',
    "One IMS covering colo, HW Vendor, NVIDIA PS and customer activities, with dependencies. Every party's dates live in it; weekly look-ahead comes from it.",
  ],
  [
    'SU-based handover',
    'Hand over complete Scalable Units to NVIDIA PS with a standard package. Never hand over half an SU.',
  ],
  [
    'Single cable map as source of truth',
    'One version, under change control, owned jointly by PM-4 and the customer network team. Labels are printed from it; tests are checked against it.',
  ],
  [
    'First-of-a-kind row before full rate',
    "Take one SU end-to-end through every gate – including NVIDIA PS validation – before ramping. Fix the process while it's cheap.",
  ],
  [
    'Daily site huddle',
    "15–30 minutes, every working day, all workstreams plus colo: yesterday's numbers, today's plan, blockers with owners. Problems surface in hours, not weeks.",
  ],
  [
    'Spares on site',
    'An on-site FRU depot sized per wave (trays, PSUs, optics, cables) turns a 2-week RMA into a 2-hour swap.',
  ],
  [
    'Joint acceptance criteria signed before Wave 1',
    'Customer, NVIDIA PS and HW Vendor agree tests, thresholds, evidence and punch-list limits up front – for both handovers.',
  ],
  [
    'Measure flow, not just totals',
    'Track the readiness buffer, WIP in front of each stage and first-pass yield. Rising WIP is the earliest sign of a bottleneck.',
  ],
];
const CADENCE = [
  {
    day: [0, 1, 2, 3, 4],
    tm: '07:30',
    name: 'Workstream stand-ups',
    d: 'Each PM with their crew/leads · 15 min',
    c: 'var(--pm3)',
    wk: 'AB',
  },
  {
    day: [0, 1, 2, 3, 4],
    tm: '08:00',
    name: 'Cross-workstream site huddle',
    d: 'All PMs + colo · 30 min',
    c: 'var(--pm1)',
    wk: 'AB',
  },
  {
    day: [1],
    tm: '10:00',
    name: 'Weekly working-level review',
    d: 'HW Vendor + colo + customer + NVIDIA PS · 60 min',
    c: 'var(--pm4)',
    wk: 'AB',
  },
  {
    day: [2],
    tm: '14:00',
    name: 'SteerCo',
    d: 'Bi-weekly · exec sponsors · 60 min',
    c: 'var(--pgm)',
    wk: 'A',
  },
  {
    day: [2],
    tm: '14:00',
    name: 'SteerCo pack prep / 1:1s',
    d: 'PgM + PMO analyst',
    c: 'var(--nvps)',
    wk: 'B',
  },
  {
    day: [3],
    tm: '11:00',
    name: 'HW Vendor finance & commercial review',
    d: 'Internal · PgM + HW Vendor Finance',
    c: 'var(--pm2)',
    wk: 'AB',
  },
  { day: [3], tm: '15:00', name: 'Risk & change review', d: 'PgM + PMs · 45 min', c: 'var(--pm5)', wk: 'AB' },
  {
    day: [4],
    tm: '13:00',
    name: '3-week look-ahead & IMS update',
    d: 'PgM + PMs + PMO',
    c: 'var(--pgm)',
    wk: 'AB',
  },
  {
    day: [4],
    tm: '16:00',
    name: 'Weekly status report out',
    d: 'To all parties',
    c: 'var(--nvps)',
    wk: 'AB',
  },
];
const FIRST30 = [
  [
    'Week 1 – Understand',
    [
      'Read contracts/SOWs: scope boundaries, acceptance and billing milestones',
      'Meet the 5 PMs; confirm workstream ownership',
      'Get the current schedule, risk register and budget from HW Vendor Finance',
      'Walk the site with the colo facility manager',
    ],
  ],
  [
    'Week 2 – Align',
    [
      'Draft the 4-party RACI and circulate',
      'Agree governance cadence and SteerCo membership',
      'Confirm the readiness gate and Site-Ready Certificate content',
      'Identify NVIDIA PS lead and their capacity plan',
    ],
  ],
  [
    'Week 3 – Baseline',
    [
      'Build the integrated master schedule (all parties)',
      'Freeze cable map process and owners',
      'Agree joint acceptance criteria for both handovers (draft)',
      'Size spares depot and dock/staging plan',
    ],
  ],
  [
    'Week 4 – Launch',
    [
      'Run the first-of-a-kind / pilot SU plan review',
      'Stand up dashboards and the rack tracker (PMO analyst)',
      'First SteerCo: baseline, top risks, decisions needed',
      'Lessons-learned loop defined for every wave',
    ],
  ],
];
/* =====================================================================
   APP – utilities, tooltips, model, static sections
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ramp = (t, a, b) => (b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a), 0, 1));
const fmt = (n, d = 0) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const money = (v) => (Math.abs(v) >= 1 ? '$' + fmt(v, 2) + 'M' : '$' + fmt(v * 1000, 0) + 'k');
const seeded = (n) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const sum = (a) => a.reduce((x, y) => x + y, 0);

const DEFAULTS = {
  total: 500,
  rate: 50,
  days: 5,
  su: 8,
  start: '2027-03-01',
  kw: 135,
  liq: 87,
  links: 72,
  bac: 12,
  margin: 15,
};
let S = { ...DEFAULTS };
let SC = { whatIf: 'none', delay: 2, ship: 'ready', reseq: 'no', pilot: false };
let WEEK = 0,
  MODEL = null,
  BASE = null,
  NOPILOT = null;

/* ---------- dates ---------- */
function dateAt(t) {
  // t = continuous week-time; week w spans [w,w+1); week 1 starts on S.start
  const d = new Date(S.start + 'T00:00:00');
  if (isNaN(d)) return null;
  d.setDate(d.getDate() + Math.round((t - 1) * 7));
  return d;
}
const dstr = (d) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '–';
function endOfWeekDate(w) {
  const d = dateAt(w);
  if (!d) return '–';
  d.setDate(d.getDate() + S.days - 1);
  return dstr(d);
}

/* ---------- tooltip system ---------- */
const tip = $('#tip');
let tipPinned = false,
  tipOwner = null;
function placeTip(x, y) {
  const r = tip.getBoundingClientRect();
  let nx = x + 14,
    ny = y + 14;
  if (nx + r.width > innerWidth - 8) nx = x - r.width - 14;
  if (ny + r.height > innerHeight - 8) ny = y - r.height - 14;
  tip.style.left = Math.max(8, nx) + 'px';
  tip.style.top = Math.max(8, ny) + 'px';
}
function showTip(html, x, y, pin) {
  tip.innerHTML = html;
  tip.classList.add('show');
  tip.classList.toggle('pin', !!pin);
  tipPinned = !!pin;
  placeTip(x, y);
}
function hideTip() {
  tip.classList.remove('show', 'pin');
  tipPinned = false;
  tipOwner = null;
}
function termHTML(k) {
  const g = GLOSSARY[k];
  if (!g) return '';
  return `<b>${g.term}</b>${g.def}<br><a class="tl" href="#g-${k}" data-gl="${k}">Open in glossary →</a>`;
}
function armTerms(root = document) {
  $$('.t', root).forEach((e) => {
    if (!e.hasAttribute('tabindex')) {
      e.tabIndex = 0;
      e.setAttribute('role', 'button');
      const g = GLOSSARY[e.dataset.k];
      if (g) e.setAttribute('aria-label', e.textContent + ' – definition');
    }
  });
}
document.addEventListener('mouseover', (e) => {
  if (tipPinned) return;
  const term = e.target.closest && e.target.closest('.t');
  if (term) {
    showTip(termHTML(term.dataset.k), e.clientX, e.clientY);
    tipOwner = term;
    return;
  }
  const d = e.target.closest && e.target.closest('[data-tip]');
  if (d) {
    showTip(d.getAttribute('data-tip'), e.clientX, e.clientY);
    tipOwner = d;
  }
});
document.addEventListener('mousemove', (e) => {
  if (!tipPinned && tipOwner && tipOwner.contains(e.target)) placeTip(e.clientX, e.clientY);
});
document.addEventListener('mouseout', (e) => {
  if (tipPinned) return;
  if (tipOwner && !tipOwner.contains(e.relatedTarget)) hideTip();
});
document.addEventListener('focusin', (e) => {
  const el = e.target;
  if (!el || !el.classList) return;
  if (tip.contains(el)) return;
  if (el.classList.contains('t')) {
    const r = el.getBoundingClientRect();
    showTip(termHTML(el.dataset.k), r.left, r.bottom);
    tipOwner = el;
  } else if (el.hasAttribute('data-tip')) {
    const r = el.getBoundingClientRect();
    showTip(el.getAttribute('data-tip'), r.left + r.width / 2, r.bottom);
    tipOwner = el;
  }
});
document.addEventListener('focusout', (e) => {
  if (!tipPinned) hideTip();
});
document.addEventListener('click', (e) => {
  const gl = e.target.closest('[data-gl]');
  if (gl) {
    e.preventDefault();
    hideTip();
    gotoGlossary(gl.dataset.gl);
    return;
  }
  const term = e.target.closest('.t');
  if (term) {
    const r = term.getBoundingClientRect();
    showTip(termHTML(term.dataset.k), r.left, r.bottom, true);
    tipOwner = term;
    return;
  }
  if (tipPinned && !tip.contains(e.target)) hideTip();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideTip();
    closeSettings();
    return;
  }
  const el = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && el.classList && el.classList.contains('t')) {
    e.preventDefault();
    const r = el.getBoundingClientRect();
    showTip(termHTML(el.dataset.k), r.left, r.bottom, true);
    tipOwner = el;
    setTimeout(() => {
      const a = tip.querySelector('a');
      a && a.focus();
    }, 0);
    return;
  }
  if (
    (e.key === 'Enter' || e.key === ' ') &&
    el.getAttribute &&
    el.getAttribute('role') === 'button' &&
    el.tagName !== 'BUTTON'
  ) {
    e.preventDefault();
    el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
function gotoGlossary(k) {
  const s = $('#glSearch');
  if (s.value) {
    s.value = '';
    renderGlossary();
  }
  const el = $('#g-' + k);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 2200);
}

/* ---------- small helpers ---------- */
const chip = (own) =>
  `<span class="chip" data-style="--c:${OWNER_COLOR[own]}"><i></i>${OWNER_LABEL[own]}</span>`;
function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}
function statTile(v, l, d, cls = '') {
  return `<div class="stat ${cls}"><div class="v">${v}</div><div class="l">${l}</div>${d ? `<div class="d">${d}</div>` : ''}</div>`;
}
function ragHTML(r, txt) {
  const ic = { G: '●', A: '▲', R: '■' }[r];
  const lb = { G: 'Green', A: 'Amber', R: 'Red' }[r];
  return `<span class="rag ${r}" aria-label="${lb}">${ic} ${lb}${txt ? ' – ' + txt : ''}</span>`;
}
function cw(el, min = 320) {
  return Math.max(min, (el.parentNode.clientWidth || 900) - 2);
}

/* =====================================================================
   MODEL – rolling-wave simulation
   ===================================================================== */
// offsets relative to wave install week N (week N spans [N, N+1))
const OFF = {
  ready: [-6, -2],
  build: [-4, -1.5],
  ship: [-1.5, -0.1],
  recv: [0, 0.8],
  install: [0.1, 1.0],
  cable: [0.2, 1.4],
  accept: [1.0, 1.9],
  sw: [1.4, 3.5],
  cust: [3.2, 4.2],
  hyper: [4.2, 6.2],
};
const STAGES = [
  { k: 'ready', lbl: 'Site readiness → G0 certificate', own: 'pm1', lane: 0 },
  { k: 'build', lbl: 'Factory build & rack-level test', own: 'pm2', lane: 1 },
  { k: 'ship', lbl: 'Freight / customs', own: 'pm2', lane: 1 },
  { k: 'recv', lbl: 'Dock, receive & inspect', own: 'pm2', lane: 1 },
  { k: 'install', lbl: 'Position, power + liquid, power-on', own: 'pm3', lane: 2 },
  { k: 'cable', lbl: 'Cabling & link testing', own: 'pm4', lane: 3 },
  { k: 'accept', lbl: 'Physical acceptance → Handover 1', own: 'pm5', lane: 2 },
  { k: 'sw', lbl: 'NVIDIA PS software & cluster validation', own: 'nvps', lane: 3 },
  { k: 'cust', lbl: 'Customer acceptance (Handover 2)', own: 'cust', lane: 2 },
  { k: 'hyper', lbl: 'Hypercare', own: 'pgm', lane: 2 },
];
const DOWN = ['cable', 'accept', 'sw', 'cust', 'hyper'];
const ALLK = Object.keys(OFF);
const STATES = [
  'Not started',
  'In factory build',
  'Built – in transit / held',
  'On dock / staging',
  'Installed – cabling',
  'Physical acceptance',
  'With NVIDIA PS',
  'Awaiting customer acceptance',
  'Hypercare',
  'Complete',
];
const STATE_C = [
  'var(--s0)',
  'var(--s1)',
  'var(--s3)',
  'var(--s4)',
  'var(--s5)',
  'var(--s7)',
  'var(--s8)',
  'var(--s10)',
  'var(--s12)',
  'var(--s13)',
];
function shiftW(w, keys, d) {
  if (!d) return;
  keys.forEach((k) => {
    w.win[k][0] += d;
    w.win[k][1] += d;
  });
}

function buildModel(S, SC) {
  const waves = [];
  let rem = S.total,
    N = 1,
    i = 1;
  if (SC.pilot) {
    const r = Math.min(S.su, rem);
    waves.push({ id: 'P', label: 'Pilot SU', racks: r, N0: 1, pilot: true });
    rem -= r;
    N = 3;
  }
  while (rem > 0 && waves.length < 400) {
    const r = Math.min(S.rate, rem);
    waves.push({ id: i, label: 'Wave ' + i, racks: r, N0: N });
    rem -= r;
    N++;
    i++;
  }
  waves.forEach((w) => {
    w.N = w.N0;
    w.win = {};
    for (const k in OFF) w.win[k] = [w.N + OFF[k][0], w.N + OFF[k][1]];
    const dur = Math.max(0.12, (0.9 * w.racks) / S.rate);
    w.win.install = [w.N + 0.1, w.N + 0.1 + dur];
    w.win.recv = [w.N, w.N + Math.max(0.1, (0.8 * w.racks) / S.rate)];
    w.flags = [];
    w.psWait = 0;
  });
  const d = +SC.delay,
    full = waves.filter((w) => !w.pilot);
  let target = null;
  if (SC.whatIf === 'cooling' && full.length >= 3) {
    target = full[2];
    target.win.ready[1] += d;
    target.flags.push('cooling');
    if (SC.reseq === 'yes') {
      for (let j = 1; j <= d; j++) {
        const pw = full[2 + j];
        if (pw) {
          shiftW(
            pw,
            ALLK.filter((k) => k !== 'ready'),
            -1,
          );
          pw.N -= 1;
          pw.flags.push('pulled');
        }
      }
    }
  }
  // install crew capacity: one wave-equivalent per week, sequential
  waves.forEach((w) => {
    w.desired = w.win.install[0] + (w === target ? d : 0);
  });
  const order = [...waves].sort((a, b) => a.desired - b.desired || a.N0 - b.N0);
  let crewFree = -1e9;
  order.forEach((w) => {
    const dur = w.win.install[1] - w.win.install[0];
    const st = Math.max(w.desired, crewFree);
    const delta = st - w.win.install[0];
    shiftW(w, ['install', ...DOWN], delta);
    if (SC.ship === 'ready') shiftW(w, ['ship', 'recv'], delta);
    w.crewDelay = st - w.desired;
    if (w.crewDelay > 0.05) w.flags.push('crew');
    crewFree = st + dur + 0.1 * Math.min(1, w.racks / S.rate);
  });
  if (SC.whatIf === 'optics') {
    const s0 = 4,
      s1 = 4 + d;
    waves.forEach((w) => {
      const [a, b] = w.win.cable;
      if (b <= s0 || a >= s1) return;
      let nb;
      if (a < s0) {
        nb = s1 + (b - s0);
        w.win.cable = [a, nb];
      } else {
        nb = s1 + (b - a);
        w.win.cable = [s1, nb];
      }
      shiftW(w, ['accept', 'sw', 'cust', 'hyper'], nb - b);
      w.flags.push('optics');
    });
  }
  if (SC.whatIf === 'nvps') {
    const slots = [-1e9, -1e9];
    const dur = 2.1 + 0.3 * d;
    [...waves]
      .sort((a, b) => a.win.sw[0] - b.win.sw[0])
      .forEach((w) => {
        slots.sort((x, y) => x - y);
        const st = Math.max(w.win.sw[0], slots[0]);
        const dd = w.pilot ? w.win.sw[1] - w.win.sw[0] : dur;
        const en = st + dd;
        const delta = en - w.win.sw[1];
        w.psWait = st - w.win.sw[0];
        w.win.sw = [st, en];
        shiftW(w, ['cust', 'hyper'], delta);
        slots[0] = en;
        if (delta > 0.05) w.flags.push('nvps');
      });
  }
  waves.forEach((w) => {
    w.buffer = w.win.install[0] - w.win.ready[1];
  });
  const mx = (k) => Math.max(...waves.map((w) => w.win[k][1]));
  return {
    waves,
    S,
    SC,
    tEnd: mx('hyper'),
    tAcc: mx('cust'),
    tHO1: mx('accept'),
    tInst: mx('install'),
    tStart: Math.min(...waves.map((w) => w.win.ready[0])),
  };
}
function waveMs(w, t) {
  const W = w.win;
  const f = [
    t >= W.build[0] ? 1 : 0,
    ramp(t, ...W.build),
    ramp(t, ...W.recv),
    ramp(t, ...W.install),
    ramp(t, ...W.cable),
    ramp(t, ...W.accept),
    ramp(t, ...W.sw),
    ramp(t, ...W.cust),
    ramp(t, ...W.hyper),
  ];
  for (let i = 1; i < f.length; i++) f[i] = Math.min(f[i], f[i - 1]);
  return f;
}
function agg(m, t) {
  const tot = new Array(9).fill(0);
  let ready = 0,
    inflight = 0;
  m.waves.forEach((w) => {
    const f = waveMs(w, t);
    f.forEach((v, i) => (tot[i] += v * w.racks));
    if (t >= w.win.ready[1]) ready += w.racks;
    if (t >= w.win.ship[0] && t < w.win.cust[1]) inflight++;
  });
  const R = m.S.total;
  const st = [R - tot[0]];
  for (let i = 1; i < 9; i++) st.push(tot[i - 1] - tot[i]);
  st.push(tot[8]);
  return {
    tot,
    states: st.map((v) => Math.max(0, v)),
    ready,
    inflight,
    buffer: (ready - tot[3]) / m.S.rate,
    staging: Math.max(0, tot[2] - tot[3]),
  };
}
function installsBetween(m, a, b) {
  return sum(m.waves.map((w) => w.racks * (ramp(b, ...w.win.install) - ramp(a, ...w.win.install))));
}
function firstTime(m, idx, frac) {
  for (let t = m.tStart; t <= m.tEnd + 1; t += 0.05) {
    if (agg(m, t).tot[idx] >= frac * m.S.total - 0.01) return t;
  }
  return m.tEnd;
}
function recompute() {
  MODEL = buildModel(S, SC);
  BASE = buildModel(S, { ...SC, whatIf: 'none', reseq: 'no', ship: 'ready' });
  NOPILOT = buildModel(S, { ...SC, whatIf: 'none', pilot: false, reseq: 'no', ship: 'ready' });
}
const maxWeek = () => Math.max(8, Math.ceil(Math.max(MODEL.tEnd, BASE.tEnd)) - 1);
const weekLabel = (w) => 'W' + w;

/* =====================================================================
   SECTION 1 – Glance
   ===================================================================== */
function renderGlance() {
  const R = S.total,
    G = R * 72,
    C = R * 36,
    MW = (R * S.kw) / 1000,
    MWlo = (R * 132) / 1000,
    MWhi = (R * 142) / 1000;
  const waves = Math.ceil(R / S.rate),
    day = S.rate / S.days,
    SUs = Math.ceil(R / S.su);
  const lastAcc = MODEL.tAcc;
  $('#hRacks').textContent = fmt(R);
  $('#heroStats').innerHTML = [
    statTile(fmt(R), 'GB300 NVL72 racks', `${fmt(S.rate)} per week`),
    statTile(fmt(G), 'Blackwell Ultra GPUs', 'racks × 72'),
    statTile(fmt(C), 'Grace CPUs', 'racks × 36'),
    statTile(
      '≈' + fmt(MW, 1) + ' MW',
      'IT load (planning)',
      `range ${fmt(MWlo, 1)}–${fmt(MWhi, 1)} MW · approx – verify`,
    ),
    statTile(fmt(waves), 'delivery waves', `one wave per week${SC.pilot ? ' + pilot SU' : ''}`),
    statTile(fmt(SUs), 'Scalable Units', `${S.su} racks/SU (illustrative)`),
    statTile('≈' + fmt(day, 1), 'racks / working day', `dock & install rate · ${S.days}-day week`),
    statTile(
      'W' + Math.ceil(lastAcc - 1),
      'last customer acceptance',
      `baseline plan · ${endOfWeekDate(Math.ceil(lastAcc - 1))}`,
    ),
  ].join('');
  const rows = [
    ['GPUs', `${fmt(R)} racks × 72 GPUs`, fmt(G)],
    ['Grace CPUs', `${fmt(R)} racks × 36 CPUs`, fmt(C)],
    ['IT load (planning)', `${fmt(R)} × ${S.kw} kW ÷ 1,000`, fmt(MW, 1) + ' MW'],
    ['IT load (range)', `${fmt(R)} × 132–142 kW ÷ 1,000`, `${fmt(MWlo, 1)}–${fmt(MWhi, 1)} MW`],
    ['Heat to liquid', `${fmt(MW, 1)} MW × ${S.liq}%`, fmt((MW * S.liq) / 100, 1) + ' MW'],
    ['Heat to air', `${fmt(MW, 1)} MW × ${100 - S.liq}%`, fmt((MW * (100 - S.liq)) / 100, 1) + ' MW'],
    ['Delivery waves', `⌈${fmt(R)} ÷ ${S.rate} per week⌉`, fmt(waves)],
    ['Dock / install rate', `${S.rate} racks ÷ ${S.days} working days`, fmt(day, 1) + ' racks/day'],
    ['Scalable Units', `⌈${fmt(R)} ÷ ${S.su} racks/SU⌉`, fmt(SUs)],
    ['Compute-fabric links (GPU side)', `${fmt(R)} × ${S.links} links/rack`, fmt(R * S.links)],
  ];
  $('#calcTable').innerHTML =
    '<tbody>' +
    rows
      .map((r) => `<tr><td><b>${r[0]}</b></td><td class="muted">${r[1]}</td><td>${r[2]}</td></tr>`)
      .join('') +
    '</tbody>';
  $('#partyCards').innerHTML = PARTIES.map(
    (p) =>
      `<div class="card party" data-style="--c:${p.c};padding:10px 12px"><h4>${p.name}</h4><div data-style="font-size:.86rem;color:var(--text-2)">${p.role}</div></div>`,
  ).join('');
  $('#pmWaves').textContent = fmt(waves);
  $('#pmDock').textContent = fmt(day, 0);
  $('#pmMW').textContent = fmt(MW, 0);
}

/* =====================================================================
   SECTION 2 – Rack anatomy & building inputs
   ===================================================================== */
let rackSel = 'ctray';
function renderRack() {
  const svg = $('#rackSvg');
  const x = 24,
    w = 200,
    top = 44,
    uh = 11.4;
  let s = '';
  s += `<text x="${x}" y="28" data-style="fill:var(--text);font-weight:600;font-size:13px">Front view (48U)</text>`;
  s += `<rect x="${x - 8}" y="${top - 8}" width="${w + 16}" height="${48 * uh + 16}" rx="6" data-style="fill:var(--surface-3);stroke:var(--border-strong)"/>`;
  const layout = [
    ['oob', 2, 'OOB switches ×2', 'var(--surface-2)'],
    ['gap', 1],
    ['psu', 4, 'Power shelves ×4', 'var(--surface)'],
    ['gap', 1],
    ['ctray', 10, 'Compute trays ×10', 'var(--s1)'],
    ['nvsw', 9, 'NVLink switch trays ×9', 'var(--s3)'],
    ['ctray', 8, 'Compute trays ×8', 'var(--s1)'],
    ['gap', 1],
    ['psu', 4, 'Power shelves ×4', 'var(--surface)'],
    ['gap', 8, 'Reserved / cable management'],
  ];
  let u = 0;
  layout.forEach(([k, n, lbl, fill]) => {
    const y = top + u * uh;
    if (k === 'gap') {
      if (lbl)
        s += `<text x="${x + w / 2}" y="${y + (n * uh) / 2 + 4}" text-anchor="middle" data-style="fill:var(--text-3);font-size:11px">${lbl}</text>`;
      u += n;
      return;
    }
    const P = RACK_PARTS[k];
    s += `<g class="hit ${k === rackSel ? 'sel' : ''}" data-part="${k}" tabindex="0" role="button" aria-label="${esc(P.name)}">`;
    for (let j = 0; j < n; j++)
      s += `<rect class="c" x="${x}" y="${y + j * uh + 0.6}" width="${w}" height="${uh - 1.4}" rx="2" data-style="fill:${fill};stroke:var(--border-strong)"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${n * uh}" fill="transparent"/>`;
    s += `<text x="${x + w / 2}" y="${y + (n * uh) / 2 + 4}" text-anchor="middle" data-style="fill:var(--text);font-size:11.5px;font-weight:600;pointer-events:none">${lbl}</text></g>`;
    u += n;
  });
  // rear view
  const rx = 262,
    rw = 136;
  s += `<text x="${rx}" y="28" data-style="fill:var(--text);font-weight:600;font-size:13px">Rear features</text>`;
  s += `<rect x="${rx - 8}" y="${top - 8}" width="${rw + 16}" height="${48 * uh + 16}" rx="6" data-style="fill:var(--surface-3);stroke:var(--border-strong)"/>`;
  const hg = (k, inner) =>
    `<g class="hit ${k === rackSel ? 'sel' : ''}" data-part="${k}" tabindex="0" role="button" aria-label="${esc(RACK_PARTS[k].name)}">${inner}</g>`;
  s += hg(
    'mani',
    `<rect class="c" x="${rx}" y="${top}" width="16" height="${48 * uh}" rx="4" data-style="fill:var(--s5);stroke:var(--border-strong)"/><rect class="c" x="${rx + rw - 16}" y="${top}" width="16" height="${48 * uh}" rx="4" data-style="fill:var(--s9);stroke:var(--border-strong)"/><text x="${rx + 8}" y="${top + 48 * uh + 26}" text-anchor="middle" data-style="fill:var(--text-2);font-size:10px">Supply</text><text x="${rx + rw - 8}" y="${top + 48 * uh + 26}" text-anchor="middle" data-style="fill:var(--text-2);font-size:10px">Return</text>`,
  );
  s += hg(
    'bus',
    `<rect class="c" x="${rx + rw / 2 - 9}" y="${top}" width="18" height="${48 * uh}" rx="3" data-style="fill:var(--pm4);stroke:var(--border-strong);opacity:.85"/><text x="${rx + rw / 2}" y="${top + 48 * uh + 26}" text-anchor="middle" data-style="fill:var(--text-2);font-size:10px">DC busbar</text>`,
  );
  const sy = top + 8 * uh,
    sh = 27 * uh;
  s += hg(
    'spine',
    `<rect class="c" x="${rx + 22}" y="${sy}" width="${rw / 2 - 36}" height="${sh}" rx="3" data-style="fill:var(--surface);stroke:var(--border-strong)"/><rect class="c" x="${rx + rw / 2 + 14}" y="${sy}" width="${rw / 2 - 36}" height="${sh}" rx="3" data-style="fill:var(--surface);stroke:var(--border-strong)"/>` +
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map(
          (j) =>
            `<line x1="${rx + 26}" x2="${rx + rw / 2 - 18}" y1="${sy + 10 + (j * sh) / 9.3}" y2="${sy + 10 + (j * sh) / 9.3}" data-style="stroke:var(--text-3)"/><line x1="${rx + rw / 2 + 18}" x2="${rx + rw - 26}" y1="${sy + 10 + (j * sh) / 9.3}" y2="${sy + 10 + (j * sh) / 9.3}" data-style="stroke:var(--text-3)"/>`,
        )
        .join('') +
      `<text x="${rx + rw / 2}" y="${sy + sh + 14}" text-anchor="middle" data-style="fill:var(--text-2);font-size:10px">NVLink cable cartridges</text>`,
  );
  s += hg(
    'leak',
    `<rect class="c" x="${rx + 20}" y="${top + 48 * uh - 20}" width="${rw - 40}" height="14" rx="3" data-style="fill:var(--surface);stroke:var(--border-strong)"/><text x="${rx + rw / 2}" y="${top + 48 * uh - 9}" text-anchor="middle" data-style="fill:var(--text);font-size:10px;pointer-events:none">Leak sensor tray</text>`,
  );
  s += hg(
    'fans',
    `<rect class="c" x="${x}" y="${top + 48 * uh + 16}" width="${w}" height="20" rx="4" data-style="fill:var(--surface);stroke:var(--border-strong)"/><text x="${x + w / 2}" y="${top + 48 * uh + 30}" text-anchor="middle" data-style="fill:var(--text);font-size:11px;pointer-events:none">↑ Airflow – residual heat to air</text>`,
  );
  svg.innerHTML = s;
  $$('.hit', svg).forEach((g) =>
    g.addEventListener('click', () => {
      rackSel = g.dataset.part;
      renderRack();
      const n = $(`.hit[data-part="${rackSel}"]`, svg);
      n && n.focus({ preventScroll: true });
    }),
  );
  const P = RACK_PARTS[rackSel];
  $('#rackInfo').innerHTML =
    `<div class="row" data-style="justify-content:space-between"><h3 data-style="margin:0">${P.name}</h3>${chip(P.owner)}</div><p class="what">${P.what}</p><div class="wrong"><b>What can go wrong during deployment:</b> ${P.wrong}</div><p class="footnote">Workstream shown is the HW Vendor owner most involved during deployment. Figures approximate – verify.</p>`;
  armTerms($('#rackInfo'));
  $('#rackSpecs').innerHTML =
    '<tbody>' +
    RACK_SPECS.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('') +
    '</tbody>';
}
function renderInputs() {
  const kw = S.kw,
    liq = (kw * S.liq) / 100,
    air = kw - liq,
    MW = (S.total * kw) / 1000;
  const svg = $('#inputsSvg');
  const src = [
    {
      y: 18,
      t: 'Power',
      d: 'Utility → switchgear → UPS → busway → tap-off',
      lbl: `≈${fmt(kw)} kW per rack · A/B feeds · power whips`,
      tip: `<b>Power</b>≈${fmt(kw)} kW per rack (approx.), delivered as AC to the rack's power shelves via busway tap-offs and whips. Both feeds energized and tested at each position. Program total ≈${fmt(MW, 1)} MW IT load.`,
      own: 'pm1',
    },
    {
      y: 92,
      t: 'Liquid',
      d: 'Chillers/dry coolers → facility water → CDU → secondary loop',
      lbl: `≈${fmt(liq)} kW of heat to liquid (${S.liq}%)`,
      tip: `<b>Liquid cooling</b>Facility water feeds the CDUs; the CDU cools a clean secondary loop that connects to the rack manifold via quick disconnects. Must be flushed, filtered, pressure-tested and chemistry-approved. ≈${fmt(liq)} kW per rack, ≈${fmt((MW * S.liq) / 100, 1)} MW for the program.`,
      own: 'pm1',
    },
    {
      y: 166,
      t: 'Air',
      d: 'CRAH / air handling, containment',
      lbl: `≈${fmt(air)} kW of heat to air (${100 - S.liq}%)`,
      tip: `<b>Air cooling</b>Power shelves, switches and NICs still reject heat to air – ≈${fmt(air)} kW per rack, ≈${fmt((MW * (100 - S.liq)) / 100, 1)} MW for the program. Often under-estimated in "liquid-cooled" halls.`,
      own: 'pm1',
    },
    {
      y: 240,
      t: 'Network',
      d: 'Network racks, fiber trunks, OOB core',
      lbl: `≈${S.links} × 800G fabric + OOB + front-end`,
      tip: `<b>Network</b>Compute fabric (≈${S.links} × 800G per rack, verify), front-end/storage and the out-of-band management network. Trunks and network racks must be in place before racks are cabled. Owned by PM-4 with the customer network team.`,
      own: 'pm4',
    },
    {
      y: 314,
      t: 'Space & weight',
      d: 'Floor loading, move-in path, dock',
      lbl: 'well over 1 t on ≈0.7 m² footprint (verify)',
      tip: `<b>Space & weight</b>Each rack is well over a tonne (verify) on a ~0.6 × 1.2 m footprint. Floor loading, ramps, lifts, door heights and turning space must be verified for the crated and uncrated rack.`,
      own: 'pm1',
    },
  ];
  let s = `<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" data-style="fill:var(--text-3)"/></marker></defs>`;
  src[1].d = 'Facility water → CDU → secondary loop';
  src[0].d = 'Switchgear → UPS → busway → tap-off';
  src.forEach((o) => {
    const cy = o.y + 26;
    s += `<g tabindex="0" data-tip="${esc(o.tip)}" data-style="cursor:help"><rect x="6" y="${o.y}" width="262" height="52" rx="8" data-style="fill:var(--surface-2);stroke:${OWNER_COLOR[o.own]};stroke-width:1.5"/><text x="18" y="${o.y + 21}" data-style="fill:var(--text);font-weight:700;font-size:13px">${o.t}</text><text x="18" y="${o.y + 39}" data-style="fill:var(--text-2);font-size:11px">${o.d}</text>
    <rect x="270" y="${o.y}" width="318" height="52" fill="transparent"/><line x1="272" y1="${cy}" x2="596" y2="${cy}" data-style="stroke:var(--text-3)" stroke-width="2" marker-end="url(#arr)"/>
    <text x="282" y="${cy - 7}" data-style="fill:var(--text);font-size:11.5px;font-weight:600">${o.lbl}</text></g>`;
  });
  s += `<rect x="600" y="12" width="140" height="360" rx="10" data-style="fill:var(--s1);stroke:var(--border-strong)"/><text x="670" y="182" text-anchor="middle" data-style="fill:var(--text);font-weight:700;font-size:14px">GB300 NVL72</text><text x="670" y="200" text-anchor="middle" data-style="fill:var(--text-2);font-size:12px">one rack position</text><text x="670" y="218" text-anchor="middle" data-style="fill:var(--text-2);font-size:11px">× ${fmt(S.total)} positions</text>`;
  const checks = [
    'Busway/tap-offs energized & tested (A and B)',
    'CDU commissioned; loop flushed & filtered',
    'Pressure test passed; chemistry signed off',
    'Air cooling & containment for the air share',
    'Leak detection wired to facility monitoring',
    'Fire suppression & env. monitoring live',
    'Floor loading & move-in path verified',
    'Network racks & trunks in place; OOB live',
    'Access/badging, dock slots & staging space',
  ];
  s += `<text x="770" y="30" data-style="fill:var(--text);font-weight:700;font-size:13px">PM-1 verifies before the Site-Ready Certificate</text>`;
  checks.forEach((c, i) => {
    s += `<text x="770" y="${60 + i * 33}" data-style="fill:var(--text-2);font-size:12px"><tspan data-style="fill:var(--good-ink);font-weight:700">✓</tspan>  ${c}</text>`;
  });
  svg.innerHTML = s;
}

/* =====================================================================
   SECTION 3 – Stakeholders & RACI
   ===================================================================== */
function renderStake() {
  const box = (x, y, w, h, c, t, sub) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" data-style="fill:var(--surface-2);stroke:${c};stroke-width:2.5"/><text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" data-style="fill:var(--text);font-weight:700;font-size:15px">${t}</text>` +
    sub
      .map(
        (l, i) =>
          `<text x="${x + w / 2}" y="${y + 50 + i * 17}" text-anchor="middle" data-style="fill:var(--text-2);font-size:11.5px">${l}</text>`,
      )
      .join('');
  const arrow = (d, lbl, lx, ly, anchor = 'middle', tipTxt = '') =>
    `<g ${tipTxt ? `tabindex="0" data-tip="${esc(tipTxt)}"` : ''}><path d="${d}" fill="none" data-style="stroke:var(--text-3)" stroke-width="2" marker-end="url(#arr2)"/><text x="${lx}" y="${ly}" text-anchor="${anchor}" data-style="fill:var(--text);font-size:11.5px;font-weight:600">${lbl}</text></g>`;
  let s = `<defs><marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" data-style="fill:var(--text-3)"/></marker></defs>`;
  s += box(30, 20, 250, 120, 'var(--cust)', 'Customer', [
    'Owns the racks & network design',
    'Defines & signs final acceptance',
  ]);
  s += box(30, 250, 250, 120, 'var(--colo)', 'Colocation provider', [
    'Owns building, power, cooling',
    'White space, security, dock',
  ]);
  s += box(380, 135, 260, 130, 'var(--pgm)', 'HW Vendor', [
    '1 Program Manager + 5 PMs',
    'Racks, rack & stack, integration',
    'Verifies site readiness',
  ]);
  s += box(720, 135, 250, 130, 'var(--nvps)', 'NVIDIA Professional Services', [
    'OS, drivers & firmware',
    'Cluster management',
    'Fabric & performance tests',
  ]);
  s += arrow(
    'M280 80 C 340 80, 380 110, 420 133',
    'PO, network design, acceptance criteria',
    300,
    70,
    'start',
    'Customer → HW Vendor: purchase order, cable & IP plan, acceptance criteria, change approvals.',
  );
  s += arrow(
    'M280 310 C 340 310, 380 290, 420 267',
    'Site-Ready rows, dock, access',
    300,
    330,
    'start',
    'Colo → HW Vendor: certified rows (power, liquid, air), dock slots, badging and escorts. HW Vendor PM-1 verifies; colo fixes.',
  );
  s += arrow(
    'M640 200 L 718 200',
    'Handover 1',
    679,
    190,
    'middle',
    'HW Vendor → NVIDIA PS: physically accepted Scalable Units with handover package (serials, cable maps, test results).',
  );
  s += arrow(
    'M845 133 C 845 60, 500 40, 282 50',
    'Handover 2: validated cluster → customer acceptance',
    600,
    34,
    'middle',
    'NVIDIA PS validation report → customer acceptance, coordinated end-to-end by the HW Vendor Program Manager.',
  );
  s += `<line x1="155" y1="140" x2="155" y2="250" data-style="stroke:var(--border-strong)" stroke-dasharray="5 4" stroke-width="2"/><text x="165" y="200" data-style="fill:var(--text-2);font-size:11px">colo contract (space, power, cooling)</text>`;
  s += `<text x="845" y="300" text-anchor="middle" data-style="fill:var(--text-2);font-size:11px">Hardware defects found in validation →</text><text x="845" y="316" text-anchor="middle" data-style="fill:var(--text-2);font-size:11px">back to HW Vendor PM-5 (RMA / spares)</text>`;
  $('#stakeSvg').innerHTML = s;
}
let raciParty = -1;
function renderRaci() {
  $('#raciFilter').innerHTML = ['All', ...RACI_COLS]
    .map((c, i) => `<button aria-pressed="${raciParty === i - 1}" data-i="${i - 1}">${c}</button>`)
    .join('');
  $$('#raciFilter button').forEach(
    (b) =>
      (b.onclick = () => {
        raciParty = +b.dataset.i;
        renderRaci();
      }),
  );
  let h =
    '<thead><tr><th>Activity</th>' +
    RACI_COLS.map(
      (c, i) => `<th class="${raciParty === i ? 'hl' : ''}" data-style="text-align:center">${c}</th>`,
    ).join('') +
    '<th>HW Vendor lead</th></tr></thead><tbody>';
  RACI.forEach((r) => {
    h += `<tr><td>${r[0]}</td>`;
    for (let i = 0; i < 4; i++) {
      const v = r[i + 1];
      const cls = v.includes('A') ? 'A' : v.includes('R') ? 'R' : v === 'C' ? 'C' : 'I';
      const dim = raciParty >= 0 && raciParty !== i ? 'dim' : '';
      h += `<td class="cell ${cls} ${dim} ${raciParty === i ? 'hl' : ''}">${v}</td>`;
    }
    const own = Object.keys(OWNER_LABEL).find((k) => OWNER_LABEL[k] === r[5]);
    h += `<td>${own ? chip(own) : r[5]}</td></tr>`;
  });
  $('#raciTable').innerHTML = h + '</tbody>';
}

/* =====================================================================
   SECTION 4 – Workstreams & split comparison
   ===================================================================== */
let wsSel = 'pm1',
  splitMode = 'ws';
function renderWS() {
  $('#wsCards').innerHTML = WS_ORDER.map((k) => {
    const w = WS[k];
    return `<div class="card ws-card" data-style="--c:${w.c}" tabindex="0" role="button" aria-expanded="${k === wsSel}" data-ws="${k}"><div class="id">${w.id}</div><b data-style="font-size:.92rem;line-height:1.25;display:block;margin-top:2px">${w.name}</b><p>${w.short}</p></div>`;
  }).join('');
  $$('#wsCards .ws-card').forEach(
    (c) =>
      (c.onclick = () => {
        wsSel = c.dataset.ws;
        renderWS();
      }),
  );
  const w = WS[wsSel];
  const li = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>';
  const risks = w.risks
    .map((id) => {
      const r = RISKS.find((x) => x.id === id);
      return `<li><a href="#risks" data-risk="${id}">${id}</a> ${r.title}</li>`;
    })
    .join('');
  const mr = `<table class="tbl mini-raci"><thead><tr><th>Activity</th><th>HW Vendor ${w.id}</th><th>Colo</th><th>Customer</th><th>NVIDIA PS</th></tr></thead><tbody>${w.raci
    .map(
      (r) =>
        `<tr><td>${r[0]}</td>${r
          .slice(1)
          .map((v) => `<td data-style="text-align:center;font-weight:700">${v}</td>`)
          .join('')}</tr>`,
    )
    .join('')}</tbody></table>`;
  $('#wsDetail').style.setProperty('--c', w.c);
  $('#wsDetail').innerHTML =
    `<div class="row" data-style="justify-content:space-between"><h3 data-style="margin:0"><span data-style="color:${w.c}">${w.id}</span> · ${w.name}</h3>${wsSel === 'pgm' ? '<span class="badge">Accountable end-to-end → Handover 2</span>' : '<span class="badge">Scope ends at Handover 1 to NVIDIA PS</span>'}</div>
  ${w.why ? `<p data-style="margin-top:8px">${w.why}</p>` : ''}
  <div class="grid g3" data-style="margin-top:6px"><div><h4>Scope</h4>${li(w.scope)}</div><div><h4>Deliverables</h4>${li(w.deliv)}<h4>Interfaces</h4>${li(w.intf)}</div><div><h4>KPIs</h4>${li(w.kpis)}<h4>Top risks</h4><ul>${risks}</ul></div></div>
  <h4>Mini-RACI <span class="badge illus">illustrative</span></h4>${mr}`;
  armTerms($('#wsDetail'));
  $$('#wsDetail [data-risk]').forEach(
    (a) =>
      (a.onclick = (e) => {
        riskSel = a.dataset.risk;
        resetRiskFilters();
        renderRisks();
      }),
  );
}
function renderSplit() {
  $$('#splitToggle button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === splitMode));
  const svg = $('#splitSvg');
  const waves = 10,
    weeks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  const L = 58,
    T = 40,
    cwid = 24,
    rh = 26;
  let s = '';
  const own = (wv, k) => {
    const o = k - wv;
    if (o < -6 || o > 5) return null;
    if (o >= 3) return o >= 5 ? 'cust' : 'nvps';
    if (splitMode === 'ws') {
      if (o <= -3) return 'pm1';
      if (o <= -1) return 'pm2';
      if (o === 0) return 'pm3';
      if (o === 1) return 'pm4';
      return 'pm5';
    }
    return ['pm1', 'pm2', 'pm3', 'pm4', 'pm5'][Math.floor((wv - 1) / 2)];
  };
  const hk = 5;
  weeks.forEach((k, j) => {
    s += `<text x="${L + j * cwid + cwid / 2}" y="${T - 8}" text-anchor="middle" data-style="fill:var(--text-2);font-size:10px">${k}</text>`;
  });
  s += `<text x="${L}" y="14" data-style="fill:var(--text);font-size:12px;font-weight:600">Week →</text>`;
  s += `<rect x="${L + weeks.indexOf(hk) * cwid - 2}" y="${T - 4}" width="${cwid + 4}" height="${waves * rh + 8}" rx="4" data-style="fill:none;stroke:var(--text)" stroke-width="2"/>`;
  for (let wv = 1; wv <= waves; wv++) {
    const y = T + (wv - 1) * rh;
    s += `<text x="${L - 8}" y="${y + rh / 2 + 4}" text-anchor="end" data-style="fill:var(--text-2);font-size:11px">Wave ${wv}</text>`;
    weeks.forEach((k, j) => {
      const o = own(wv, k);
      if (!o) return;
      s += `<rect x="${L + j * cwid + 1}" y="${y + 2}" width="${cwid - 2}" height="${rh - 4}" rx="3" data-style="fill:${OWNER_COLOR[o]};opacity:${o === 'nvps' || o === 'cust' ? 0.45 : 0.9}" data-tip="${esc(`<b>Wave ${wv}, week ${k}</b>${OWNER_LABEL[o]}`)}"/>`;
    });
  }
  s += `<text x="${L + weeks.indexOf(hk) * cwid + cwid / 2}" y="${T + waves * rh + 22}" text-anchor="middle" data-style="fill:var(--text);font-size:11px;font-weight:600">Week 5: who is talking to the colo, dock, crews and NVIDIA PS?</text>`;
  svg.innerHTML = s;
  const leg =
    WS_ORDER.slice(0, 5)
      .map((k) => `<span><i data-style="--c:${OWNER_COLOR[k]}"></i>${OWNER_LABEL[k]}</span>`)
      .join('') +
    `<span><i data-style="--c:var(--nvps);opacity:.5"></i>NVIDIA PS</span><span><i data-style="--c:var(--cust);opacity:.5"></i>Customer acceptance</span>`;
  const T1 = `<div class="legend">${leg}</div>`;
  $('#splitText').innerHTML =
    splitMode === 'ws'
      ? `${T1}<h3>Split by workstream ✓</h3><p>Colour bands run <b>diagonally</b>: each PM does the same job on every wave as it passes through their stage. In week 5, five different waves are in five different stages – and each one has a single, specialist HW Vendor owner.</p>
  <table class="tbl"><thead><tr><th>In week 5…</th><th>Interfaces per PM</th></tr></thead><tbody><tr><td>PM-1 talks to the colo facility manager about rows for waves 8–10</td><td class="num">1–2</td></tr><tr><td>PM-2 runs build, freight and the dock for waves 6–7</td><td class="num">1–2</td></tr><tr><td>PM-3 installs wave 5 with the crews and colo electricians</td><td class="num">1–2</td></tr><tr><td>PM-4 cables wave 4; PM-5 accepts wave 3 and hands it to NVIDIA PS</td><td class="num">1–2</td></tr></tbody></table>
  <ul><li>One HW Vendor voice per external interface (colo, dock, crews, customer network team, NVIDIA PS).</li><li>Learning compounds: the Wave 1 lesson is applied by the <i>same person</i> on Wave 2.</li><li>Specialist depth: liquid cooling, logistics and fiber are different skills.</li><li>Clean scope end at Handover 1; the PgM integrates across the seams.</li></ul>`
      : `${T1}<h3>Split by phase ✗</h3><p>Colour bands run <b>horizontally</b>: each PM owns two waves end-to-end. It looks tidy on paper, but in week 5 <b>all five PMs are active at once</b>, each in a different stage.</p>
  <table class="tbl"><thead><tr><th>In week 5…</th><th>Interfaces per PM</th></tr></thead><tbody><tr><td>Every PM is negotiating with the same colo facility manager, dock, crews and NVIDIA PS – for different waves</td><td class="num">5–6</td></tr><tr><td>Conflicting priorities for one dock and one crew pool</td><td class="num">–</td></tr></tbody></table>
  <ul><li>Five HW Vendor voices hitting each external party with competing asks.</li><li>Every PM must be expert in facilities, logistics, installation, fiber and acceptance.</li><li>Lessons stay with the PM who learned them; Wave 9 repeats Wave 1's mistakes.</li><li>Later PMs sit idle early, then everyone peaks together.</li></ul>`;
}

/* =====================================================================
   SECTION 5 – Journey
   ===================================================================== */
let jSel = 0;
function renderJourney() {
  $('#journeyRow').innerHTML = JOURNEY.map(
    (j, i) =>
      `<div class="jstep">${i ? '<div class="jarrow" aria-hidden="true">→</div>' : ''}<button class="jnode ${j.ho ? 'ho' : ''}" data-style="--c:${OWNER_COLOR[j.owner]}" aria-pressed="${i === jSel}" data-i="${i}"><span class="k">${j.k}${j.gate ? '<span class="gate">GATE</span>' : ''}</span><span class="nm">${j.name}</span>${chip(j.owner)}</button></div>`,
  ).join('');
  $$('#journeyRow .jnode').forEach(
    (b) =>
      (b.onclick = () => {
        jSel = +b.dataset.i;
        renderJourney();
      }),
  );
  const j = JOURNEY[jSel];
  $('#journeyDetail').innerHTML =
    `<div class="row" data-style="justify-content:space-between"><h3 data-style="margin:0">${j.k} · ${j.name} ${j.gate ? '<span class="gate">GATE</span>' : ''}</h3><div class="row">${chip(j.owner)}<span class="badge">Typical duration: ${j.dur}</span></div></div>
  <div class="grid g3" data-style="margin-top:8px"><div><h4 data-style="font-size:.78rem;text-transform:uppercase;color:var(--text-2)">Entry criteria</h4><p>${j.entry}</p></div><div><h4 data-style="font-size:.78rem;text-transform:uppercase;color:var(--text-2)">Exit criteria</h4><p>${j.exit}</p></div><div><h4 data-style="font-size:.78rem;text-transform:uppercase;color:var(--text-2)">PM tip</h4><p>${j.note}</p></div></div>`;
  $('#suRacksLbl').textContent = S.su;
  $('#suRateLbl').textContent = S.rate;
  $('#suPerWk').textContent = fmt(S.rate / S.su, 1);
  $('#suTotal').textContent = fmt(Math.ceil(S.total / S.su));
  let s = '';
  const n = Math.min(S.su, 12);
  const rw = Math.min(26, 250 / n);
  for (let i = 0; i < n; i++)
    s += `<rect x="${10 + i * (rw + 3)}" y="30" width="${rw}" height="60" rx="3" data-style="fill:var(--s3);stroke:var(--border-strong)"/>`;
  const nx = 10 + n * (rw + 3) + 10;
  s += `<rect x="${nx}" y="30" width="${rw}" height="60" rx="3" data-style="fill:var(--pm4);opacity:.8;stroke:var(--border-strong)"/><text x="${nx + rw / 2}" y="104" text-anchor="middle" data-style="fill:var(--text-2);font-size:10px">network</text>`;
  s += `<path d="M10 22 L10 14 L${nx + rw} 14 L${nx + rw} 22" fill="none" data-style="stroke:var(--text)" stroke-width="1.5"/><text x="${(10 + nx + rw) / 2}" y="10" text-anchor="middle" data-style="fill:var(--text);font-size:11px;font-weight:600">1 Scalable Unit = ${S.su} racks${S.su > 12 ? ' (12 shown)' : ''} + its network gear</text>`;
  s += `<text x="10" y="120" data-style="fill:var(--text-2);font-size:10.5px">Handed over and tested together – never half an SU.</text>`;
  $('#suSvg').innerHTML = s;
}

/* =====================================================================
   SECTION 7 – Risks
   ===================================================================== */
let riskSel = 'R01',
  heatSel = null;
function getRisks() {
  return RISKS.map((r) => {
    const x = { ...r };
    if (SC.whatIf === 'cooling' && (r.id === 'R02' || r.id === 'R01')) {
      x.L = 5;
      if (r.id === 'R02') x.status = 'Issue';
    }
    if (SC.whatIf === 'optics' && r.id === 'R09') {
      x.L = 5;
      x.status = 'Issue';
    }
    if (SC.whatIf === 'nvps' && r.id === 'R18') {
      x.L = 5;
      x.status = 'Issue';
    }
    if (SC.whatIf === 'cooling' && SC.ship === 'plan' && r.id === 'R16') {
      x.L = 5;
      x.status = 'Issue';
    }
    x.score = x.L * x.I;
    return x;
  });
}
const sevColor = (s) => (s >= 15 ? 'var(--crit)' : s >= 8 ? 'var(--warn)' : 'var(--good)');
const sevLbl = (s) => (s >= 15 ? '■ High' : s >= 8 ? '▲ Medium' : '● Low');
function resetRiskFilters() {
  $('#fCat').value = '';
  $('#fOwner').value = '';
  $('#fStatus').value = '';
  heatSel = null;
}
function initRiskFilters() {
  $('#fCat').innerHTML =
    '<option value="">All categories</option>' + RISK_CATS.map((c) => `<option>${c}</option>`).join('');
  $('#fOwner').innerHTML =
    '<option value="">All owners</option>' +
    WS_ORDER.map((k) => `<option value="${k}">${OWNER_LABEL[k]}</option>`).join('');
  $('#fStatus').innerHTML =
    '<option value="">All statuses</option>' +
    ['Open', 'Monitoring', 'Issue', 'Closed'].map((c) => `<option>${c}</option>`).join('');
  ['#fCat', '#fOwner', '#fStatus'].forEach((id) => ($(id).onchange = renderRisks));
  $('#fReset').onclick = () => {
    resetRiskFilters();
    renderRisks();
  };
}
function renderRisks() {
  const all = getRisks();
  const fc = $('#fCat').value,
    fo = $('#fOwner').value,
    fs = $('#fStatus').value;
  const list = all
    .filter(
      (r) =>
        (!fc || r.cat === fc) &&
        (!fo || r.owner === fo) &&
        (!fs || r.status === fs) &&
        (!heatSel || (r.L === heatSel[0] && r.I === heatSel[1])),
    )
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  // heat map
  let h = '';
  for (let L = 5; L >= 1; L--) {
    h += `<div class="ax">${L}</div>`;
    for (let I = 1; I <= 5; I++) {
      const n = all.filter((r) => r.L === L && r.I === I).length;
      const sc = L * I;
      const sel = heatSel && heatSel[0] === L && heatSel[1] === I;
      h += `<div class="cell" role="button" tabindex="0" aria-pressed="${!!sel}" data-l="${L}" data-i="${I}" data-style="background:color-mix(in srgb,${sevColor(sc)} ${n ? 55 : 18}%,var(--surface));color:var(--text)" data-tip="${esc(`<b>Likelihood ${L} × Impact ${I} = ${sc}</b>${n} risk(s) – click to filter`)}">${n || ''}</div>`;
    }
  }
  h += `<div></div>` + [1, 2, 3, 4, 5].map((i) => `<div class="ax">${i}</div>`).join('');
  $('#heatmap').innerHTML =
    h +
    `<div class="ax" data-style="grid-column:1/-1;justify-content:flex-start;margin-top:-4px">↑ Likelihood · Impact →</div>`;
  $$('#heatmap .cell').forEach(
    (c) =>
      (c.onclick = () => {
        const L = +c.dataset.l,
          I = +c.dataset.i;
        heatSel = heatSel && heatSel[0] === L && heatSel[1] === I ? null : [L, I];
        renderRisks();
      }),
  );
  $('#riskCount').textContent =
    `${list.length} of ${all.length} risks shown${SC.whatIf !== 'none' ? ' · scenario adjusts likelihood/status' : ''}`;
  $('#riskTable').innerHTML =
    `<thead><tr><th>ID</th><th>Risk</th><th>Category</th><th>Owner</th><th>L×I</th><th>Status</th></tr></thead><tbody>` +
    list
      .map(
        (r) =>
          `<tr class="risk-row" tabindex="0" role="button" data-id="${r.id}" ${r.id === riskSel ? 'data-style="outline:2px solid var(--accent);outline-offset:-2px"' : ''}><td><b>${r.id}</b></td><td>${r.title}</td><td>${r.cat}</td><td>${chip(r.owner)}</td><td class="num"><span class="sw" data-style="--c:${sevColor(r.score)}"></span>${r.score}</td><td><span class="st ${r.status}">${r.status}</span></td></tr>`,
      )
      .join('') +
    '</tbody>';
  $$('#riskTable .risk-row').forEach(
    (tr) =>
      (tr.onclick = () => {
        riskSel = tr.dataset.id;
        renderRisks();
      }),
  );
  const r = all.find((x) => x.id === riskSel) || list[0];
  if (!r) {
    $('#riskDetail').innerHTML = '<p class="muted">No risks match the filters.</p>';
    return;
  }
  const li = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>';
  const det = $('#riskDetail');
  det.style.setProperty('--c', sevColor(r.score));
  det.innerHTML = `<div class="row" data-style="justify-content:space-between"><h3 data-style="margin:0">${r.id} · ${r.title}</h3><span class="st ${r.status}">${r.status}</span></div>
   <div class="row" data-style="margin:6px 0">${chip(r.owner)}<span class="badge">${r.cat}</span><span class="badge">L${r.L} × I${r.I} = ${r.score} · ${sevLbl(r.score)}</span></div>
   <p>${r.desc}</p><h4>Early-warning signals</h4>${li(r.signals)}<h4>PREVENT – mitigation before it happens</h4>${li(r.prevent)}<h4>RESPOND – contingency once it has happened</h4>${li(r.respond)}<h4>Escalation trigger</h4><p data-style="margin:2px 0"><b>⚑ ${r.trigger}</b> → escalate to ${r.owner === 'pgm' ? 'SteerCo' : 'Program Manager'}</p>`;
}

/* =====================================================================
   SECTION 9/10 – Playbook & glossary
   ===================================================================== */
let calWk = 'A';
function renderPlaybook() {
  $('#principles').innerHTML = PRINCIPLES.map(
    (p, i) =>
      `<div class="card principle"><div class="n">PRINCIPLE ${String(i + 1).padStart(2, '0')}</div><b>${p[0]}</b><p data-style="margin:4px 0 0;font-size:.92rem;color:var(--text-2)">${p[1]}</p></div>`,
  ).join('');
  renderCal();
  let st = {};
  try {
    st = JSON.parse(localStorage.getItem('gb300_first30') || '{}');
  } catch (e) {
    st = {};
  }
  $('#first30').innerHTML = FIRST30.map(
    (g, gi) =>
      `<div><h4>${g[0]}</h4><ul class="check">${g[1]
        .map((x, xi) => {
          const id = `f30_${gi}_${xi}`;
          return `<li><label><input type="checkbox" id="${id}" ${st[id] ? 'checked' : ''}><span>${x}</span></label></li>`;
        })
        .join('')}</ul></div>`,
  ).join('');
  const upd = () => {
    const boxes = $$('#first30 input');
    const n = boxes.filter((b) => b.checked).length;
    $('#f30lbl').textContent = `${n} of ${boxes.length} done`;
    $('#f30bar').style.width = (100 * n) / boxes.length + '%';
  };
  $$('#first30 input').forEach(
    (b) =>
      (b.onchange = () => {
        st[b.id] = b.checked;
        try {
          localStorage.setItem('gb300_first30', JSON.stringify(st));
        } catch (e) {}
        upd();
      }),
  );
  upd();
}
function renderCal() {
  $$('#calToggle button').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.v === calWk);
    b.onclick = () => {
      calWk = b.dataset.v;
      renderCal();
    };
  });
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const times = [...new Set(CADENCE.map((c) => c.tm))].sort();
  let h = '<div></div>' + days.map((d) => `<div class="h">${d}</div>`).join('');
  times.forEach((tm) => {
    h += `<div class="tm">${tm}</div>`;
    for (let d = 0; d < 5; d++) {
      const ev = CADENCE.find((c) => c.tm === tm && c.day.includes(d) && c.wk.includes(calWk));
      h += ev
        ? `<div class="ev" data-style="--c:${ev.c}"><b>${ev.name}</b><small>${ev.d}</small></div>`
        : '<div class="empty"></div>';
    }
  });
  $('#cal').innerHTML = h;
}
function renderGlossary() {
  const q = ($('#glSearch').value || '').toLowerCase().trim();
  const keys = Object.keys(GLOSSARY).sort((a, b) => GLOSSARY[a].term.localeCompare(GLOSSARY[b].term));
  const vis = keys.filter(
    (k) => !q || GLOSSARY[k].term.toLowerCase().includes(q) || GLOSSARY[k].def.toLowerCase().includes(q),
  );
  $('#glList').innerHTML =
    vis
      .map(
        (k) =>
          `<div class="gl-item" id="g-${k}"><dt>${GLOSSARY[k].term}</dt><dd>${GLOSSARY[k].def}</dd></div>`,
      )
      .join('') || '<p class="muted">No matching terms.</p>';
  $('#glCount').textContent = `${vis.length} of ${keys.length} terms`;
}
/* =====================================================================
   CHARTS
   ===================================================================== */
function lineChart(svg, o) {
  const W = cw(svg),
    H = o.h || 280,
    m = { l: o.l || 58, r: 18, t: 16, b: o.xLabel ? 44 : 28 };
  const iw = W - m.l - m.r,
    ih = H - m.t - m.b;
  const [x0, x1] = o.x;
  const ymax = o.yMax || niceMax(Math.max(1, ...o.series.flatMap((se) => se.pts.map((p) => p[1]))));
  const ymin = o.yMin || 0;
  const X = (v) => m.l + ((v - x0) / (x1 - x0)) * iw,
    Y = (v) => m.t + ih - ((v - ymin) / (ymax - ymin)) * ih;
  const yf = o.yFmt || ((v) => fmt(v));
  let s = '';
  for (let i = 0; i <= 5; i++) {
    const v = ymin + ((ymax - ymin) * i) / 5;
    s += `<line class="gl" x1="${m.l}" x2="${m.l + iw}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${yf(v)}</text>`;
  }
  (o.xTicks || []).forEach((v) => {
    s += `<text x="${X(v)}" y="${m.t + ih + 16}" text-anchor="middle">${o.xFmt(v)}</text>`;
  });
  s += `<g class="ax"><line x1="${m.l}" x2="${m.l + iw}" y1="${Y(ymin)}" y2="${Y(ymin)}"/></g>`;
  if (o.xLabel) s += `<text x="${m.l + iw / 2}" y="${H - 6}" text-anchor="middle">${o.xLabel}</text>`;
  if (o.yLabel)
    s += `<text transform="translate(12 ${m.t + ih / 2}) rotate(-90)" text-anchor="middle">${o.yLabel}</text>`;
  (o.refs || []).forEach((r) => {
    s += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(r.v)}" y2="${Y(r.v)}" data-style="stroke:${r.c || 'var(--text-3)'}" stroke-dasharray="3 3"/><text x="${m.l + iw - 4}" y="${Y(r.v) - 4}" text-anchor="end" data-style="fill:var(--text)">${r.lbl}</text>`;
  });
  o.series.forEach((se) => {
    if (!se.pts.length) return;
    const d = se.pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('');
    s += `<path d="${d}" fill="none" data-style="stroke:${se.c};opacity:${se.op || 1}" stroke-width="${se.w || 2}" ${se.dash ? `stroke-dasharray="${se.dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
  });
  if (o.now != null && o.now >= x0 && o.now <= x1)
    s += `<line class="now" x1="${X(o.now)}" x2="${X(o.now)}" y1="${m.t}" y2="${m.t + ih}"/><text x="${X(o.now) + 4}" y="${m.t + 10}" data-style="fill:var(--text);font-weight:600">${o.nowLbl || 'now'}</text>`;
  s += `<line class="hx" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" data-style="stroke:var(--text-3)" visibility="hidden"/><g class="hd"></g><rect class="ov" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.innerHTML = s;
  const ov = svg.querySelector('.ov'),
    hx = svg.querySelector('.hx'),
    hd = svg.querySelector('.hd');
  const xs = [...new Set(o.series.flatMap((se) => se.pts.map((p) => p[0])))].sort((a, b) => a - b);
  ov.addEventListener('mousemove', (e) => {
    const r = svg.getBoundingClientRect();
    const px = (e.clientX - r.left) * (W / r.width);
    const xv = x0 + ((px - m.l) / iw) * (x1 - x0);
    let xx = xs[0];
    xs.forEach((v) => {
      if (Math.abs(v - xv) < Math.abs(xx - xv)) xx = v;
    });
    hx.setAttribute('x1', X(xx));
    hx.setAttribute('x2', X(xx));
    hx.setAttribute('visibility', 'visible');
    let h = `<b>${o.xFmt(xx, true)}</b><table>`,
      dots = '';
    o.series.forEach((se) => {
      if (se.noTip) return;
      const p = se.pts.find((q) => Math.abs(q[0] - xx) < 1e-6);
      if (!p) return;
      h += `<tr><td><span class="sw" data-style="--c:${se.c}"></span>${se.name}</td><td data-style="text-align:right"><b>${yf(p[1])}</b></td></tr>`;
      dots += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" data-style="fill:${se.c};stroke:var(--surface)" stroke-width="2"/>`;
    });
    hd.innerHTML = dots;
    showTip(h + '</table>', e.clientX, e.clientY);
  });
  ov.addEventListener('mouseleave', () => {
    hx.setAttribute('visibility', 'hidden');
    hd.innerHTML = '';
    hideTip();
  });
}
function legendHTML(items) {
  return items
    .map(
      (i) =>
        `<span><i class="${i.ln ? 'ln' : ''} ${i.dash ? 'dash' : ''} ${i.hatch ? 'hatch' : ''}" data-style="--c:${i.c}"></i>${i.name}</span>`,
    )
    .join('');
}
function hbar(svg, o) {
  const W = cw(svg),
    rowH = o.rowH || 24,
    L = o.labelW || 180,
    R = 64,
    H = o.items.length * rowH + 8;
  const mx = o.max || niceMax(Math.max(1, ...o.items.map((i) => i.value)));
  const f = o.fmt || ((v) => fmt(v));
  let s = '';
  o.items.forEach((it, i) => {
    const y = i * rowH + 4;
    const bw = ((W - L - R) * it.value) / mx;
    s += `<g data-tip="${esc(it.tip || `<b>${it.label}</b>${f(it.value)}`)}"><rect x="0" y="${y}" width="${W}" height="${rowH}" fill="transparent"/><text x="${L - 8}" y="${y + rowH / 2 + 4}" text-anchor="end">${it.label}</text><rect x="${L}" y="${y + 4}" width="${Math.max(it.value > 0 ? 3 : 0, bw)}" height="${rowH - 8}" rx="3" data-style="fill:${it.c};stroke:var(--border-strong);stroke-width:${it.stroke ? 1 : 0}"/><text x="${L + bw + 6}" y="${y + rowH / 2 + 4}" data-style="fill:var(--text);font-weight:600">${f(it.value)}</text></g>`;
  });
  s += `<line x1="${L}" x2="${L}" y1="2" y2="${H - 2}" data-style="stroke:var(--axis)"/>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.innerHTML = s;
}
function vbar(svg, o) {
  const W = cw(svg),
    H = o.h || 200,
    m = { l: 44, r: 12, t: 18, b: o.xLabel ? 42 : 26 };
  const iw = W - m.l - m.r,
    ih = H - m.t - m.b;
  const mx = o.max || niceMax(Math.max(1, o.target || 0, ...o.items.map((i) => i.value)));
  const f = o.fmt || ((v) => fmt(v));
  const n = o.items.length,
    bw = Math.min(46, (iw / n) * 0.62);
  let s = '';
  const Y = (v) => m.t + ih - (v / mx) * ih;
  for (let i = 0; i <= 5; i++) {
    const v = (mx * i) / 5;
    s += `<line class="gl" x1="${m.l}" x2="${m.l + iw}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${o.axFmt ? o.axFmt(v) : fmt(v, v % 1 ? 1 : 0)}</text>`;
  }
  o.items.forEach((it, i) => {
    const cx = m.l + (iw * (i + 0.5)) / n;
    const h = (ih * it.value) / mx;
    s += `<g data-tip="${esc(it.tip || `<b>${it.label}</b>${f(it.value)}`)}"><rect x="${cx - iw / n / 2}" y="${m.t}" width="${iw / n}" height="${ih}" fill="transparent"/><rect x="${cx - bw / 2}" y="${Y(it.value)}" width="${bw}" height="${Math.max(it.value > 0 ? 2 : 0, h)}" rx="3" data-style="fill:${it.c}"/><text x="${cx}" y="${Y(it.value) - 4}" text-anchor="middle" data-style="fill:var(--text);font-weight:600">${f(it.value)}</text><text x="${cx}" y="${m.t + ih + 15}" text-anchor="middle">${it.label}</text></g>`;
  });
  s += `<g class="ax"><line x1="${m.l}" x2="${m.l + iw}" y1="${Y(0)}" y2="${Y(0)}"/></g>`;
  if (o.target != null)
    s += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(o.target)}" y2="${Y(o.target)}" data-style="stroke:var(--text)" stroke-dasharray="5 4" stroke-width="1.5" data-tip="${esc('<b>Target</b>' + (o.targetLbl || ''))}"/>`;
  if (o.xLabel) s += `<text x="${m.l + iw / 2}" y="${H - 6}" text-anchor="middle">${o.xLabel}</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.innerHTML = s;
}
function dataTable(cols, rows) {
  return `<details class="calc"><summary>View data as table</summary><div class="tblwrap" data-style="max-height:260px"><table class="tbl"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v, i) => `<td class="${i ? 'num' : ''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
}

/* =====================================================================
   SECTION 6 – Simulator
   ===================================================================== */
const wkOf = (t) => Math.ceil(t - 1e-6) - 1; // week in which time t falls (as end-of-week)
function issueKnownAt() {
  const full = MODEL.waves.filter((w) => !w.pilot);
  if (SC.whatIf === 'cooling' && full[2]) return full[2].N0 - 4;
  if (SC.whatIf === 'optics') return 3;
  if (SC.whatIf === 'nvps') {
    const f = MODEL.waves.find((w) => w.psWait > 0.05);
    return f ? f.win.sw[0] - 1 : 99;
  }
  return 99;
}
function known(t) {
  return SC.whatIf !== 'none' && t >= issueKnownAt();
}
function scanMax(m, fn) {
  let best = 0,
    bt = 0;
  for (let t = m.tStart; t <= m.tEnd; t += 0.1) {
    const v = fn(agg(m, t));
    if (v > best) {
      best = v;
      bt = t;
    }
  }
  return [best, bt];
}

function bufTarget(a) {
  return Math.min(2, Math.max(0, (S.total - a.tot[3]) / S.rate));
}
function renderSim() {
  const mw = maxWeek();
  ['#weekSlider', '#dWeekSlider'].forEach((id) => {
    $(id).max = mw;
  });
  WEEK = clamp(WEEK, -4, mw);
  $('#weekSlider').value = WEEK;
  $('#dWeekSlider').value = WEEK;
  const t = WEEK + 1,
    a = agg(MODEL, t),
    b = agg(BASE, t);
  $('#weekLbl').textContent = `End of Week ${WEEK}`;
  $('#dWeekLbl').textContent = `End of Week ${WEEK}`;
  $('#weekDate').textContent = 'as of ' + endOfWeekDate(WEEK);
  const sl =
    {
      none: 'Baseline plan',
      cooling: 'What-if: cooling loop delay',
      optics: 'What-if: optics shortage',
      nvps: 'What-if: NVIDIA PS capacity',
    }[SC.whatIf] + (SC.pilot ? ' + pilot SU' : '');
  $('#dScenarioLbl').textContent = 'Scenario: ' + sl + ' · simulated data';
  // control visibility
  $('#delayWrap').classList.toggle('hidden', SC.whatIf === 'none');
  $('#shipWrap').classList.toggle('hidden', SC.whatIf !== 'cooling');
  $('#reseqWrap').classList.toggle('hidden', SC.whatIf !== 'cooling');
  const inst = installsBetween(MODEL, WEEK, WEEK + 1),
    crew = inst / S.rate;
  const gx = MODEL.waves.filter((w) => w.buffer < 1.95).length;
  const slip = MODEL.tAcc - BASE.tAcc;
  const bufCls = a.buffer < bufTarget(a) - 0.05 ? 'kpi-alert' : 'kpi-ok';
  $('#simKpis').innerHTML = [
    statTile(a.inflight, 'waves in flight', 'shipped → customer-accepted', 'sm'),
    statTile(
      `<span class="${bufCls}">${fmt(Math.max(0, a.buffer), 1)} wk</span>`,
      'readiness buffer',
      `site-ready racks not yet installed ÷ weekly rate · target ≥ 2${gx ? ` · <b class="kpi-alert">${gx} gate exception(s)</b>` : ''}`,
      'sm',
    ),
    statTile(
      `${fmt(inst)} <small class="muted">racks</small>`,
      'installed this week',
      `crew load ${fmt(crew * 100)}% of ${S.rate}/wk`,
      'sm',
    ),
    statTile(
      `<span class="${a.staging > S.rate * 0.5 ? 'kpi-alert' : ''}">${fmt(a.staging)}</span>`,
      'racks on dock / staging',
      'received, not yet installed',
      'sm',
    ),
    statTile(
      `${fmt(a.tot[5])}`,
      'handed to NVIDIA PS',
      `plan ${fmt(b.tot[5])} · ${fmt(a.tot[5] * 72)} GPUs`,
      'sm',
    ),
    statTile(
      `${fmt(a.tot[7])}`,
      'customer-accepted',
      `plan ${fmt(b.tot[7])} · final W${wkOf(MODEL.tAcc)}${slip > 0.05 ? ` <b class="kpi-alert">(+${fmt(slip, 1)} wk)</b>` : ''}`,
      'sm',
    ),
  ].join('');
  renderRipple();
  renderGantt();
  renderBurn();
}
function renderRipple() {
  const slip = MODEL.tAcc - BASE.tAcc,
    full = MODEL.waves.filter((w) => !w.pilot),
    d = +SC.delay;
  let h = '';
  const fin = `last customer acceptance <b>W${wkOf(MODEL.tAcc)}</b> (${endOfWeekDate(wkOf(MODEL.tAcc))})`;
  const slipTxt =
    slip > 0.05
      ? `<b class="kpi-alert">+${fmt(slip, 1)} weeks</b> vs plan`
      : '<b class="kpi-ok">no slip</b> to the final date';
  if (SC.whatIf === 'none') {
    const [pk] = scanMax(MODEL, (x) => x.inflight);
    h = `<h4>Baseline</h4><p>Each wave follows the same rhythm. At steady state <b>${pk} waves are in flight at once</b>; ${fin}.`;
    h += SC.pilot
      ? ` The <b>pilot SU</b> runs through every gate in Week 1 and full rate starts in Week 3 – the final date moves from W${wkOf(NOPILOT.tAcc)} to W${wkOf(MODEL.tAcc)}, but Wave 1 starts with proven procedures, trained crews and tested acceptance criteria.</p>`
      : ` Tick <b>Pilot scenario</b> to see the cost and benefit of a first-of-a-kind SU, or pick a what-if.</p>`;
  }
  if (SC.whatIf === 'cooling') {
    const tw = full[2];
    const [stg] = scanMax(MODEL, (x) => x.staging);
    const idle = installsBetween(MODEL, tw.N0, tw.N0 + 1);
    h = `<h4>Ripple: Wave 3 cooling loop ${d} week(s) late</h4><ul>`;
    h +=
      SC.ship === 'ready'
        ? `<li><b>Ship-to-readiness:</b> Wave 3 racks are held at the factory – dock stays clear (peak staging ${fmt(stg)} racks).</li>`
        : `<li><b class="kpi-alert">Ship-to-plan:</b> Wave 3 racks arrive anyway and sit on the dock/staging for ~${d} week(s) (peak ${fmt(stg)} racks) – dock congestion, damage risk, insurance and warranty clocks running.</li>`;
    h +=
      SC.reseq === 'yes'
        ? `<li><b>Resequenced:</b> ${Math.min(d, full.length - 3)} later wave(s) pulled forward into the gap; the install crew stays busy (${fmt(idle)} racks installed in W${tw.N0}). Cost: those rows get only ~1 week readiness buffer → <b>${MODEL.waves.filter((w) => w.buffer < 1.95).length} gate exception(s)</b> to manage.</li>`
        : `<li><b>Slot held:</b> the crew installs only ${fmt(idle)} racks in W${tw.N0}; with fixed crew capacity every later wave queues behind Wave 3.</li>`;
    h += `<li>Result: ${slipTxt}; ${fin}.</li></ul>`;
  }
  if (SC.whatIf === 'optics') {
    const aff = MODEL.waves.filter((w) => w.flags.includes('optics')).map((w) => w.label);
    const [wip, wt] = scanMax(MODEL, (x) => x.states[4]);
    const [bw] = scanMax(BASE, (x) => x.states[4]);
    h = `<h4>Ripple: optics shortage W4–W${4 + d - 1}</h4><ul><li>Cabling pauses for ${aff.join(', ')}; installation keeps going, so <b>installed-but-not-cabled WIP</b> peaks at <b>${fmt(wip)} racks</b> (baseline ${fmt(bw)}) around W${wkOf(wt)}.</li><li>Physical acceptance, Handover 1, NVIDIA PS and customer acceptance shift with it.</li><li>Result: ${slipTxt}; ${fin}. <i>Install numbers look healthy – the problem only shows if you track WIP per stage.</i></li></ul>`;
  }
  if (SC.whatIf === 'nvps') {
    const mxw = Math.max(...MODEL.waves.map((w) => w.psWait));
    const ww = MODEL.waves.find((w) => w.psWait === mxw);
    h = `<h4>Ripple: NVIDIA PS capacity constrained</h4><ul><li>Only 2 parallel validation teams and ~${fmt(2.1 + 0.3 * d, 1)} weeks per wave (plan 2.1).</li><li>The queue grows every week: max wait <b>${fmt(mxw, 1)} weeks</b> (${ww ? ww.label : ''}). HW Vendor's installation and Handover 1 numbers stay on plan.</li><li>Result: ${slipTxt}; ${fin}. Customer acceptance – and typically billing/revenue – slips even though HW Vendor's PMs are "green".</li></ul>`;
  }
  $('#ripple').innerHTML = h;
  armTerms($('#ripple'));
}
function renderGantt() {
  const m = MODEL,
    svg = $('#gantt');
  const laneH = 6,
    gap = 2,
    rowH = 4 * (laneH + gap) + 12;
  const x0 = Math.floor(m.tStart),
    x1 = Math.ceil(Math.max(m.tEnd, BASE.tEnd)) + 1;
  const L = 112,
    W = Math.max(760, cw(svg)),
    iw = W - L - 14,
    T = 28,
    H = T + m.waves.length * rowH + 30;
  const X = (v) => L + ((v - x0) / (x1 - x0)) * iw;
  const t = WEEK + 1;
  let s = '';
  for (let k = x0; k < x1; k++) {
    const cur = k === WEEK;
    s += `<rect x="${X(k)}" y="${T - 4}" width="${X(k + 1) - X(k)}" height="${m.waves.length * rowH + 4}" data-style="fill:${cur ? 'var(--accent-soft)' : k % 2 ? 'var(--surface-2)' : 'transparent'}"/>`;
    if (x1 - x0 <= 30 || k % 2 === 0)
      s += `<text x="${(X(k) + X(k + 1)) / 2}" y="${T - 10}" text-anchor="middle" data-style="${cur ? 'fill:var(--accent);font-weight:700' : ''}">${k}</text>`;
  }
  s += `<text x="${L - 8}" y="${T - 10}" text-anchor="end" data-style="fill:var(--text);font-weight:600">Week</text>`;
  m.waves.forEach((w, i) => {
    const y = T + i * rowH;
    const fl = w.flags.includes('cooling')
      ? '⚠ late row'
      : w.flags.includes('pulled')
        ? '↑ pulled fwd'
        : w.flags.some((f) => ['optics', 'nvps', 'crew'].includes(f))
          ? '⚠ delayed'
          : '';
    s += `<text x="8" y="${y + 15}" data-style="fill:var(--text);font-weight:600">${w.label}</text><text x="8" y="${y + 28}" data-style="font-size:10px">${w.racks} racks${fl ? ` · <tspan data-style="fill:var(--crit-ink);font-weight:700">${fl}</tspan>` : ''}</text>`;
    STAGES.forEach((st) => {
      const [a, b] = w.win[st.k];
      const yy = y + 5 + st.lane * (laneH + gap);
      const tipH = `<b>${w.label} · ${st.lbl}</b>Owner: ${OWNER_LABEL[st.own]}<br>Weeks ${fmt(a, 1)} → ${fmt(b, 1)}<br>${dstr(dateAt(a))} → ${dstr(dateAt(b))}`;
      s += `<rect x="${X(a)}" y="${yy}" width="${Math.max(2, X(b) - X(a))}" height="${laneH}" rx="2" data-style="fill:${OWNER_COLOR[st.own]};opacity:${st.k === 'hyper' ? 0.45 : 0.92}" data-tip="${esc(tipH)}"/>`;
    });
    const bw = BASE.waves.find((x) => x.id === w.id);
    if (bw && SC.whatIf !== 'none' && Math.abs(bw.win.cust[1] - w.win.cust[1]) > 0.05) {
      const bx = X(bw.win.cust[1]),
        by = y + 5 + 2 * (laneH + gap) + laneH / 2;
      s += `<path d="M${bx} ${by - 5} L${bx + 5} ${by} L${bx} ${by + 5} L${bx - 5} ${by} Z" data-style="fill:none;stroke:var(--text)" stroke-width="1.5" data-tip="${esc(`<b>${w.label}</b>Planned customer acceptance: week ${fmt(bw.win.cust[1], 1)}`)}"/>`;
    }
    s += `<line x1="${L}" x2="${L + iw}" y1="${y + rowH - 1}" y2="${y + rowH - 1}" class="gl"/>`;
  });
  s += `<line class="now" x1="${X(t)}" x2="${X(t)}" y1="${T - 6}" y2="${T + m.waves.length * rowH}"/>`;
  s += `<text x="${L}" y="${H - 8}" data-style="font-size:10.5px">Lanes per wave: 1 readiness · 2 supply chain · 3 install → acceptance → customer → hypercare · 4 cabling → NVIDIA PS. Dashed line = end of selected week.</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.innerHTML = s;
  const seen = new Set();
  $('#ganttLegend').innerHTML =
    legendHTML(
      STAGES.filter((st) => {
        const k = st.own + st.lbl;
        return !seen.has(k) && seen.add(k);
      }).map((st) => ({ c: OWNER_COLOR[st.own], name: `${OWNER_LABEL[st.own]} · ${st.lbl}` })),
    ) + (SC.whatIf !== 'none' ? '<span>◇ planned customer acceptance</span>' : '');
}
const BURN = [
  { i: 2, name: 'Delivered (received)', c: 'var(--pm2)' },
  { i: 3, name: 'Installed & powered on', c: 'var(--pm3)' },
  { i: 4, name: 'Cabled & links tested', c: 'var(--pm4)' },
  { i: 5, name: 'Handed to NVIDIA PS', c: 'var(--pm5)' },
  { i: 7, name: 'Customer-accepted', c: 'var(--pgm)' },
];
function renderBurn() {
  const mw = maxWeek(),
    xs = [];
  for (let w = -3; w <= mw; w += 0.25) xs.push(w);
  const series = BURN.map((b) => ({
    name: b.name,
    c: b.c,
    w: 2.2,
    pts: xs.map((w) => [w, agg(MODEL, w + 1).tot[b.i]]),
  }));
  if (SC.whatIf !== 'none')
    series.push({
      name: 'Customer-accepted (plan)',
      c: 'var(--pgm)',
      w: 1.5,
      dash: '5 4',
      op: 0.7,
      pts: xs.map((w) => [w, agg(BASE, w + 1).tot[7]]),
    });
  lineChart($('#burnup'), {
    series,
    x: [-3, mw],
    yMax: niceMax(S.total),
    xTicks: xs.filter((v) => Number.isInteger(v) && v % 2 === 0),
    xFmt: (v, full) => (full ? `As of week ${+v.toFixed(2)}` : 'W' + v),
    yFmt: (v) => fmt(v),
    now: WEEK,
    nowLbl: 'W' + WEEK,
    h: 300,
    yLabel: 'racks (cumulative)',
    xLabel: 'week',
  });
  $('#burnLegend').innerHTML = legendHTML(
    series.map((s) => ({ c: s.c, name: s.name, ln: true, dash: !!s.dash })),
  );
}

/* =====================================================================
   SECTION 8 – Dashboards
   ===================================================================== */
let dashTab = 'dExec';
function renderDash() {
  renderExec();
  renderWork();
  renderFin();
}
function fcModel(t) {
  return known(t) ? MODEL : BASE;
}
function milestoneList() {
  const full = (m) => m.waves.filter((w) => !w.pilot);
  const L = [];
  L.push({ n: 'Joint acceptance criteria signed (all parties)', p: -2, f: () => -2 });
  if (SC.pilot)
    L.push({
      n: 'Pilot SU customer-accepted',
      p: BASE.waves[0].win.cust[1],
      f: (m) => m.waves[0].win.cust[1],
    });
  L.push({
    n: 'Wave 1 installed & powered on',
    p: full(BASE)[0].win.install[1],
    f: (m) => full(m)[0].win.install[1],
  });
  L.push({
    n: '50% of racks handed to NVIDIA PS',
    p: firstTime(BASE, 5, 0.5),
    f: (m) => firstTime(m, 5, 0.5),
  });
  L.push({ n: '100% of racks installed', p: BASE.tInst, f: (m) => m.tInst });
  L.push({ n: '100% handed to NVIDIA PS (Handover 1)', p: BASE.tHO1, f: (m) => m.tHO1 });
  L.push({ n: '100% customer-accepted (Handover 2)', p: BASE.tAcc, f: (m) => m.tAcc });
  L.push({ n: 'Hypercare exit / program close', p: BASE.tEnd, f: (m) => m.tEnd });
  return L;
}
function renderExec() {
  const t = WEEK + 1,
    a = agg(MODEL, t),
    b = agg(BASE, t),
    fm = fcModel(t);
  const slip = fm.tAcc - BASE.tAcc;
  const vr = (x) => (b.tot[x] > 0 ? (b.tot[x] - a.tot[x]) / b.tot[x] : 0);
  const v = Math.max(vr(5), vr(7));
  const gx = fm.waves.filter((w) => w.buffer < 1.95).length;
  const rag = slip > 1.5 || v > 0.15 ? 'R' : slip > 0.25 || v > 0.05 || gx > 0 ? 'A' : 'G';
  const ragWhy =
    rag === 'G'
      ? 'on plan'
      : rag === 'A'
        ? slip > 0.25
          ? `forecast +${fmt(slip, 1)} wk`
          : gx
            ? 'readiness gate exceptions'
            : 'behind plan this week'
        : `forecast +${fmt(slip, 1)} wk`;
  const kp = (lbl, i) => {
    const d = a.tot[i] - b.tot[i];
    return statTile(
      fmt(a.tot[i]),
      lbl,
      `${fmt(a.tot[i] * 72)} GPUs · plan ${fmt(b.tot[i])} <b class="${d < -0.5 ? 'kpi-alert' : 'kpi-ok'}">${d < -0.5 ? '▼ ' + fmt(-d) : '▲ on plan'}</b>`,
    );
  };
  const risks = getRisks()
    .sort((x, y) => y.score - x.score)
    .slice(0, 5);
  const dec = [
    SC.pilot
      ? 'Confirm pilot-SU results and approve ramp to full rate'
      : 'Decide whether to run a first-of-a-kind pilot SU before full rate',
    'Approve on-site spares depot sizing (per wave)',
    'Confirm joint acceptance criteria for Handover 1 and 2',
  ];
  if (known(t)) {
    if (SC.whatIf === 'cooling')
      dec.unshift(
        SC.reseq === 'yes'
          ? 'Endorse resequencing of Wave 3 rows; accept ~1-week readiness buffer on pulled-forward rows'
          : 'Decide: resequence later rows into the gap, or hold the slot and accept the slip',
      );
    if (SC.whatIf === 'optics') dec.unshift('Approve optics expedite / alternate approved part and its cost');
    if (SC.whatIf === 'nvps')
      dec.unshift('Escalate to NVIDIA PS leadership: add a validation team or re-prioritize SUs');
  }
  const mw = maxWeek(),
    xs = [];
  for (let w = -2; w <= mw; w += 0.5) xs.push(w);
  const cut = xs.filter((w) => w <= WEEK),
    fut = xs.filter((w) => w >= WEEK);
  const ser = [
    {
      name: 'Handed to NVIDIA PS – plan',
      c: 'var(--pm5)',
      dash: '5 4',
      w: 1.5,
      pts: xs.map((w) => [w, agg(BASE, w + 1).tot[5]]),
    },
    {
      name: 'Handed to NVIDIA PS – actual',
      c: 'var(--pm5)',
      w: 3,
      pts: cut.map((w) => [w, agg(MODEL, w + 1).tot[5]]),
    },
    {
      name: 'Handed to NVIDIA PS – forecast',
      c: 'var(--pm5)',
      w: 1.5,
      op: 0.5,
      pts: fut.map((w) => [w, agg(fm, w + 1).tot[5]]),
    },
    {
      name: 'Customer-accepted – plan',
      c: 'var(--pgm)',
      dash: '5 4',
      w: 1.5,
      pts: xs.map((w) => [w, agg(BASE, w + 1).tot[7]]),
    },
    {
      name: 'Customer-accepted – actual',
      c: 'var(--pgm)',
      w: 3,
      pts: cut.map((w) => [w, agg(MODEL, w + 1).tot[7]]),
    },
    {
      name: 'Customer-accepted – forecast',
      c: 'var(--pgm)',
      w: 1.5,
      op: 0.5,
      pts: fut.map((w) => [w, agg(fm, w + 1).tot[7]]),
    },
  ];
  const ms = milestoneList()
    .map((x) => {
      const f = x.f(fm),
        p = x.p,
        sl = f - p;
      let st;
      if (f <= t + 1e-6)
        st =
          sl > 0.25
            ? `<span class="kpi-alert">✓ Done (+${fmt(sl, 1)} wk)</span>`
            : '<span class="kpi-ok">✓ Done</span>';
      else
        st =
          sl <= 0.25
            ? '<span class="kpi-ok">● On track</span>'
            : sl <= 1.5
              ? '<span data-style="color:var(--warn-ink);font-weight:700">▲ At risk</span>'
              : '<span class="kpi-alert">■ Late</span>';
      return `<tr><td>${x.n}</td><td class="num">W${wkOf(p)}</td><td class="num">W${wkOf(f)}</td><td class="num">${endOfWeekDate(wkOf(f))}</td><td>${st}</td></tr>`;
    })
    .join('');
  $('#dExec').innerHTML =
    `<div class="row" data-style="justify-content:space-between;margin-bottom:10px"><h3 data-style="margin:0">Executive SteerCo view</h3><span class="simwatermark">simulated data – illustrative</span></div>
  <div class="grid g4">
    <div class="stat"><div class="l">Overall status</div><div data-style="margin:6px 0">${ragHTML(rag, ragWhy)}</div><div class="d">Rule: Red if forecast slip &gt;1.5 wk or &gt;15% behind; Amber if slip &gt;0.25 wk, &gt;5% behind or gate exceptions.</div></div>
    ${statTile('W' + wkOf(fm.tAcc), 'forecast completion (customer acceptance)', `${endOfWeekDate(wkOf(fm.tAcc))} · ${slip > 0.05 ? `<b class="kpi-alert">+${fmt(slip, 1)} wk vs baseline</b>` : 'on baseline'}`)}
    ${statTile(`<span class="${a.buffer < bufTarget(a) - 0.05 ? 'kpi-alert' : ''}">${fmt(Math.max(0, a.buffer), 1)} wk</span>`, 'site-readiness buffer (weeks ahead)', `target ≥ ${fmt(bufTarget(a), 1)} wk of certified rows (2, or what's left)`)}
    ${statTile(a.inflight, 'waves in flight', `${fmt((a.tot[3] / S.total) * 100)}% installed · ${fmt((a.tot[7] / S.total) * 100)}% accepted`)}
  </div>
  <div class="grid g4" data-style="margin-top:12px">${kp('racks delivered', 2)}${kp('racks installed', 3)}${kp('handed to NVIDIA PS', 5)}${kp('customer-accepted', 7)}</div>
  <div class="split" data-style="margin-top:12px">
    <div class="card"><h4>Cumulative S-curve – plan vs actual vs forecast</h4><div class="legend">${legendHTML(
      [
        { c: 'var(--pm5)', name: 'Handed to NVIDIA PS', ln: true },
        { c: 'var(--pgm)', name: 'Customer-accepted', ln: true },
        { c: 'var(--text-2)', name: 'plan (dashed)', dash: true },
        { c: 'var(--text-3)', name: 'thin = forecast', ln: true },
      ],
    )}</div><svg id="execCurve" class="chart" role="img" aria-label="S-curve"></svg>
      ${dataTable(
        ['Week', 'HO1 plan', 'HO1 actual/fcst', 'Accepted plan', 'Accepted actual/fcst'],
        xs.filter(Number.isInteger).map((w) => {
          const p = agg(BASE, w + 1),
            q = agg(w <= WEEK ? MODEL : fm, w + 1);
          return ['W' + w, fmt(p.tot[5]), fmt(q.tot[5]), fmt(p.tot[7]), fmt(q.tot[7])];
        }),
      )}</div>
    <div class="stack"><div class="card"><h4>Top 5 risks</h4><table class="tbl"><tbody>${risks.map((r) => `<tr><td><b>${r.id}</b></td><td>${r.title}</td><td>${chip(r.owner)}</td><td class="num"><span class="sw" data-style="--c:${sevColor(r.score)}"></span>${r.score}</td><td><span class="st ${r.status}">${r.status}</span></td></tr>`).join('')}</tbody></table></div>
      <div class="card"><h4>Decisions needed from SteerCo</h4><ol class="dec-list">${dec
        .slice(0, 4)
        .map((d) => `<li>${d}</li>`)
        .join('')}</ol></div></div>
  </div>
  <div class="card" data-style="margin-top:12px"><h4>Milestone tracker</h4><div class="tblwrap"><table class="tbl"><thead><tr><th>Milestone</th><th>Baseline</th><th>Forecast</th><th>Forecast date</th><th>Status</th></tr></thead><tbody>${ms}</tbody></table></div>
  <p class="footnote">Forecasts change only once an issue is "known" (its early-warning signal appears) – a dashboard can only report what the team has surfaced.</p></div>`;
  lineChart($('#execCurve'), {
    series: ser,
    x: [-2, mw],
    yMax: niceMax(S.total),
    xTicks: xs.filter((v) => Number.isInteger(v) && v % 2 === 0),
    xFmt: (v, f) => (f ? 'End of week ' + v : 'W' + v),
    now: WEEK,
    nowLbl: 'W' + WEEK,
    h: 270,
    yLabel: 'racks',
  });
}
function rackStates(w, t) {
  const f = waveMs(w, t).map((v) => Math.round(v * w.racks));
  return Array.from({ length: w.racks }, (_, i) => f.filter((c) => i < c).length);
}
function renderWork() {
  const t = WEEK + 1,
    a = agg(MODEL, t),
    b = agg(BASE, t),
    days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].slice(0, S.days);
  // daily install rate
  const daily = days.map((d, j) => {
    const a0 = WEEK + j / S.days,
      a1 = WEEK + (j + 1) / S.days;
    const v = installsBetween(MODEL, a0, a1);
    const noise = v > 0 ? 0.93 + 0.1 * seeded(WEEK * 10 + j) : 1;
    return { label: d, value: Math.round(v * noise), c: 'var(--pm3)' };
  });
  // FPY per wave
  const fpyW = MODEL.waves
    .filter((w) => t > w.win.cable[0])
    .map((w, i) => {
      let f = 0.955 + 0.03 * (1 - Math.exp(-(i + 1) / 3));
      if (SC.pilot) f += w.pilot ? -0.01 : 0.012;
      if (w.flags.includes('optics')) f -= 0.012;
      return { label: w.pilot ? 'P' : String(w.id), value: Math.min(0.995, f) * 100, c: 'var(--pm4)' };
    })
    .slice(-10);
  // punch aging
  const bk = [0, 0, 0, 0];
  MODEL.waves.forEach((w) => {
    if (t < w.win.install[0]) return;
    const created = w.racks * 0.6 * ramp(t, ...w.win.install);
    const closed = ramp(t, w.win.install[0] + 0.3, w.win.accept[1] + 0.4);
    const open = created * (1 - closed);
    const age = (t - w.win.install[0]) * 7;
    const idx = age <= 3 ? 0 : age <= 7 ? 1 : age <= 14 ? 2 : 3;
    bk[idx] += open;
  });
  const rmaOpen = Math.round(
    0.25 * (a.tot[3] - agg(MODEL, t - 1.5).tot[3]) + (SC.whatIf === 'optics' && known(t) && t < 8 ? 6 : 0),
  );
  // blockers
  const bl = { pm1: 1, pm2: 1, pm3: 1, pm4: 2, pm5: 1, pgm: 0, nvps: 0, cust: 1 };
  if (t < -1 || t > MODEL.tEnd) Object.keys(bl).forEach((k) => (bl[k] = 0));
  if (known(t)) {
    if (SC.whatIf === 'cooling' && t < MODEL.waves.filter((w) => !w.pilot)[2].win.ready[1] + 0.5) {
      bl.pm1 += 3;
      bl.pm2 += SC.ship === 'plan' ? 2 : 1;
    }
    if (SC.whatIf === 'optics' && t < 4 + +SC.delay + 0.5) {
      bl.pm4 += 4;
      bl.pm5 += 1;
    }
    if (SC.whatIf === 'nvps' && t < MODEL.tAcc) {
      bl.nvps += 3;
      bl.pgm += 1;
    }
  }
  const cabl = sum(MODEL.waves.map((w) => w.racks * (ramp(t, ...w.win.cable) - ramp(t - 1, ...w.win.cable))));
  // look-ahead
  const la = [];
  for (let k = WEEK + 1; k <= WEEK + 3; k++) {
    MODEL.waves.forEach((w) => {
      const ev = [
        ['ready', 1, 'Site-Ready Certificate due', 'pm1'],
        ['ship', 0, 'Ships from factory', 'pm2'],
        ['install', 0, 'Install & power-on starts', 'pm3'],
        ['cable', 1, 'Cabling & link tests complete', 'pm4'],
        ['accept', 1, 'Handover 1 to NVIDIA PS', 'pm5'],
        ['cust', 1, 'Customer acceptance (HO2)', 'pgm'],
      ];
      ev.forEach(([sk, ix, lbl, own]) => {
        const tt = w.win[sk][ix];
        if (tt >= k && tt < k + 1)
          la.push(
            `<tr><td>W${k}</td><td>${lbl}</td><td data-style="white-space:nowrap">${w.label}</td><td class="num">${w.racks}</td><td>${chip(own)}</td></tr>`,
          );
      });
    });
  }
  $('#dWork').innerHTML =
    `<div class="row" data-style="justify-content:space-between;margin-bottom:10px"><h3 data-style="margin:0">Working-level view (daily / weekly)</h3><span class="simwatermark">simulated data – illustrative</span></div>
  <div class="split"><div class="card"><h4>Rack funnel by state</h4><svg id="wFunnel" class="chart" role="img" aria-label="Rack funnel"></svg></div>
   <div class="card"><h4>Data hall heat map – status per rack <small class="muted">(illustrative layout: 1 block = 1 wave, rows of 10)</small></h4><div class="legend">${legendHTML(STATES.map((s, i) => ({ c: STATE_C[i], name: s })))}</div><svg id="wHall" class="chart" role="img" aria-label="Data hall heat map"></svg></div></div>
  <div class="grid g3" data-style="margin-top:12px">
   <div class="card"><h4>Daily install rate – Week ${WEEK} <small class="muted">(dashed = target ${fmt(S.rate / S.days, 1)}/day)</small></h4><svg id="wDaily" class="chart" role="img" aria-label="Daily install rate"></svg></div>
   <div class="card"><h4>Links tested &amp; first-pass yield</h4><div class="row" data-style="gap:18px"><div><div class="v" data-style="font-size:1.4rem;font-weight:700">${fmt(a.tot[4] * S.links)}</div><div class="muted" data-style="font-size:.8rem">links tested · plan ${fmt(b.tot[4] * S.links)}</div></div><div><div class="v" data-style="font-size:1.4rem;font-weight:700">${fpyW.length ? fmt(fpyW[fpyW.length - 1].value, 1) + '%' : '–'}</div><div class="muted" data-style="font-size:.8rem">FPY latest wave · target 97%</div></div></div><div class="muted" data-style="font-size:.78rem;margin-top:4px">Link first-pass yield by wave (⚠ = below 97% target)</div><svg id="wFpy" class="chart" role="img" aria-label="First-pass yield by wave"></svg></div>
   <div class="card"><h4>Punch-list aging (open items)</h4><svg id="wPunch" class="chart" role="img" aria-label="Punch list aging"></svg></div>
  </div>
  <div class="grid g3" data-style="margin-top:12px">
   <div class="card"><h4>Blockers by owner</h4><svg id="wBlock" class="chart" role="img" aria-label="Blockers by owner"></svg></div>
   <div class="card"><h4>Crew utilization &amp; RMAs</h4><div class="grid g2">${statTile(fmt((installsBetween(MODEL, WEEK, WEEK + 1) / S.rate) * 100) + '%', 'install crew load (PM-3)', 'racks installed ÷ weekly capacity', 'sm')}${statTile(`<span class="${cabl / S.rate > 1.1 ? 'kpi-alert' : ''}">${fmt((cabl / S.rate) * 100)}%</span>`, 'cabling crew load (PM-4)', cabl / S.rate > 1.1 ? 'catch-up surge – overtime or extra crew' : 'racks cabled this week ÷ capacity', 'sm')}${statTile(fmt(rmaOpen), 'open RMAs (PM-5)', '≈0.25 per rack installed; ~1.5 wk to close', 'sm')}${statTile(fmt(a.staging), 'racks in staging (PM-2)', 'target ≤ 1 day of deliveries', 'sm')}</div></div>
   <div class="card"><h4>3-week look-ahead</h4><div class="tblwrap" data-style="max-height:250px"><table class="tbl"><thead><tr><th>Week</th><th>Milestone</th><th>Wave</th><th>Racks</th><th>Owner</th></tr></thead><tbody>${la.join('') || '<tr><td colspan="5" class="muted">Nothing due in the next 3 weeks.</td></tr>'}</tbody></table></div></div>
  </div>`;
  hbar($('#wFunnel'), {
    items: STATES.map((s, i) => ({
      label: s,
      value: Math.round(a.states[i]),
      c: STATE_C[i],
      stroke: i === 0,
    })),
    labelW: 190,
    max: S.total,
  });
  vbar($('#wDaily'), {
    items: daily,
    target: S.rate / S.days,
    targetLbl: `target ${fmt(S.rate / S.days, 1)}/day`,
    h: 200,
  });
  hbar($('#wFpy'), {
    items: fpyW.length
      ? fpyW.map((x) => ({
          ...x,
          label: (x.value < 97 ? '⚠ ' : '') + (x.label === 'P' ? 'Pilot' : 'Wave ' + x.label),
        }))
      : [{ label: 'no links tested yet', value: 0, c: 'var(--pm4)' }],
    max: 100,
    fmt: (v) => fmt(v, 1) + '%',
    labelW: 90,
    rowH: 20,
  });
  vbar($('#wPunch'), {
    items: ['0–3 d', '4–7 d', '8–14 d', '15+ d'].map((l, i) => ({
      label: l,
      value: Math.round(bk[i]),
      c: 'var(--pm5)',
    })),
    h: 200,
    xLabel: 'age of open punch items',
  });
  hbar($('#wBlock'), {
    items: ['pm1', 'pm2', 'pm3', 'pm4', 'pm5', 'pgm', 'nvps', 'cust'].map((k) => ({
      label: OWNER_LABEL[k],
      value: bl[k],
      c: OWNER_COLOR[k],
    })),
    labelW: 90,
    rowH: 22,
  });
  // hall map
  const svg = $('#wHall'),
    Wd = cw(svg),
    sq = 10,
    g = 2,
    bwid = 10 * (sq + g) + 16,
    perRow = Math.max(1, Math.floor((Wd - 4) / bwid));
  let s = '',
    maxY = 0;
  MODEL.waves.forEach((w, i) => {
    const bx = (i % perRow) * bwid,
      by = Math.floor(i / perRow) * (Math.ceil(S.rate / 10) * (sq + g) + 26);
    const st = rackStates(w, t);
    s += `<text x="${bx}" y="${by + 10}" data-style="font-size:10px;fill:var(--text);font-weight:600">${w.label}</text>`;
    st.forEach((v, j) => {
      const x = bx + (j % 10) * (sq + g),
        y = by + 16 + Math.floor(j / 10) * (sq + g);
      maxY = Math.max(maxY, y + sq);
      s += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" data-style="fill:${STATE_C[v]};stroke:var(--border)" stroke-width="${v === 0 ? 1 : 0}" data-tip="${esc(`<b>${w.label} · Row ${w.id}-${Math.floor(j / 10) + 1} · Rack ${j + 1}</b>SU ${Math.floor(j / S.su) + 1} of the wave<br>${STATES[v]}`)}"/>`;
    });
  });
  const Hh = maxY + 6;
  svg.setAttribute('viewBox', `0 0 ${Wd} ${Hh}`);
  svg.setAttribute('width', Wd);
  svg.setAttribute('height', Hh);
  svg.innerHTML = s;
}
/* ---------- Finance (illustrative) ---------- */
function finEvents(m) {
  const B = S.bac,
    d = +SC.delay,
    ev = [{ t: 2, c: 0.0015 * B, k: 'freight', n: 'Expedited spares (baseline)' }];
  const full = m.waves.filter((w) => !w.pilot);
  if (SC.whatIf === 'cooling' && full[2]) {
    const N = full[2].N0;
    if (SC.reseq === 'yes') ev.push({ t: N, c: 0.002 * B, k: 'ot', n: 'Overtime / pull-in coordination' });
    else ev.push({ t: N + 1, c: 0.0025 * B * d, k: 'standby', n: 'Crew standby (idle week)' });
    if (SC.ship === 'plan')
      ev.push({ t: N + 0.5, c: 0.0015 * B * d, k: 'staging', n: 'Staging, handling & insurance' });
  }
  if (SC.whatIf === 'optics') {
    ev.push({ t: 4.5, c: (0.006 * B * d) / 2 + 0.004 * B, k: 'freight', n: 'Expedited optics freight' });
    ev.push({ t: 4 + d, c: 0.003 * B, k: 'remob', n: 'Cabling crew re-mobilization' });
  }
  if (SC.whatIf === 'nvps')
    ev.push({ t: 5, c: 0.002 * B, k: 'standby', n: 'Extended HW Vendor site presence' });
  return ev;
}
function fin(m, t) {
  const B = S.bac,
    CV = B / (1 - S.margin / 100),
    pr = (B * 0.8) / S.total,
    fixB = B * 0.2,
    span = BASE.tEnd + 4,
    fixRate = fixB / span;
  const w = [0.2, 0.35, 0.3, 0.15];
  const pe = (mm, tt) => {
    const x = agg(mm, tt).tot;
    return w[0] * x[2] + w[1] * x[3] + w[2] * x[4] + w[3] * x[5];
  };
  const kn = known(t);
  const mm = kn ? m : BASE;
  const eff = 1.0 + (SC.whatIf === 'optics' && kn ? 0.02 : 0);
  const pv = pr * pe(BASE, t) + fixB * clamp((t + 4) / span, 0, 1);
  const evVar = pr * pe(m, t),
    evFix = fixB * clamp((t + 4) / span, 0, 1),
    ev = evVar + evFix;
  const evs = finEvents(m);
  const past = sum(evs.filter((e) => e.t <= t).map((e) => e.c)),
    future = kn ? sum(evs.filter((e) => e.t > t).map((e) => e.c)) : 0;
  const ac = evVar * eff + fixRate * clamp(t + 4, 0, m.tEnd + 4) + past;
  const extraFix = fixRate * Math.max(0, mm.tEnd + 4 - Math.max(span, t + 4));
  const eac = ac + (B * 0.8 - evVar) * eff + (fixB - evFix) + extraFix + future;
  const x = agg(m, t).tot,
    xb = agg(BASE, t).tot,
    R = S.total;
  const inv = (q) => (CV * (0.3 * q[2] + 0.4 * q[5] + 0.3 * q[7])) / R;
  const xc = agg(m, t - 45 / 7).tot;
  return {
    B,
    CV,
    pv,
    ev,
    ac,
    eac,
    cpi: ac > 0 ? ev / ac : 1,
    inv: inv(x),
    invPlan: inv(xb),
    m1: (CV * 0.3 * x[2]) / R,
    m2: (CV * 0.4 * x[5]) / R,
    m3: (CV * 0.3 * x[7]) / R,
    m1p: (CV * 0.3 * xb[2]) / R,
    m2p: (CV * 0.4 * xb[5]) / R,
    m3p: (CV * 0.3 * xb[7]) / R,
    cash: inv(xc),
    rev: (CV * x[7]) / R,
    reserve: 0.08 * B,
    resLeft: Math.max(0, 0.08 * B - Math.max(0, eac - B)),
    margin: (CV - eac) / CV,
    hrsPlan: 14 * xb[3] + 26 * xb[4] + 8 * xb[5],
    hrsAct:
      (14 * x[3] + 26 * x[4] + 8 * x[5]) *
      (1.04 +
        (SC.whatIf === 'optics' && kn ? 0.05 : 0) +
        (SC.whatIf === 'cooling' && SC.reseq === 'no' && kn ? 0.03 : 0)),
    sub: 0.35 * pr * (0.35 * x[3] + 0.3 * x[4]) * eff,
    freight: sum(evs.filter((e) => e.t <= t && e.k === 'freight').map((e) => e.c)),
    installed: x[3],
    evs,
  };
}
function renderFin() {
  const t = WEEK + 1,
    F = fin(MODEL, t),
    mw = maxWeek(),
    B = S.bac;
  const xs = [];
  for (let w = -4; w <= mw; w++) xs.push(w);
  const past = xs.filter((w) => w <= WEEK);
  const series = xs.map((w) => [w, fin(MODEL, w + 1)]);
  const ot =
    5 +
    (SC.whatIf === 'optics' && known(t) ? 4 : 0) +
    (SC.whatIf === 'cooling' && known(t) ? (SC.reseq === 'yes' ? 5 : 2) : 0);
  const contractT = BASE.tAcc + 2,
    lateWk = known(t) ? Math.max(0, MODEL.tAcc - contractT) : 0,
    ld = F.CV * Math.min(0.05, 0.005 * lateWk);
  const co = [
    ['CO-01', 'Additional floor protection & ramp plates', 'Approved', 0.004 * B],
    ['CO-02', 'Extra spares-depot racking', 'Approved', 0.002 * B],
  ];
  if (known(t)) {
    if (SC.whatIf === 'cooling')
      co.push([
        'CO-03',
        'Standby / resequencing costs – facility delay (recoverable?)',
        'Pending',
        sum(F.evs.filter((e) => e.k !== 'freight').map((e) => e.c)),
      ]);
    if (SC.whatIf === 'optics')
      co.push([
        'CO-03',
        'Expedited optics freight & crew re-mobilization',
        'Pending',
        sum(F.evs.filter((e) => e.t > 3).map((e) => e.c)),
      ]);
    if (SC.whatIf === 'nvps')
      co.push([
        'CO-03',
        'Extended HW Vendor site presence during validation queue',
        'Pending',
        0.002 * B + ((MODEL.tEnd - BASE.tEnd) * B * 0.2) / (BASE.tEnd + 4),
      ]);
  }
  const cpr = F.installed >= Math.min(S.rate, S.total) * 0.9 ? money(F.ac / F.installed) : '–';
  const tile = (v, l, d) => statTile(v, l, d, 'sm');
  $('#dFin').innerHTML =
    `<div class="row" data-style="justify-content:space-between;margin-bottom:10px"><h3 data-style="margin:0">HW Vendor Internal – Finance &amp; Cost <span class="badge conf">HW Vendor Internal – Confidential</span></h3><span class="simwatermark">simulated data · illustrative milestone structure · not HW Vendor pricing</span></div>
  <div class="grid g6">
   ${tile(money(F.ac), 'actual cost to date (AC)', `plan (PV) ${money(F.pv)} · earned (EV) ${money(F.ev)}`)}
   ${tile(`<span class="${F.eac > B * 1.03 ? 'kpi-alert' : ''}">${money(F.eac)}</span>`, 'estimate at completion (EAC)', `BAC ${money(B)} · ${F.eac > B ? '+' : ''}${fmt((F.eac / B - 1) * 100, 1)}%`)}
   ${tile(cpr, 'cost per rack installed', `budget ≈ ${money(B / S.total)} per rack`)}
   ${tile(fmt(F.hrsAct) + ' h', 'labor hours to date', `plan ${fmt(F.hrsPlan)} h · overtime ${ot}%`)}
   ${tile(money(F.freight), 'expedite freight', `subcontractors ${money(F.sub)}`)}
   ${tile(`<span class="${ld > 0 ? 'kpi-alert' : ''}">${money(ld)}</span>`, 'LD / penalty exposure', lateWk > 0 ? `${fmt(lateWk, 1)} wk past contract date (illustrative)` : 'within contract date + float (illustrative)')}
  </div>
  <div class="grid g3" data-style="margin-top:12px">
   <div class="card"><h4>Budget vs actual vs EAC</h4><div class="legend">${legendHTML([
     { c: 'var(--nvps)', name: 'Planned value (PV)', dash: true },
     { c: 'var(--accent)', name: 'Actual cost (AC)', ln: true },
     { c: 'var(--pgm)', name: 'EAC trend', ln: true },
   ])}</div><svg id="fEv" class="chart" role="img" aria-label="Budget vs actual"></svg></div>
   <div class="card"><h4>Contingency / management reserve burn-down</h4><div class="legend">${legendHTML([{ c: 'var(--accent)', name: 'Reserve remaining', ln: true }])}</div><svg id="fRes" class="chart" role="img" aria-label="Reserve burn-down"></svg></div>
   <div class="card"><h4>Margin trend (forecast at completion)</h4><div class="legend">${legendHTML([
     { c: 'var(--pgm)', name: 'Forecast margin', ln: true },
     { c: 'var(--text-3)', name: 'target', dash: true },
   ])}</div><svg id="fMar" class="chart" role="img" aria-label="Margin trend"></svg></div>
  </div>
  <div class="grid g2" data-style="margin-top:12px">
   <div class="card"><h4>Billing milestones, invoicing &amp; cash <span class="badge illus">illustrative structure</span></h4><table class="tbl"><thead><tr><th>Milestone (per SU/wave)</th><th>Share</th><th>Plan to date</th><th>Invoiced</th><th>Status</th></tr></thead><tbody>
    ${[
      ['M1 · Delivery to site', 30, F.m1p, F.m1],
      ['M2 · Handover 1 to NVIDIA PS', 40, F.m2p, F.m2],
      ['M3 · Customer acceptance', 30, F.m3p, F.m3],
    ]
      .map(
        (r) =>
          `<tr><td>${r[0]}</td><td class="num">${r[1]}%</td><td class="num">${money(r[2])}</td><td class="num">${money(r[3])}</td><td>${r[3] < r[2] * 0.95 ? '<span data-style="color:var(--warn-ink);font-weight:700">▲ behind</span>' : '<span class="kpi-ok">● on plan</span>'}</td></tr>`,
      )
      .join('')}
    <tr><td><b>Total invoiced</b></td><td></td><td class="num"><b>${money(F.invPlan)}</b></td><td class="num"><b>${money(F.inv)}</b></td><td></td></tr></tbody></table>
    <div class="grid g3" data-style="margin-top:10px">${tile(money(F.rev), 'revenue recognized', 'illustrative: at customer acceptance')}${tile(money(F.cash), 'cash collected', 'illustrative net-45 terms')}${tile(money(F.CV), 'contract value', 'illustrative: BAC ÷ (1 − target margin)')}</div></div>
   <div class="card"><h4>Change orders</h4><table class="tbl"><thead><tr><th>ID</th><th>Description</th><th>Status</th><th>Value</th></tr></thead><tbody>${co.map((c) => `<tr><td>${c[0]}</td><td>${c[1]}</td><td><span class="st ${c[2] === 'Approved' ? 'Closed' : 'Open'}">${c[2]}</span></td><td class="num">${money(c[3])}</td></tr>`).join('')}</tbody></table>
    <p class="footnote">Revenue-recognition and billing rules are set by HW Vendor Finance and the contract; the structure here is a teaching placeholder. Budget input: ⚙ Inputs.</p></div>
  </div>`;
  const mf = (v) => '$' + fmt(v, 1) + 'M';
  lineChart($('#fEv'), {
    series: [
      { name: 'PV', c: 'var(--nvps)', dash: '5 4', w: 1.8, pts: series.map(([w, f]) => [w, f.pv]) },
      {
        name: 'AC',
        c: 'var(--accent)',
        w: 2.5,
        pts: series.filter(([w]) => w <= WEEK).map(([w, f]) => [w, f.ac]),
      },
      {
        name: 'EAC',
        c: 'var(--pgm)',
        w: 2,
        pts: series.filter(([w]) => w <= WEEK).map(([w, f]) => [w, f.eac]),
      },
    ],
    x: [-4, mw],
    yMax: niceMax(B * 1.1),
    xTicks: xs.filter((v) => v % 4 === 0),
    xFmt: (v, f) => (f ? 'End of week ' + v : 'W' + v),
    yFmt: mf,
    now: WEEK,
    nowLbl: 'W' + WEEK,
    h: 220,
    l: 52,
    refs: [{ v: B, lbl: 'BAC' }],
  });
  lineChart($('#fRes'), {
    series: [
      {
        name: 'Reserve remaining',
        c: 'var(--accent)',
        w: 2.5,
        pts: series.filter(([w]) => w <= WEEK).map(([w, f]) => [w, f.resLeft]),
      },
    ],
    x: [-4, mw],
    yMax: niceMax(0.08 * B),
    xTicks: xs.filter((v) => v % 4 === 0),
    xFmt: (v, f) => (f ? 'End of week ' + v : 'W' + v),
    yFmt: (v) => '$' + fmt(v * 1000, 0) + 'k',
    now: WEEK,
    h: 220,
    l: 58,
  });
  lineChart($('#fMar'), {
    series: [
      {
        name: 'Forecast margin',
        c: 'var(--pgm)',
        w: 2.5,
        pts: series.filter(([w]) => w <= WEEK).map(([w, f]) => [w, f.margin * 100]),
      },
    ],
    x: [-4, mw],
    yMin: Math.max(0, S.margin - 8),
    yMax: Math.max(0, S.margin - 8) + 10,
    xTicks: xs.filter((v) => v % 4 === 0),
    xFmt: (v, f) => (f ? 'End of week ' + v : 'W' + v),
    yFmt: (v) => fmt(v, 1) + '%',
    now: WEEK,
    h: 220,
    l: 48,
    refs: [{ v: S.margin, lbl: 'target ' + S.margin + '%' }],
  });
}

/* =====================================================================
   SETTINGS, CONTROLS, INIT
   ===================================================================== */
const IN = {
  total: ['#inTotal', 8, 5000],
  rate: ['#inRate', 4, 200],
  days: ['#inDays', 4, 7],
  su: ['#inSU', 1, 32],
  kw: ['#inKW', 100, 200],
  liq: ['#inLiq', 70, 95],
  links: ['#inLinks', 18, 144],
  bac: ['#inBAC', 1, 500],
  margin: ['#inMargin', 0, 50],
};
function readInputs() {
  for (const k in IN) {
    const [id, lo, hi] = IN[k];
    const v = parseFloat($(id).value);
    if (!isNaN(v)) S[k] = clamp(k === 'bac' ? v : Math.round(v), lo, hi);
  }
  const d = $('#inStart').value;
  if (d && !isNaN(new Date(d + 'T00:00:00'))) S.start = d;
}
function writeInputs() {
  for (const k in IN) $(IN[k][0]).value = S[k];
  $('#inStart').value = S.start;
}
function openSettings() {
  $('#settings').classList.add('open');
  $('#scrim').classList.add('show');
  $('#settings').setAttribute('aria-hidden', 'false');
  $('#btnSettings').setAttribute('aria-expanded', 'true');
  setTimeout(() => $('#inTotal').focus(), 50);
}
function closeSettings() {
  if (!$('#settings').classList.contains('open')) return;
  $('#settings').classList.remove('open');
  $('#scrim').classList.remove('show');
  $('#settings').setAttribute('aria-hidden', 'true');
  $('#btnSettings').setAttribute('aria-expanded', 'false');
  $('#btnSettings').focus();
}
function renderDynamic() {
  recompute();
  renderGlance();
  renderInputs();
  renderJourney();
  renderSim();
  renderDash();
  renderRisks();
  armTerms();
}
function onWeek(w) {
  WEEK = +w;
  renderSim();
  renderDash();
}
let playT = null;
function setPlay(on) {
  const b = $('#btnPlay');
  if (on) {
    if (WEEK >= maxWeek()) WEEK = -4;
    b.textContent = '⏸ Pause';
    b.setAttribute('aria-pressed', 'true');
    playT = setInterval(() => {
      if (WEEK >= maxWeek()) {
        setPlay(false);
        return;
      }
      onWeek(WEEK + 1);
    }, 900);
  } else {
    clearInterval(playT);
    playT = null;
    b.textContent = '▶ Play';
    b.setAttribute('aria-pressed', 'false');
  }
}
function init() {
  $('#btnBeginner').onclick = () => {
    const on = !document.body.classList.contains('beginner-on');
    document.body.classList.toggle('beginner-on', on);
    $('#btnBeginner').setAttribute('aria-pressed', on);
  };
  $('#btnSettings').onclick = openSettings;
  $('#btnCloseSettings').onclick = closeSettings;
  $('#scrim').onclick = closeSettings;
  writeInputs();
  [...Object.values(IN).map((x) => x[0]), '#inStart'].forEach((id) =>
    $(id).addEventListener('input', () => {
      readInputs();
      renderDynamic();
    }),
  );
  $('#btnResetInputs').onclick = () => {
    S = { ...DEFAULTS };
    writeInputs();
    renderDynamic();
  };
  $('#weekSlider').addEventListener('input', (e) => onWeek(e.target.value));
  $('#dWeekSlider').addEventListener('input', (e) => onWeek(e.target.value));
  $('#btnPlay').onclick = () => setPlay(!playT);
  const sc = () => {
    SC.whatIf = $('#whatIf').value;
    SC.delay = +$('#delayWk').value;
    SC.ship = $('#shipPolicy').value;
    SC.reseq = $('#reseq').value;
    SC.pilot = $('#pilot').checked;
    renderDynamic();
  };
  ['#whatIf', '#delayWk', '#shipPolicy', '#reseq', '#pilot'].forEach((id) =>
    $(id).addEventListener('change', sc),
  );
  $$('.tabs button').forEach(
    (b) =>
      (b.onclick = () => {
        dashTab = b.dataset.tab;
        $$('.tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
        ['dExec', 'dWork', 'dFin'].forEach((id) => $('#' + id).classList.toggle('hidden', id !== dashTab));
        renderDash();
      }),
  );
  $$('#splitToggle button').forEach(
    (b) =>
      (b.onclick = () => {
        splitMode = b.dataset.v;
        renderSplit();
      }),
  );
  $('#glSearch').addEventListener('input', renderGlossary);
  initRiskFilters();
  recompute();
  renderRack();
  renderStake();
  renderRaci();
  renderWS();
  renderSplit();
  renderPlaybook();
  renderGlossary();
  renderDynamic();
  // header offset for sticky sim bar
  const hdr = () => {
    const h = $('header.top').offsetHeight;
    $('#simbar').style.top = h + 6 + 'px';
    document.documentElement.style.scrollPaddingTop = h + 10 + 'px';
  };
  hdr();
  let rz;
  addEventListener('resize', () => {
    hdr();
    clearTimeout(rz);
    rz = setTimeout(() => {
      renderSim();
      renderDash();
    }, 150);
  });
  // active nav
  const links = $$('nav.sections a');
  const io = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  $$('section.sec').forEach((s) => io.observe(s));
}
init();
