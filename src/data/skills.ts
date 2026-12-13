/** Skills & certifications (REQUIREMENTS §7.4). */
export const skillGroups = [
  {
    name: 'Delivery & leadership',
    items: [
      'Scaled-Agile delivery',
      'OKR planning',
      'Program governance',
      'RAID',
      'Risk & change management',
      'Budgeting & cost control',
      'P&L ownership',
      'Stakeholder management',
    ],
  },
  {
    name: 'Cloud & infrastructure',
    items: ['AWS', 'Hyperscale data center delivery', 'Enterprise architecture', 'Business continuity & DR'],
  },
  {
    name: 'Data, analytics & AI',
    items: [
      'Generative AI',
      'RPA',
      'Machine learning',
      'AI content moderation',
      'Responsible AI',
      'Amplitude',
      'Tableau',
    ],
  },
  {
    name: 'Security & compliance',
    items: ['STRIDE', 'Third-party risk assessment', 'ISO 20000', 'ITSM'],
  },
  {
    name: 'Tools',
    items: ['Jira Advanced Roadmaps', 'Confluence', 'MS Project', 'Salesforce', 'ERPNext'],
  },
  {
    name: 'Building',
    items: ['Cloudflare Workers & D1', 'React', 'three.js', 'Claude / Claude Code'],
  },
] as const;

export interface Certification {
  name: string;
  short?: string;
  /** Set to false to keep an entry ready but hidden (e.g. before passing the exam). */
  show: boolean;
}

export const certifications: Certification[] = [
  { name: 'Project Management Professional', short: 'PMP', show: true },
  { name: 'Professional Scrum Master I', short: 'PSM-I', show: true },
  { name: 'Professional Scrum Product Owner I', short: 'PSPO-I', show: true },
  { name: 'Scaled Professional Scrum', short: 'SPS', show: true },
  {
    name: 'Palo Alto Networks Certified Cybersecurity Associate',
    short: 'PCCSA',
    show: true,
  },
  { name: 'AWS Certified Solutions Architect – Associate', show: true },
  { name: 'Fortinet Network Security Expert Level 2', short: 'NSE-2', show: true },
  { name: 'Qualys Vulnerability Management Specialist', show: true },
  { name: 'CyberArk Trustee', show: true },
  // Flip to `true` after passing the exam (REQUIREMENTS §7.4).
  {
    name: 'NVIDIA-Certified Associate: AI Infrastructure and Operations',
    short: 'NCA-AIIO',
    show: false,
  },
];

export const visibleCertifications = certifications.filter((c) => c.show);
