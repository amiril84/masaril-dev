/**
 * Employers shown on the site. The current employer is deliberately not listed (privacy rule).
 * Logos: drop a file named <id>.svg / .png / .webp into src/assets/logos/companies/ and it replaces
 * the monogram automatically.
 */
export const companyIds = ['ibm', 'telkomtelstra', 'aws', 'seek', 'lki'] as const;
export type CompanyId = (typeof companyIds)[number];

export interface Company {
  id: CompanyId;
  /** Short name shown on the timeline and project groups. */
  name: string;
  /** Full name, used for alt text and tooltips. */
  fullName: string;
  monogram: string;
  /** The logo file has its own background colour and fills its tile. */
  logoFill?: boolean;
}

export const companies: Record<CompanyId, Company> = {
  ibm: { id: 'ibm', name: 'IBM', fullName: 'IBM Indonesia', monogram: 'IBM' },
  telkomtelstra: {
    id: 'telkomtelstra',
    name: 'Telkomtelstra',
    fullName: 'DigiServe / Telkomtelstra',
    monogram: 'TT',
  },
  aws: { id: 'aws', name: 'AWS', fullName: 'Amazon Web Services', monogram: 'AWS' },
  seek: { id: 'seek', name: 'SEEK', fullName: 'SEEK / JobStreet', monogram: 'SEEK', logoFill: true },
  lki: { id: 'lki', name: 'LKI', fullName: 'PT Lintas Kreasi Internusa', monogram: 'LKI' },
};
