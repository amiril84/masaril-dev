/**
 * Site-wide switches and external links. Content only — no markup.
 */
export const site = {
  url: 'https://masaril.dev',
  name: 'Amiril Muslimin',
  locale: 'en',
  /**
   * Blog integration (FR-7). While `enabled` is false the Writing section renders a static
   * "coming soon" card and makes no network request. Flip to `true` once
   * https://blog.masaril.dev/feed.json is live (Phase 2). The env var lets tests force it on.
   */
  blog: {
    enabled: import.meta.env.PUBLIC_BLOG_ENABLED === 'true' || false,
    url: 'https://blog.masaril.dev',
    feedUrl: 'https://blog.masaril.dev/feed.json',
    timeoutMs: 3000,
    maxItems: 3,
  },
  /**
   * Cloudflare Web Analytics site token (public, not a secret). Leave empty to omit the beacon,
   * e.g. when "automatic setup" is enabled on the zone instead.
   */
  cfAnalyticsToken: '',
  links: {
    linkedin: 'https://www.linkedin.com/in/amirilm/',
    github: 'https://github.com/amiril84',
    blog: 'https://blog.masaril.dev',
  },
  /** Email is stored split and assembled client-side (FR-8). */
  email: {
    user: 'hi.amiril',
    domain: 'gmail.com',
    subject: 'Hello from masaril.dev',
  },
} as const;
