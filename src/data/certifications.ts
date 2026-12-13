/**
 * Active certifications, shown as badge + name, each linking to its Credly verification page.
 * Badges: drop <id>.svg / .png / .webp into src/assets/logos/certifications/ and it replaces the
 * monogram automatically.
 */
export interface Certification {
  id: string;
  name: string;
  short: string;
  /** Text shown in the circle until a badge file is added. */
  monogram: string;
  issuer: string;
  /** Public verification page (Credly). Without it the badge is shown without a link. */
  verifyUrl?: string;
  /** Set to false to keep an entry ready but hidden (e.g. before passing the exam). */
  show: boolean;
}

export const certifications: Certification[] = [
  {
    id: 'pmp',
    name: 'Project Management Professional',
    short: 'PMP',
    monogram: 'PMP',
    issuer: 'Project Management Institute (PMI)',
    verifyUrl: 'https://www.credly.com/badges/d16dc027-38c2-430c-bfbf-56274773b041',
    show: true,
  },
  {
    id: 'psm-1',
    name: 'Professional Scrum Master I',
    short: 'PSM I',
    monogram: 'PSM',
    issuer: 'Scrum.org',
    verifyUrl: 'https://www.credly.com/badges/fdbf4ea7-3af3-45fe-a29e-de8ae8b6ceb0',
    show: true,
  },
  {
    id: 'pspo-1',
    name: 'Professional Scrum Product Owner I',
    short: 'PSPO I',
    monogram: 'PSPO',
    issuer: 'Scrum.org',
    verifyUrl: 'https://www.credly.com/badges/dfafc644-7aa2-4293-beaa-c9d0fa197ae1',
    show: true,
  },
  {
    id: 'sps',
    name: 'Scaled Professional Scrum',
    short: 'SPS',
    monogram: 'SPS',
    issuer: 'Scrum.org',
    verifyUrl: 'https://www.credly.com/badges/28ddc3ae-bd6f-4eed-ba65-6986d2b57c3b',
    show: true,
  },
  {
    id: 'nca-aiio',
    name: 'NVIDIA-Certified Associate: AI Infrastructure and Operations',
    short: 'NCA-AIIO',
    monogram: 'NCA',
    issuer: 'NVIDIA',
    show: false,
  },
];

export const visibleCertifications = certifications.filter((c) => c.show);
