import type { Page } from '@playwright/test';

export const PRIVATE_HOSTS = ['english.masaril.dev', 'spellingbee.masaril.dev', 'hafalanku.masaril.dev'];
export const CASE_STUDIES = [
  'gb300-nvl72-learning-series',
  'ai-data-center-in-3d',
  'nca-aiio-study-site',
  'nca-aiio-quiz',
  'english-olympiad-practice',
  'spelling-bee-coach',
  'hafalanku',
];
export const PAGES = ['/', '/portfolio/', ...CASE_STUDIES.map((s) => `/portfolio/${s}/`)];

/** Collect JS errors and console errors. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const loc = m.location()?.url ?? '';
    errors.push(`console: ${m.text()} (${loc})`);
  });
  return errors;
}
