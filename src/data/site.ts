/**
 * Site-wide switches and external links. Content only — no markup.
 */
export const site = {
  url: 'https://masaril.dev',
  name: 'Amiril Muslimin',
  locale: 'en',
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
