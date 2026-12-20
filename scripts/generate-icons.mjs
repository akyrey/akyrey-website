// Renders every favicon and app icon from one glyph: a terminal prompt "❯_".
// Run with `pnpm icons` after changing the colours or the glyph.
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = new URL('../public/', import.meta.url);
const INK = '#141414';
const PAPER = '#fbfbf9';
const ACCENT = '#2b4cff';
const ACCENT_ON_DARK = '#8197ff';

/** The prompt glyph on a 32×32 grid, scaled into a square of `size` with `inset` padding. */
function glyph({ fg, accent, inset = 0 }) {
  const scale = (32 - inset * 2) / 32;
  return `<g transform="translate(${inset} ${inset}) scale(${scale})" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
    <path d="M8.5 9.5l6.5 6.5-6.5 6.5" stroke="${fg}" />
    <path d="M17.5 22.5h7" stroke="${accent}" />
  </g>`;
}

function iconSvg({ radius, inset = 0 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${radius}" fill="${INK}" />
  ${glyph({ fg: PAPER, accent: ACCENT_ON_DARK, inset })}
</svg>`;
}

/** Browser-tab icon: inverts in dark mode so it never disappears into the tab bar. */
const adaptiveSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <style>
    .bg { fill: ${INK}; } .fg { stroke: ${PAPER}; } .ac { stroke: ${ACCENT_ON_DARK}; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: ${PAPER}; } .fg { stroke: ${INK}; } .ac { stroke: ${ACCENT}; }
    }
  </style>
  <rect class="bg" width="32" height="32" rx="7" />
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
    <path class="fg" d="M8.5 9.5l6.5 6.5-6.5 6.5" />
    <path class="ac" d="M17.5 22.5h7" />
  </g>
</svg>
`;

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 72 * (size / 32) * 2 })
    .resize(size, size)
    .png()
    .toBuffer();

/** An .ico holding PNG images (supported by every current browser). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

await mkdir(OUT, { recursive: true });
const rounded = iconSvg({ radius: 7 });
const fullBleed = iconSvg({ radius: 0 });
// Android masks icons to a circle: keep the glyph inside the central 80%.
const maskable = iconSvg({ radius: 0, inset: 4 });

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(
  icoSizes.map(async (size) => ({ size, data: await png(rounded, size) })),
);

await Promise.all([
  writeFile(new URL('favicon.svg', OUT), adaptiveSvg),
  writeFile(new URL('favicon.ico', OUT), ico(icoImages)),
  // iOS rounds the corners itself and shows transparency as black.
  png(fullBleed, 180).then((data) =>
    writeFile(new URL('apple-touch-icon.png', OUT), data),
  ),
  png(rounded, 192).then((data) =>
    writeFile(new URL('icon-192.png', OUT), data),
  ),
  png(rounded, 512).then((data) =>
    writeFile(new URL('icon-512.png', OUT), data),
  ),
  png(maskable, 512).then((data) =>
    writeFile(new URL('icon-maskable-512.png', OUT), data),
  ),
]);

console.log('icons written to public/');
