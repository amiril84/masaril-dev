/**
 * Content rules for blog posts (REQUIREMENTS §7, §10 and the decisions in §14). Shared by the port
 * script (scripts/blog-port.mjs) and the unit test that scans every post's source files
 * (tests/unit/blog-content.test.ts), so a post written by hand is held to the same rules.
 *
 * `errors` must never ship. `asks` are not wrong by themselves, but the owner decides: a vendor or
 * company name needs their go-ahead (and usually a disclaimer and Sources).
 */

/** Things that must never appear on the blog. */
export const FORBIDDEN = [
  // The author's current employer is never named; a hardware vendor is written "HW Vendor".
  { re: /\bdell\b/i, why: 'names the current employer (write "HW Vendor")' },
  { re: /\bTBD\b/, why: '"TBD" never appears; hide the field or use a neutral placeholder' },
  {
    re: /\b(?:english|spellingbee|hafalanku)\.masaril\.dev\b/i,
    why: 'links a private app (FR-3); private apps are never linked from posts',
  },
  { re: /\benglish-quiz\b/i, why: 'the english-quiz repository is never linked' },
];

/** Names that need the owner's go-ahead (and usually a disclaimer). Reported, not refused. */
export const ASK_ABOUT = [
  'NVIDIA',
  'AMD',
  'Intel',
  'Supermicro',
  'HPE',
  'Hewlett Packard',
  'Lenovo',
  'Cisco',
  'Arista',
  'Juniper',
  'Schneider',
  'Vertiv',
  'Microsoft',
  'Azure',
  'Google',
  'Amazon',
  'AWS',
  'Oracle',
  'IBM',
  'Meta',
  'OpenAI',
  'Anthropic',
  'Equinix',
];

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE = /(?:\+|\b0)\d[\d\s().-]{8,}\d\b/g;

/**
 * Check one source text. Returns { errors: string[], asks: string[] } with readable messages.
 * `label` names the file in the messages.
 */
export function checkContent(text, label = '') {
  const errors = [];
  const asks = [];
  const at = (index) => {
    const line = text.slice(0, index).split('\n').length;
    return `${label}${label ? ':' : 'line '}${line}`;
  };
  for (const { re, why } of FORBIDDEN) {
    const m = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`).exec(text);
    if (m) errors.push(`${at(m.index)} "${m[0]}": ${why}`);
  }
  for (const m of text.matchAll(EMAIL)) {
    errors.push(`${at(m.index)} "${m[0]}": no plain e-mail addresses in posts (FR-8 obfuscation)`);
  }
  for (const m of text.matchAll(PHONE)) {
    // Long digit runs are usually figures; only flag ones that look like a phone number.
    if (/[\s().-]/.test(m[0]) && m[0].replace(/\D/g, '').length >= 10) {
      errors.push(`${at(m.index)} "${m[0]}": looks like a phone number (never published)`);
    }
  }
  for (const name of ASK_ABOUT) {
    const m = new RegExp(`\\b${name}\\b`).exec(text);
    if (m) asks.push(`mentions "${name}" (${at(m.index)})`);
  }
  return { errors, asks };
}

/** Markup the site's CSP blocks (scripts/build-headers.mjs). */
export function checkCsp(markup, label = '') {
  const errors = [];
  const at = (index) => `${label}${label ? ':' : 'line '}${markup.slice(0, index).split('\n').length}`;
  const rules = [
    [/<style\b/gi, 'inline <style> (move it to the post CSS)'],
    [/\sstyle\s*=\s*["']/gi, 'style="" attribute (use a class)'],
    [/<script\b/gi, '<script> in the markup (move it to the post JS)'],
    [/\son[a-z]+\s*=\s*["']/gi, 'inline event handler (bind it with addEventListener)'],
    [/javascript:/gi, 'javascript: URL'],
    [/\s(?:src|srcset|poster)\s*=\s*["']\s*(?:https?:)?\/\//gi, 'resource from another host'],
    [/\s(?:src|srcset|poster)\s*=\s*["']\s*data:/gi, 'data: URI (img-src is self only)'],
  ];
  for (const [re, why] of rules) {
    const m = re.exec(markup);
    if (m) errors.push(`${at(m.index)}: ${why}`);
  }
  return errors;
}
