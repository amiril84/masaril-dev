/**
 * Active certifications. Logos: drop <id>.svg / .png / .webp into src/assets/logos/certifications/
 * and it replaces the monogram automatically.
 */
export interface Certification {
  id: string;
  name: string;
  short: string;
  /** Text shown in the circle until a logo file is added. */
  monogram: string;
  issuer: string;
  /** What the certification covers. */
  about: string;
  /** What holding it shows. */
  proves: string;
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
    about:
      'Covers the whole project life cycle (people, process and business environment) across predictive, agile and hybrid approaches.',
    proves:
      'Shows verified experience leading projects, plus a passed exam on global project-management standards.',
    show: true,
  },
  {
    id: 'psm-1',
    name: 'Professional Scrum Master I',
    short: 'PSM I',
    monogram: 'PSM',
    issuer: 'Scrum.org',
    about: 'Covers the Scrum framework, its values and the Scrum Master accountability.',
    proves: 'Shows a tested understanding of Scrum and how to apply it with real teams.',
    show: true,
  },
  {
    id: 'pspo-1',
    name: 'Professional Scrum Product Owner I',
    short: 'PSPO I',
    monogram: 'PSPO',
    issuer: 'Scrum.org',
    about: 'Covers product value, Product Backlog management and the Product Owner accountability.',
    proves: 'Shows a tested understanding of how to maximise the value a product and its team deliver.',
    show: true,
  },
  {
    id: 'sps',
    name: 'Scaled Professional Scrum',
    short: 'SPS',
    monogram: 'SPS',
    issuer: 'Scrum.org',
    about:
      'Covers scaling Scrum with the Nexus framework: several teams building one product, with cross-team dependencies and integration.',
    proves: 'Shows a tested understanding of how to scale Scrum across multiple teams.',
    show: true,
  },
  {
    id: 'nca-aiio',
    name: 'NVIDIA-Certified Associate: AI Infrastructure and Operations',
    short: 'NCA-AIIO',
    monogram: 'NCA',
    issuer: 'NVIDIA',
    about:
      'Covers the foundations of AI infrastructure and operations: GPU compute, networking, storage and data center operations for AI.',
    proves: 'Shows foundational knowledge of how AI infrastructure is built and run.',
    show: false,
  },
];

export const visibleCertifications = certifications.filter((c) => c.show);
