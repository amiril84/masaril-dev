#!/usr/bin/env node
/**
 * Port a single-file interactive HTML article (a Claude artifact, or an exported .html) to a blog
 * post, doing every mechanical step from the README ("Uploaded HTML articles") in one go:
 *
 *   blog/src/content/posts/<slug>.md   metadata (interactive: true, no body)
 *   blog/src/pages/<slug>.astro        page on InteractivePostLayout, fonts self-hosted
 *   blog/src/styles/<slug>.css         every <style> block, plus .ps-N classes for static style=""
 *   blog/src/scripts/<slug>.js         every inline <script>, first line imports data-style.js
 *   blog/src/fragments/<slug>.html     the body markup, inserted as-is
 *   blog/public/<slug>/img-N.<ext>     data: images, which the CSP (img-src 'self') would block
 *
 * Then it checks the result against the CSP and the content rules (scripts/lib/blog-rules.mjs) and
 * prints what still needs a person: names to confirm with the owner, a theme button to remove, etc.
 * It exits with 1 when something must be fixed before the post can ship.
 *
 *   npm run blog:port -- <file.html> --slug my-post --category "Project Management" \
 *     [--title "…"] [--summary "…"] [--subcategory "…"] [--date 2026-12-14T15:00:00+07:00] \
 *     [--language en|id] [--disclaimer "…"] [--draft] [--force] [--no-install]
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { checkContent, checkCsp } from './lib/blog-rules.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const CATEGORIES = ['Technology', 'Project Management', 'Islam', 'Daily Life'];

// ---------- arguments ----------
const argv = process.argv.slice(2);
const opts = { install: true };
const files = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--force') opts.force = true;
  else if (a === '--draft') opts.draft = true;
  else if (a === '--no-install') opts.install = false;
  else if (a.startsWith('--')) opts[a.slice(2)] = argv[++i];
  else files.push(a);
}
const fail = (msg) => {
  console.error(`blog-port: ${msg}`);
  process.exit(2);
};
if (files.length !== 1) fail('give exactly one HTML file (see the header of scripts/blog-port.mjs)');
const slug = opts.slug;
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail('--slug is required, in kebab-case');
if (!CATEGORIES.includes(opts.category)) fail(`--category must be one of: ${CATEGORIES.join(' | ')}`);

const source = readFileSync(files[0], 'utf8');
const errors = [];
const warnings = [];
const asks = [];

const out = {
  md: join(ROOT, 'blog/src/content/posts', `${slug}.md`),
  page: join(ROOT, 'blog/src/pages', `${slug}.astro`),
  css: join(ROOT, 'blog/src/styles', `${slug}.css`),
  js: join(ROOT, 'blog/src/scripts', `${slug}.js`),
  fragment: join(ROOT, 'blog/src/fragments', `${slug}.html`),
  assets: join(ROOT, 'blog/public', slug),
};
if (!opts.force) {
  const existing = Object.values(out).filter((p) => existsSync(p));
  if (existing.length) fail(`already exists (use --force to overwrite):\n  ${existing.join('\n  ')}`);
}

// ---------- small helpers ----------
const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const attr = (attrs, name) => {
  const m = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+))`, 'i').exec(attrs);
  return m ? decode(m[1] ?? m[2] ?? m[3]) : undefined;
};
const textOf = (html) =>
  decode(html.replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
/** Split CSS declarations on ";" outside parentheses and quotes. */
function declarations(css) {
  const parts = [];
  let depth = 0;
  let quote = '';
  let cur = '';
  for (const ch of css) {
    if (quote) {
      if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ';' && depth === 0) {
      parts.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return parts.map((d) => d.trim()).filter((d) => d.includes(':'));
}

// ---------- data: images -> files ----------
const EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
};
const assets = [];
function saveDataUri(uri) {
  const m = /^data:([^;,]+)((?:;[^;,]+)*),([\s\S]*)$/.exec(uri.trim());
  const ext = m && EXT[m[1].toLowerCase()];
  if (!ext) {
    errors.push(`a data: URI of type ${m ? m[1] : 'unknown'} cannot be served as a file; replace it`);
    return uri;
  }
  const bytes = /;base64/i.test(m[2])
    ? Buffer.from(m[3].replace(/\s/g, ''), 'base64')
    : Buffer.from(decodeURIComponent(m[3]), 'utf8');
  const name = `img-${assets.length + 1}.${ext}`;
  assets.push({ name, bytes });
  return `/${slug}/${name}`;
}

// ---------- split the document ----------
const bodyStart = source.search(/<body\b/i);
const blocks = [];
let rest = source.replace(
  /<(style|script)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi,
  (all, tag, attrs, body, index) => {
    blocks.push({ tag: tag.toLowerCase(), attrs, body, inHead: bodyStart === -1 || index < bodyStart });
    return '';
  },
);

const title = opts.title ?? textOf(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(rest)?.[1] ?? '');
const description = /<meta\s+[^>]*name=["']description["'][^>]*>/i.exec(rest)?.[0];
const summary = opts.summary ?? (description ? attr(description, 'content') : undefined);
const language = opts.language ?? (/<html\b[^>]*\slang=["']?([a-z]{2})/i.exec(source)?.[1] || 'en');
if (!title) fail('no <title> in the file: pass --title');
if (!summary) fail('no <meta name="description"> in the file: pass --summary (160 characters at most)');
if (summary.length > 160) fail(`--summary is ${summary.length} characters; 160 at most`);
if (!['en', 'id'].includes(language)) fail(`--language must be en or id (got ${language})`);

// ---------- fonts (Google Fonts -> @fontsource) ----------
const fonts = new Map(); // family -> Set of "400" / "400-italic"
function addGoogleFonts(href) {
  const url = new URL(decode(href), 'https://fonts.googleapis.com');
  for (const fam of url.searchParams.getAll('family')) {
    const [name, spec = ''] = fam.split(':');
    const set = fonts.get(name) ?? new Set();
    fonts.set(name, set);
    const [axes, values = ''] = spec.split('@');
    const keys = axes ? axes.split(',') : [];
    const tuples = values ? values.split(';').map((v) => v.split(',')) : [];
    if (!tuples.length) set.add('400');
    for (const t of tuples) {
      const ital = keys.includes('ital') ? t[keys.indexOf('ital')] === '1' : false;
      const w = keys.includes('wght') ? t[keys.indexOf('wght')] : '400';
      const [lo, hi = lo] = w.split('..').map(Number);
      for (let x = 100; x <= 900; x += 100) {
        if (x >= lo && x <= hi && (lo === hi || (x >= 300 && x <= 800)))
          set.add(ital ? `${x}-italic` : `${x}`);
      }
    }
  }
}
rest = rest.replace(/<link\b[^>]*>/gi, (tag) => {
  const href = attr(tag, 'href') ?? '';
  const rel = (attr(tag, 'rel') ?? '').toLowerCase();
  if (/fonts\.googleapis\.com\/css/.test(href)) addGoogleFonts(href);
  else if (rel.includes('stylesheet'))
    errors.push(`external stylesheet ${href}: bundle it from npm or copy it into the post CSS`);
  return '';
});

// ---------- CSS ----------
let css = blocks
  .filter((b) => b.tag === 'style')
  .map((b) => b.body.trim())
  .join('\n\n');
css = css.replace(/@import\s+(?:url\()?\s*["']?([^"')\s;]+)["']?\s*\)?[^;]*;/gi, (all, href) => {
  if (/fonts\.googleapis\.com/.test(href)) {
    addGoogleFonts(href);
    return '';
  }
  errors.push(`CSS @import of ${href}: bundle it instead`);
  return all;
});
css = css.replace(/url\(\s*(["']?)(data:[^"')]+)\1\s*\)/gi, (all, q, uri) =>
  /^data:image\//i.test(uri) ? `url('${saveDataUri(uri)}')` : all,
);
for (const m of css.matchAll(/url\(\s*["']?((?:https?:)?\/\/[^"')]+)/gi)) {
  errors.push(`CSS loads ${m[1]} from another host (font-src/img-src are self only)`);
}
if (/url\(\s*["']?data:/i.test(css)) errors.push('CSS still has a non-image data: URI (blocked by the CSP)');

// ---------- markup ----------
let markup = (
  /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(rest)?.[1] ?? rest.replace(/^[\s\S]*<\/head>/i, '')
).trim();
markup = markup.replace(/<\/?(?:html|head|body)\b[^>]*>/gi, '').trim();

const TAG = /<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)(\s*\/?)>/g;
const styleClasses = new Map(); // normalised declarations -> class name
markup = markup.replace(TAG, (all, name, attrs, tail) => {
  let a = attrs;
  // data: images -> files
  a = a.replace(
    /(\s(?:src|href|xlink:href|poster)\s*=\s*)(["'])(data:image\/[^"']+)\2/gi,
    (m, pre, q, uri) => (name.toLowerCase() === 'a' ? m : `${pre}${q}${saveDataUri(decode(uri))}${q}`),
  );
  // static style="" -> .ps-N
  const sm = /\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(a);
  if (sm) {
    const decls = declarations(decode(sm[1] ?? sm[2]));
    a = a.replace(sm[0], '');
    if (decls.length) {
      const key = decls.join(';');
      if (!styleClasses.has(key)) styleClasses.set(key, `ps-${styleClasses.size + 1}`);
      const cls = styleClasses.get(key);
      const cm = /\sclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(a);
      a = cm ? a.replace(cm[0], ` class="${`${cm[1] ?? cm[2]} ${cls}`.trim()}"`) : `${a} class="${cls}"`;
    }
  }
  return a === attrs ? all : `<${name}${a}${tail}>`;
});

// One <main id="main"> (target of the skip link and of the tests), one <h1>.
const mains = markup.match(/<main\b[^>]*>/gi) ?? [];
if (mains.length === 0) {
  markup = `<main id="main">\n${markup}\n</main>`;
  warnings.push(
    'the file had no <main>: the whole body is now wrapped in <main id="main">; check the layout',
  );
} else {
  if (mains.length > 1) errors.push(`${mains.length} <main> elements; keep one`);
  const id = attr(mains[0], 'id');
  if (id && id !== 'main') errors.push(`<main id="${id}">: the skip link and tests need id="main"`);
  if (!id) markup = markup.replace(mains[0], mains[0].replace(/^<main\b/i, '<main id="main" tabindex="-1"'));
}
const h1 = (markup.match(/<h1\b/gi) ?? []).length;
if (h1 !== 1) errors.push(`${h1} <h1> elements in the markup; a post has exactly one`);
if (/<(?:button|a)\b[^>]*(?:theme|dark-?mode)[^>]*>/i.test(markup)) {
  warnings.push(
    'looks like the article has its own theme button: remove it (the site bar toggles data-theme)',
  );
}

// ---------- JS ----------
const scripts = [];
for (const b of blocks.filter((x) => x.tag === 'script')) {
  const type = (attr(b.attrs, 'type') ?? '').toLowerCase();
  const src = attr(b.attrs, 'src');
  if (/json/.test(type)) continue; // data blocks; JSON-LD comes from the layout
  if (src) {
    errors.push(`external script ${src}: add the library from npm and import it in the post JS`);
    continue;
  }
  if (!b.body.trim()) continue;
  let js = b.body.trim();
  if (b.inHead && /new\s+MutationObserver\s*\(/.test(js)) {
    // A <head> script that watches the document caught every node as it was parsed. The post JS
    // runs after parsing, so run each argument-less callback once up front as well.
    js = runObserversOnce(js);
  }
  scripts.push(js);
}
let js = scripts.join('\n\n');

/** new MutationObserver(cb) -> new MutationObserver(__once(cb)) when cb takes no arguments. */
function runObserversOnce(code) {
  let res = '';
  let i = 0;
  const re = /new\s+MutationObserver\s*\(/g;
  let m;
  let used = false;
  while ((m = re.exec(code))) {
    const start = m.index + m[0].length;
    let depth = 1;
    let j = start;
    let quote = '';
    for (; j < code.length && depth; j++) {
      const ch = code[j];
      if (quote) {
        if (ch === '\\') j++;
        else if (ch === quote) quote = '';
      } else if (ch === '"' || ch === "'" || ch === '`') quote = ch;
      else if (ch === '(') depth++;
      else if (ch === ')') depth--;
    }
    const cb = code.slice(start, j - 1);
    if (/^\s*(?:\(\s*\)\s*=>|function\s*\w*\s*\(\s*\))/.test(cb)) {
      res += `${code.slice(i, start)}__runOnce(${cb}))`;
      used = true;
    } else {
      res += code.slice(i, j);
      warnings.push(
        'a <head> script uses a MutationObserver whose callback reads its records: check that it also handles the nodes already in the page',
      );
    }
    i = j;
    re.lastIndex = j;
  }
  res += code.slice(i);
  return used ? `const __runOnce = (cb) => (cb(), cb);\n${res}` : res;
}

// style="" written by the script -> data-style="" (applied through the CSSOM by data-style.js).
js = js.replace(/(\s)style=(?=\\?["'`$])/g, (m, ws, offset) => {
  const before = js.slice(Math.max(0, offset - 400), offset);
  const lt = before.lastIndexOf('<');
  const inTag = lt !== -1 && /^<[a-zA-Z][^<>]*$/.test(before.slice(lt));
  return inTag ? `${ws}data-style=` : m;
});
const jsRules = [
  [
    /setAttribute\(\s*["']style["']/,
    'setAttribute("style", …) is blocked by the CSP: use el.style.cssText = …',
  ],
  [/\beval\s*\(|new\s+Function\s*\(/, 'eval / new Function are blocked by the CSP'],
  [/document\.write\s*\(/, 'document.write does not work in a module script'],
  [/<style\b/i, 'the script writes a <style> element (blocked by the CSP): move the rules to the post CSS'],
  [
    /<[a-zA-Z][^<>]*\son[a-z]+=\\?["']/,
    'the script writes inline event handlers (onclick="…"), blocked by the CSP: bind them with addEventListener',
  ],
  [/(?:fetch|open)\(\s*["'`]https?:\/\//, 'the script calls another host (connect-src is self only)'],
  [
    /<(?:img|image|source|iframe|video|audio)\b[^>]*\s(?:src|href)=\\?["']https?:\/\//i,
    'the script loads a resource from another host',
  ],
];
for (const [re, why] of jsRules) if (re.test(js)) errors.push(`post JS: ${why}`);

const jsOut = `/* eslint-disable */
// Ported from ${basename(files[0])} by scripts/blog-port.mjs (style="" in built markup is data-style, see data-style.js).
import './data-style.js';

${js}
`;
// Syntax check (several classic scripts share one module scope now; strict mode applies).
{
  const tmp = join(tmpdir(), `blog-port-${process.pid}.mjs`);
  writeFileSync(tmp, jsOut);
  try {
    execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' });
  } catch (e) {
    errors.push(
      `post JS does not parse as a module:\n    ${String(e.stderr).trim().split('\n').slice(0, 5).join('\n    ')}`,
    );
  } finally {
    rmSync(tmp, { force: true });
  }
}

// ---------- CSS output ----------
const psRules = [...styleClasses].map(
  ([decls, cls]) =>
    `.${cls} {\n${decls
      .split(';')
      .map((d) => `  ${/!important\s*$/i.test(d) ? d : `${d} !important`};`)
      .join('\n')}\n}`,
);
const cssOut = `/* ${title}: the article's own styles, ported by scripts/blog-port.mjs. */
${css}
${psRules.length ? `\n/* Static style="" attributes from the markup (blocked by the CSP), as classes. */\n${psRules.join('\n')}\n` : ''}`;

// ---------- fonts -> imports ----------
const fontImports = [];
const preloads = [];
for (const [family, weights] of fonts) {
  const id = family.toLowerCase().replace(/\+/g, ' ').trim().replace(/\s+/g, '-');
  const pkg = `@fontsource/${id}`;
  if (!existsSync(join(ROOT, 'node_modules', pkg))) {
    if (opts.install) {
      console.log(`blog-port: installing ${pkg} …`);
      try {
        execFileSync('npm', ['install', '--save', '--no-audit', '--no-fund', pkg], {
          cwd: ROOT,
          stdio: 'inherit',
        });
      } catch {
        errors.push(
          `could not install ${pkg} (is "${family}" on Fontsource?); pick another self-hosted font`,
        );
        continue;
      }
    } else {
      errors.push(`${pkg} is not installed: npm install ${pkg}`);
      continue;
    }
  }
  const list = [...weights].sort();
  for (const w of list) {
    if (existsSync(join(ROOT, 'node_modules', pkg, `${w}.css`)))
      fontImports.push(`import '${pkg}/${w}.css';`);
    else warnings.push(`${pkg} has no ${w} weight; the browser will synthesise it`);
  }
  const base = list.includes('400') ? '400' : list.find((w) => !w.includes('italic'));
  const file = base && `${id}-latin-${base}-normal.woff2`;
  if (file && existsSync(join(ROOT, 'node_modules', pkg, 'files', file))) {
    const v = `font${preloads.length}`;
    fontImports.push(`import ${v} from '${pkg}/files/${file}?url';`);
    preloads.push(v);
  }
}

// ---------- write ----------
const yaml = (s) => (/^[\w(]/.test(s) && !/[:#]\s|[:#]$|["'`{}[\]|>&*!%@]/.test(s) ? s : JSON.stringify(s));
const jakartaNow = () => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00+07:00`;
};
const date = opts.date ?? jakartaNow();
if (Number.isNaN(Date.parse(date))) fail(`--date ${date} is not a date`);

const mdOut = `---
title: ${yaml(title)}
summary: ${yaml(summary)}
date: ${date}
category: ${opts.category}
${opts.subcategory ? `subcategory: ${yaml(opts.subcategory)}\n` : ''}language: ${language}
interactive: true
${opts.draft ? 'draft: true\n' : ''}---
`;

const where = [opts.category, opts.subcategory].filter(Boolean).join(' › ');
const pageOut = `---
/**
 * Interactive post: ${title} (${where}).
 * Ported by scripts/blog-port.mjs from the author's single-file HTML: its <style> and <script>
 * blocks are ../styles/${slug}.css and ../scripts/${slug}.js, static style="" became classes,
 * style="" built by the script is applied by ../scripts/data-style.js (CSP), and fonts are
 * self-hosted. The article markup lives in ../fragments/ and is inserted as-is.
 */
${fontImports.join('\n')}
import '../styles/${slug}.css';
import markup from '../fragments/${slug}.html?raw';
import InteractivePostLayout from '../layouts/InteractivePostLayout.astro';
---

<InteractivePostLayout
  slug="${slug}"
  preloads={[${preloads.join(', ')}]}${opts.disclaimer ? `\n  disclaimer={${JSON.stringify(opts.disclaimer)}}` : ''}
>
  <Fragment set:html={markup} />
</InteractivePostLayout>

<script>
  import '../scripts/${slug}.js';
</script>
`;

// ---------- checks on what will ship ----------
errors.push(...checkCsp(markup, 'fragment'));
for (const [label, text] of [
  ['fragment', markup],
  ['post JS', js],
  ['post CSS', css],
  ['metadata', `${title}\n${summary}\n${opts.disclaimer ?? ''}`],
]) {
  const r = checkContent(text, label);
  errors.push(...r.errors);
  asks.push(...r.asks);
}

mkdirSync(join(ROOT, 'blog/src/fragments'), { recursive: true });
writeFileSync(out.md, mdOut);
writeFileSync(out.page, pageOut);
writeFileSync(out.css, cssOut);
writeFileSync(out.js, jsOut);
writeFileSync(out.fragment, `${markup}\n`);
if (assets.length) {
  mkdirSync(out.assets, { recursive: true });
  for (const a of assets) writeFileSync(join(out.assets, a.name), a.bytes);
}

// ---------- report ----------
const rel = (p) => p.replace(ROOT, '');
const list = (items) => [...new Set(items)].map((x) => `  - ${x}`).join('\n');
console.log(`
blog-port: ${slug} (${where}, ${language})
Written:
${list([out.md, out.page, out.css, out.js, out.fragment].map(rel))}${assets.length ? `\n  - ${rel(out.assets)}/ (${assets.length} image${assets.length > 1 ? 's' : ''} from data: URIs)` : ''}
Static style="" -> classes: ${styleClasses.size}; fonts: ${[...fonts.keys()].join(', ') || 'none'}
${errors.length ? `\nMUST FIX (${errors.length}):\n${list(errors)}\n` : ''}${asks.length ? `\nASK THE OWNER (vendor/company names need a go-ahead, a disclaimer and usually Sources):\n${list(asks)}\n` : ''}${warnings.length ? `\nCHECK:\n${list(warnings)}\n` : ''}
Next: npx prettier --write ${[out.md, out.page, out.css, out.js].map(rel).join(' ')}
      add an interaction test in tests/blog/pages.spec.ts, then npm run ci:build:blog && npm run test:e2e:blog
`);
process.exit(errors.length ? 1 : 0);
