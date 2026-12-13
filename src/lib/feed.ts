/**
 * JSON Feed 1.1 parsing for the Writing section (FR-7, REQUIREMENTS Appendix A.4).
 * Pure functions: used by the browser script and by unit tests.
 */
export interface FeedPost {
  url: string;
  title: string;
  summary: string;
  date: string; // ISO 8601
  category: string | null;
  language: 'EN' | 'ID' | null;
}

const KNOWN_CATEGORIES = ['Technology', 'Islam', 'Daily Life'];

function pickCategory(tags: unknown): string | null {
  if (!Array.isArray(tags)) return null;
  for (const t of tags) {
    if (typeof t !== 'string') continue;
    const match = KNOWN_CATEGORIES.find((c) => c.toLowerCase() === t.trim().toLowerCase());
    if (match) return match;
  }
  const first = tags.find((t) => typeof t === 'string' && t.trim());
  return typeof first === 'string' ? first.trim() : null;
}

function isHttpUrl(v: unknown): v is string {
  if (typeof v !== 'string') return false;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Returns up to `max` valid posts, newest first. Never throws. */
export function parseFeed(json: unknown, max = 3): FeedPost[] {
  if (!json || typeof json !== 'object') return [];
  const items = (json as { items?: unknown }).items;
  if (!Array.isArray(items)) return [];
  const posts: FeedPost[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue;
    const it = raw as Record<string, unknown>;
    if (!isHttpUrl(it.url) || typeof it.title !== 'string' || !it.title.trim()) continue;
    const date = typeof it.date_published === 'string' ? it.date_published : '';
    if (!date || Number.isNaN(Date.parse(date))) continue;
    const lang = typeof it.language === 'string' ? it.language.toLowerCase() : '';
    posts.push({
      url: it.url,
      title: it.title.trim(),
      summary: typeof it.summary === 'string' ? it.summary.trim() : '',
      date,
      category: pickCategory(it.tags),
      language: lang.startsWith('id') ? 'ID' : lang.startsWith('en') ? 'EN' : null,
    });
  }
  posts.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return posts.slice(0, max);
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(iso));
}
