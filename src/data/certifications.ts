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
  /** What the certification covers and what holding it shows (issuer's wording where given). */
  description: string;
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
    description:
      'This individual has demonstrated extensive knowledge and experience in mastery of project management concepts, tasks, and techniques that are applicable across virtually any industry and methodology.',
    show: true,
  },
  {
    id: 'psm-1',
    name: 'Professional Scrum Master I',
    short: 'PSM I',
    monogram: 'PSM',
    issuer: 'Scrum.org',
    description:
      'This individual has demonstrated a fundamental level of Scrum mastery, including the concepts of applying Scrum, and proven an understanding of Scrum as described in the Scrum Guide.',
    show: true,
  },
  {
    id: 'pspo-1',
    name: 'Professional Scrum Product Owner I',
    short: 'PSPO I',
    monogram: 'PSPO',
    issuer: 'Scrum.org',
    description:
      'This individual has demonstrated a fundamental level of Professional Scrum Product Ownership, proving an intermediate understanding of the Scrum framework and how to apply it to maximize the value delivered with a product.',
    show: true,
  },
  {
    id: 'sps',
    name: 'Scaled Professional Scrum',
    short: 'SPS',
    monogram: 'SPS',
    issuer: 'Scrum.org',
    description:
      'This individual has demonstrated an advanced level of understanding of Scaled Professional Scrum, including how to manage and participate in scaled product delivery using the Nexus framework and apply the agile practices to multiple Scrum Teams working together.',
    show: true,
  },
  {
    id: 'nca-aiio',
    name: 'NVIDIA-Certified Associate: AI Infrastructure and Operations',
    short: 'NCA-AIIO',
    monogram: 'NCA',
    issuer: 'NVIDIA',
    description:
      'Covers the foundations of AI infrastructure and operations: GPU compute, networking, storage and data center operations for AI. Shows foundational knowledge of how AI infrastructure is built and run.',
    show: false,
  },
];

export const visibleCertifications = certifications.filter((c) => c.show);
