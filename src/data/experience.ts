import type { CompanyId } from './companies';

/**
 * Experience timeline, oldest first (left to right on desktop). Roles and scopes as given by
 * Amiril. `company: null` is the current role: shown without the employer's name or logo.
 */
export interface Role {
  company: CompanyId | null;
  period: string;
  role: string;
  scope: string;
}

export const experience: Role[] = [
  {
    company: 'ibm',
    period: '2008 – 2017',
    role: 'Project Manager',
    scope: 'IT infrastructure, business continuity management (BCM) and data centers',
  },
  {
    company: 'telkomtelstra',
    period: '2017 – 2021',
    role: 'Project Manager',
    scope: 'Managed cloud services (Azure and Azure Stack)',
  },
  {
    company: 'aws',
    period: '2021 – 2022',
    role: 'Senior Technical Program Manager',
    scope: 'Data center infrastructure',
  },
  {
    company: 'seek',
    period: '2022 – 2024',
    role: 'Senior Technical Program Manager',
    scope: 'Job marketplace product development',
  },
  {
    company: 'lki',
    period: '2024 – 2026',
    role: 'Director of Services',
    scope: 'Delivery and partnerships',
  },
  {
    company: null,
    period: '2026 – Present',
    role: 'Principal Program Manager',
    scope: 'AI infrastructure',
  },
];
