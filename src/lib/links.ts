/**
 * Link rules for apps (REQUIREMENTS §6.5, FR-3).
 *
 * - Cards (Home, /projects/): public apps may show "Open app"; private apps NEVER link to the
 *   live app from a card, regardless of content flags.
 * - Case study: public apps show "Open app". Private apps show "Open app · Requires invitation"
 *   only when `showLiveLink: true`, and "Try the demo" whenever `demoUrl` is set.
 */
export interface LinkInput {
  visibility: 'public' | 'private';
  liveUrl?: string | undefined;
  showLiveLink: boolean;
  demoUrl?: string | undefined;
  repoUrl?: string | undefined;
}

export interface AppLink {
  kind: 'live' | 'demo' | 'repo';
  href: string;
  label: string;
  note?: string;
}

export function cardAppLink(p: LinkInput): AppLink | null {
  if (p.visibility === 'public' && p.showLiveLink && p.liveUrl) {
    return { kind: 'live', href: p.liveUrl, label: 'Open app' };
  }
  return null;
}

export function caseStudyLinks(p: LinkInput): AppLink[] {
  const links: AppLink[] = [];
  if (p.demoUrl) links.push({ kind: 'demo', href: p.demoUrl, label: 'Try the demo' });
  if (p.liveUrl && p.showLiveLink) {
    links.push(
      p.visibility === 'private'
        ? { kind: 'live', href: p.liveUrl, label: 'Open app', note: 'Requires invitation' }
        : { kind: 'live', href: p.liveUrl, label: 'Open app' },
    );
  }
  if (p.repoUrl) links.push({ kind: 'repo', href: p.repoUrl, label: 'Source on GitHub' });
  return links;
}

/** Hostname shown next to a link, e.g. "gb300.masaril.dev". */
export function displayHost(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}
