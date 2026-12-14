import { describe, expect, it } from 'vitest';
import { downloadMeta, formatBytes } from '../../src/lib/downloads';

describe('downloads', () => {
  it('formats sizes in KB and MB', () => {
    expect(formatBytes(688_622)).toBe('689 KB');
    expect(formatBytes(2_148_348)).toBe('2.1 MB');
    expect(formatBytes(200)).toBe('1 KB');
  });

  it('describes a report and reads its size from public/', () => {
    expect(
      downloadMeta({ href: '/reports/primer-on-the-ai-value-chain.pdf', kind: 'pages', pages: 57 }),
    ).toMatch(/^PDF · 57 pages · \d\.\d MB$/);
  });

  it('leaves the size out when the file is missing', () => {
    expect(downloadMeta({ href: '/reports/missing.pdf', kind: 'slides', pages: 14 })).toBe('PDF · 14 slides');
  });
});
