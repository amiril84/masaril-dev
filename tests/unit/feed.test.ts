import { describe, expect, it } from 'vitest';
import { parseFeed, formatPostDate } from '../../src/lib/feed';

const item = (over: Record<string, unknown> = {}) => ({
  id: '1',
  url: 'https://blog.masaril.dev/a/',
  title: 'A post',
  summary: 'Summary',
  date_published: '2026-12-01T08:00:00+07:00',
  tags: ['Technology', 'AI'],
  language: 'en',
  ...over,
});

describe('parseFeed (FR-7)', () => {
  it('returns [] for anything that is not a JSON Feed', () => {
    expect(parseFeed(null)).toEqual([]);
    expect(parseFeed('nope')).toEqual([]);
    expect(parseFeed({})).toEqual([]);
    expect(parseFeed({ items: 'x' })).toEqual([]);
  });

  it('keeps the 3 newest valid items, newest first', () => {
    const feed = {
      items: [
        item({ id: 'old', title: 'Old', date_published: '2026-01-01T00:00:00Z' }),
        item({ id: 'new', title: 'New', date_published: '2026-12-10T00:00:00Z' }),
        item({ id: 'mid', title: 'Mid', date_published: '2026-06-01T00:00:00Z' }),
        item({ id: 'mid2', title: 'Mid2', date_published: '2026-07-01T00:00:00Z' }),
      ],
    };
    expect(parseFeed(feed).map((p) => p.title)).toEqual(['New', 'Mid2', 'Mid']);
  });

  it('drops items with a bad url, missing title or bad date', () => {
    const feed = {
      items: [
        item({ url: 'javascript:alert(1)' }),
        item({ title: '' }),
        item({ date_published: 'yesterday' }),
        item({ title: 'Good' }),
      ],
    };
    expect(parseFeed(feed).map((p) => p.title)).toEqual(['Good']);
  });

  it('maps language and picks a known category', () => {
    const [id] = parseFeed({ items: [item({ language: 'id-ID', tags: ['travel', 'Daily Life'] })] });
    expect(id?.language).toBe('ID');
    expect(id?.category).toBe('Daily Life');
    const [en] = parseFeed({ items: [item({ language: 'fr', tags: [] })] });
    expect(en?.language).toBeNull();
    expect(en?.category).toBeNull();
  });

  it('formats dates in Jakarta time', () => {
    expect(formatPostDate('2026-12-01T20:00:00Z')).toBe('2 Dec 2026');
  });
});
