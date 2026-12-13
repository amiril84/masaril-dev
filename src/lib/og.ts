/**
 * Build-time Open Graph images (REQUIREMENTS §10): 1200×630, editorial style, rendered with
 * Satori (layout → SVG) and resvg (SVG → PNG). Fonts are read from the self-hosted packages.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const font = (spec: string) => readFile(require.resolve(spec));

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400 | 500; style: 'normal' }[]> | null = null;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/newsreader/files/newsreader-latin-500-normal.woff'),
    font('@fontsource/inter/files/inter-latin-400-normal.woff'),
    font('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff'),
  ]).then(([serif, sans, mono]) => [
    { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
    { name: 'Inter', data: sans, weight: 400, style: 'normal' },
    { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
  ]);
  return fontsPromise;
}

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export interface OgInput {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

const C = { bg: '#FAF8F4', ink: '#1A1A1A', muted: '#6B6760', rule: '#E4DFD6', accent: '#1F5C4A' };

export async function renderOg({ eyebrow, title, subtitle }: OgInput): Promise<Buffer> {
  const titleSize = title.length > 40 ? 64 : title.length > 24 ? 76 : 92;
  // Satori sizes boxes content-box style, so the frame is an explicit inner box with margins.
  const frame = h(
    'div',
    {
      width: 1200 - 144,
      height: 630 - 128,
      margin: '64px 72px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    [
      h('div', { display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
          h(
            'div',
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              border: `3px solid ${C.ink}`,
              borderRadius: 9,
              fontFamily: 'Newsreader',
              fontSize: 26,
            },
            'AM',
          ),
          h('div', { display: 'flex', fontFamily: 'Newsreader', fontSize: 30 }, 'Amiril Muslimin'),
        ]),
        h(
          'div',
          { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 22, color: C.muted },
          'masaril.dev',
        ),
      ]),
      h('div', { display: 'flex', width: '100%', flexDirection: 'column', gap: 22 }, [
        h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 24, color: C.muted }, eyebrow),
        h(
          'div',
          {
            display: 'flex',
            fontFamily: 'Newsreader',
            fontSize: titleSize,
            lineHeight: 1.04,
            letterSpacing: -1.5,
            maxWidth: 1000,
          },
          title,
        ),
        subtitle
          ? h(
              'div',
              { display: 'flex', fontFamily: 'Newsreader', fontSize: 36, color: C.accent, maxWidth: 1000 },
              subtitle,
            )
          : h('div', { display: 'flex' }),
      ]),
      h('div', { display: 'flex', width: '100%', height: 2, background: C.rule }),
    ],
  );
  const tree = h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: C.bg, fontFamily: 'Inter', color: C.ink },
    [frame],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: await loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
