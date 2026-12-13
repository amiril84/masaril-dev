/**
 * One-off: renders the "AM" monogram to public/apple-touch-icon.png (180×180) and
 * public/favicon.ico (32×32) using the self-hosted Newsreader font.
 * Run with `node scripts/generate-icons.mjs` after changing the monogram.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const root = new URL('../public/', import.meta.url);
const serif = await readFile(
  require.resolve('@fontsource/newsreader/files/newsreader-latin-600-normal.woff'),
);

async function render(size, { pad, border, radius, fontSize }) {
  const el = {
    type: 'div',
    props: {
      style: { width: size, height: size, display: 'flex', background: '#FAF8F4' },
      children: {
        type: 'div',
        props: {
          style: {
            width: size - pad * 2,
            height: size - pad * 2,
            margin: pad,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `${border}px solid #1A1A1A`,
            borderRadius: radius,
            fontFamily: 'Newsreader',
            fontSize,
            color: '#1A1A1A',
            letterSpacing: -fontSize * 0.03,
          },
          children: 'AM',
        },
      },
    },
  };
  const svg = await satori(el, {
    width: size,
    height: size,
    fonts: [{ name: 'Newsreader', data: serif, weight: 600 }],
  });
  return new Resvg(svg).render().asPng();
}

await writeFile(
  new URL('apple-touch-icon.png', root),
  await render(180, { pad: 22, border: 7, radius: 22, fontSize: 66 }),
);

const png = await render(32, { pad: 1, border: 2, radius: 5, fontSize: 15 });
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(new URL('favicon.ico', root), Buffer.concat([header, png]));
console.log('icons written');
