import { statSync } from 'node:fs';
import { join } from 'node:path';

export interface DownloadInput {
  href: string;
  kind: 'slides' | 'pages';
  pages: number;
}

/** "2.1 MB", "689 KB": decimal units, as file managers show them. */
export function formatBytes(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

/** "PDF · 14 slides · 689 KB". The size comes from the file in public/ at build time. */
export function downloadMeta(d: DownloadInput, publicDir = join(process.cwd(), 'public')): string {
  const parts = ['PDF', `${d.pages} ${d.kind}`];
  try {
    parts.push(formatBytes(statSync(join(publicDir, d.href)).size));
  } catch {
    // Missing file: leave the size out (the e2e test catches a broken link).
  }
  return parts.join(' · ');
}
