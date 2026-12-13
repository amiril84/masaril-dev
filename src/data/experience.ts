/** Experience timeline (REQUIREMENTS §7.3). Master CV is the only source of numbers. */
export interface Role {
  period: string;
  company: string;
  title: string;
  highlights: string[];
}

export const experience: Role[] = [
  {
    period: 'Aug 2024 – Dec 2026',
    company: 'PT Lintas Kreasi Internusa',
    title: 'Director of Partnership, Solution & Delivery (Interim)',
    highlights: [
      'Grew revenue pipeline by 400%',
      'Led delivery from pre-sales (POC, SOW, pricing) to closure',
      'Delivered ERP, RPA, GenAI and computer-vision solutions',
    ],
  },
  {
    period: 'Jul 2022 – Aug 2024',
    company: 'SEEK / JobStreet',
    title: 'Technical Program Manager',
    highlights: [
      'Led 8 squads (40 people) to launch SEEKMAX in 4 countries, 1M+ MAU in Year 1',
      'Launched Salesforce core CRM, +70% productivity for 400+ field agents',
      'AI content moderation, −95% manual effort',
    ],
  },
  {
    period: 'Feb 2021 – Jul 2022',
    company: 'Amazon Web Services',
    title: 'Technical Program Manager',
    highlights: [
      'Led AWS Indonesia Region launch (3 AZs), USD 2B country P&L',
      '6 hyperscale DCs, 59 MW, 4,200 racks, 100+ team members',
      'Space optimization: +20% capacity, USD 90M avoided',
    ],
  },
  {
    period: 'May 2017 – Feb 2021',
    company: 'DigiServe / Telkomtelstra',
    title: 'Project Manager',
    highlights: [
      'Portfolio of 12 enterprise products, USD 6M annually',
      'Managed Cloud B2B offering with 5 squads (30 people)',
      'Negotiated 50% cut in Cisco maintenance cost; unbilled accounts −90%',
    ],
  },
  {
    period: 'Jul 2008 – Apr 2017',
    company: 'IBM Indonesia',
    title: 'IT Advisory Specialist, Global Technology Services',
    highlights: [
      'Multi-year IT transformation at Indosat Ooredoo, 120+ systems, +300% IT utilization',
      'DC consolidation at Bank Mandiri Group: 7 DR centers, RTO 12h → 1h',
      'Business continuity management systems for banks, telcos, mining & manufacturing',
    ],
  },
];
