import { describe, expect, it } from 'vitest';
import { cardAppLink, caseStudyLinks } from '../../src/lib/links';

const priv = {
  visibility: 'private' as const,
  liveUrl: 'https://hafalanku.masaril.dev',
  showLiveLink: false,
};
const pub = { visibility: 'public' as const, liveUrl: 'https://gb300.masaril.dev', showLiveLink: true };

describe('link rules (FR-3)', () => {
  it('never links a private app from a card, even with showLiveLink', () => {
    expect(cardAppLink(priv)).toBeNull();
    expect(cardAppLink({ ...priv, showLiveLink: true })).toBeNull();
    expect(cardAppLink({ ...priv, demoUrl: 'https://demo.example' })).toBeNull();
  });

  it('links a public app from its card', () => {
    expect(cardAppLink(pub)).toMatchObject({ kind: 'live', href: 'https://gb300.masaril.dev' });
  });

  it('hides the live link on a private case study until showLiveLink is true', () => {
    expect(caseStudyLinks(priv).filter((l) => l.kind === 'live')).toEqual([]);
    const live = caseStudyLinks({ ...priv, showLiveLink: true }).find((l) => l.kind === 'live');
    expect(live?.note).toBe('Requires invitation');
  });

  it('shows "Try the demo" whenever demoUrl is set', () => {
    const links = caseStudyLinks({ ...priv, demoUrl: 'https://demo.example' });
    expect(links[0]).toMatchObject({ kind: 'demo', label: 'Try the demo' });
  });
});
