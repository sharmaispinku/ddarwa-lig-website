// Generates branded raster assets (Open Graph cover, PWA/favicon PNGs) and
// the web app manifest from the inline SVG logo. Everything is drawn from
// simple geometry so the project does not depend on external image editors.
//
// Usage: node scripts/make-brand-assets.mjs
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');

const TEAL = '#0d3c46';
const TEAL_DARK = '#0a3038';
const TEAL_MID = '#166a73';
const ACCENT = '#f09a2a';
const ACCENT_LIGHT = '#ffd08a';
const CREAM = '#f8f4eb';
const PAPER = '#fffdf9';

/** The building mark from favicon.svg, placed inside any square having side `size`. */
function markShapes(size, inset = 0.16) {
  const scale = (size * (1 - inset * 2)) / 48;
  const offset = size * inset;
  return `
    <g transform="translate(${offset} ${offset}) scale(${scale})">
      <rect width="48" height="48" rx="13" fill="${TEAL}"/>
      <circle cx="36" cy="13" r="4.2" fill="${ACCENT}"/>
      <path d="M7 38V26.5c0-1.4 1.1-2.5 2.5-2.5h5c1.4 0 2.5 1.1 2.5 2.5V38" fill="${CREAM}"/>
      <path d="M18 38V18.5c0-1.4 1.1-2.5 2.5-2.5h9c1.4 0 2.5 1.1 2.5 2.5V38" fill="${PAPER}"/>
      <path d="M33 38V29.5c0-1.4 1.1-2.5 2.5-2.5h3.5c1.1 0 2 .9 2 2V38" fill="${CREAM}"/>
      <rect x="22.5" y="29" width="5" height="9" rx="2.5" fill="${ACCENT}"/>
      <rect x="10.5" y="28" width="3" height="4" rx="1" fill="${TEAL_MID}"/>
      <rect x="10.5" y="34" width="3" height="4" rx="1" fill="${TEAL_MID}"/>
      <rect x="35.5" y="31.5" width="3" height="6.5" rx="1" fill="${TEAL_MID}"/>
      <rect x="7" y="38" width="34" height="2" rx="1" fill="${ACCENT}"/>
    </g>`;
}

function logoSvg(size, { fullBleed = false, inset = 0.16 } = {}) {
  if (fullBleed) {
    // Full-bleed square background (for maskable / apple icons) with the mark centred.
    const markScale = (size * 0.66) / 48;
    const offset = (size - size * 0.66) / 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" fill="${TEAL}"/>
      <g transform="translate(${offset} ${offset}) scale(${markScale})">
        <circle cx="36" cy="13" r="4.2" fill="${ACCENT}"/>
        <path d="M7 38V26.5c0-1.4 1.1-2.5 2.5-2.5h5c1.4 0 2.5 1.1 2.5 2.5V38" fill="${CREAM}"/>
        <path d="M18 38V18.5c0-1.4 1.1-2.5 2.5-2.5h9c1.4 0 2.5 1.1 2.5 2.5V38" fill="${PAPER}"/>
        <path d="M33 38V29.5c0-1.4 1.1-2.5 2.5-2.5h3.5c1.1 0 2 .9 2 2V38" fill="${CREAM}"/>
        <rect x="22.5" y="29" width="5" height="9" rx="2.5" fill="${ACCENT}"/>
        <rect x="10.5" y="28" width="3" height="4" rx="1" fill="${TEAL_MID}"/>
        <rect x="10.5" y="34" width="3" height="4" rx="1" fill="${TEAL_MID}"/>
        <rect x="35.5" y="31.5" width="3" height="6.5" rx="1" fill="${TEAL_MID}"/>
        <rect x="7" y="38" width="34" height="2" rx="1" fill="${ACCENT}"/>
      </g>
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
    ${markShapes(size, inset)}
  </svg>`;
}

function ogCoverSvg() {
  const W = 1200;
  const H = 630;

  // Simple stylised building skyline along the bottom.
  const buildings = [
    [0, 470, 150, 160, '#0b333c'],
    [150, 420, 120, 210, '#0e3d47'],
    [270, 490, 110, 140, '#0b333c'],
    [380, 380, 150, 250, '#0e3d47'],
    [530, 455, 120, 175, '#0b333c'],
    [650, 410, 140, 220, '#0e3d47'],
    [790, 480, 120, 150, '#0b333c'],
    [910, 400, 140, 230, '#0e3d47'],
    [1050, 460, 150, 170, '#0b333c'],
  ];

  const windows = [];
  for (const [bx, by, bw, bh] of buildings) {
    const cols = Math.floor((bw - 30) / 28);
    const rows = Math.floor((bh - 40) / 34);
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const lit = (r * 5 + c * 3 + bx) % 4 === 0;
        const wx = bx + 18 + c * 28;
        const wy = by + 24 + r * 34;
        windows.push(
          `<rect x="${wx}" y="${wy}" width="14" height="18" rx="3" fill="${lit ? '#ffd08a' : '#16505b'}" opacity="${lit ? 0.55 : 0.75}"/>`,
        );
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${TEAL_DARK}"/>
      <stop offset="0.6" stop-color="${TEAL}"/>
      <stop offset="1" stop-color="#124b56"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.86" cy="0.16" r="0.55">
      <stop offset="0" stop-color="${ACCENT}" stop-opacity="0.42"/>
      <stop offset="1" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.08" cy="0.95" r="0.5">
      <stop offset="0" stop-color="#2a8a8f" stop-opacity="0.33"/>
      <stop offset="1" stop-color="#2a8a8f" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${TEAL_DARK}" stop-opacity="0.1"/>
      <stop offset="1" stop-color="${TEAL_DARK}" stop-opacity="0.85"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <!-- skyline -->
  <g opacity="0.92">
    ${buildings.map(([x, y, w, h, fill]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`).join('')}
    ${windows.join('')}
  </g>
  <rect y="500" width="${W}" height="130" fill="url(#fade)"/>
  <rect y="620" width="${W}" height="10" fill="${ACCENT}"/>

  <!-- brand lockup -->
  <g transform="translate(84 84)">
    <g transform="scale(2.15)">
      <rect width="48" height="48" rx="13" fill="${PAPER}" fill-opacity="0.08" stroke="${ACCENT}" stroke-opacity="0.5" stroke-width="1"/>
      <circle cx="36" cy="13" r="4.2" fill="${ACCENT}"/>
      <path d="M8 39V27.5c0-1.4 1.1-2.5 2.5-2.5h5c1.4 0 2.5 1.1 2.5 2.5V39" fill="${CREAM}"/>
      <path d="M19 39V19.5c0-1.4 1.1-2.5 2.5-2.5h9c1.4 0 2.5 1.1 2.5 2.5V39" fill="${PAPER}"/>
      <path d="M34 39V30.5c0-1.4 1.1-2.5 2.5-2.5h3.5c1.1 0 2 .9 2 2V39" fill="${CREAM}"/>
      <rect x="23.5" y="30" width="5" height="9" rx="2.5" fill="${ACCENT}"/>
      <rect x="7" y="39" width="34" height="2" rx="1" fill="${ACCENT}"/>
    </g>
    <text x="132" y="46" font-family="Noto Sans, Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="${ACCENT_LIGHT}">OFFICIAL COMMUNITY WEBSITE</text>
    <text x="132" y="96" font-family="Noto Sans, Segoe UI, Arial, sans-serif" font-size="33" font-weight="600" fill="#e8f1ef" opacity="0.86">Pocket-4 · Sector G7/G8 · Narela</text>
  </g>

  <g transform="translate(84 296)">
    <text x="0" y="56" font-family="Noto Sans, Segoe UI, Arial, sans-serif" font-size="72" font-weight="800" fill="#ffffff">DDA RWA LIG Narela</text>
    <text x="0" y="116" font-family="Noto Sans, Segoe UI, Arial, sans-serif" font-size="36" font-weight="600" fill="${ACCENT_LIGHT}">Residents' Welfare Association</text>
  </g>

  <!-- feature chips -->
  <g transform="translate(84 470)" font-family="Noto Sans, Segoe UI, Arial, sans-serif" font-size="23" font-weight="700">
    <g>
      <rect x="0" y="0" width="176" height="52" rx="26" fill="${PAPER}" fill-opacity="0.12" stroke="${ACCENT}" stroke-opacity="0.45"/>
      <text x="88" y="34" text-anchor="middle" fill="${CREAM}">Notices</text>
    </g>
    <g transform="translate(192 0)">
      <rect x="0" y="0" width="176" height="52" rx="26" fill="${PAPER}" fill-opacity="0.12" stroke="${ACCENT}" stroke-opacity="0.45"/>
      <text x="88" y="34" text-anchor="middle" fill="${CREAM}">Minutes</text>
    </g>
    <g transform="translate(384 0)">
      <rect x="0" y="0" width="248" height="52" rx="26" fill="${ACCENT}"/>
      <text x="124" y="34" text-anchor="middle" fill="${TEAL_DARK}">Emergency: 112</text>
    </g>
  </g>

  <text x="1116" y="588" text-anchor="end" font-family="Noto Sans, Segoe UI, Arial, sans-serif" font-size="19" font-weight="600" fill="#ffffff" opacity="0.62">Narela, Delhi 110040</text>
</svg>`;
}

const manifest = {
  name: 'DDA RWA LIG Narela',
  short_name: 'DDA RWA LIG',
  description:
    "Community website of the Residents' Welfare Association, DDA LIG Flats, Pocket-4, Sector G7/G8, Narela, Delhi 110040.",
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#f8f4eb',
  theme_color: '#0d3c46',
  lang: 'en-IN',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

const outputs = [
  {
    name: 'public/og-cover.png',
    svg: ogCoverSvg(),
    width: 1200,
    height: 630,
  },
  {
    name: 'public/favicon-32.png',
    svg: logoSvg(64, { inset: 0.04 }),
    width: 32,
    height: 32,
  },
  {
    name: 'public/apple-touch-icon.png',
    svg: logoSvg(180, { fullBleed: true }),
    width: 180,
    height: 180,
  },
  {
    name: 'public/icon-192.png',
    svg: logoSvg(192, { fullBleed: true }),
    width: 192,
    height: 192,
  },
  {
    name: 'public/icon-512.png',
    svg: logoSvg(512, { fullBleed: true }),
    width: 512,
    height: 512,
  },
];

for (const asset of outputs) {
  const buffer = Buffer.from(asset.svg);
  const png = await sharp(buffer, { density: 384 })
    .resize(asset.width, asset.height)
    .png({ compressionLevel: 9 })
    .toBuffer();
  await writeFile(path.join(root, asset.name), png);
  console.log(`Wrote ${asset.name} (${asset.width}x${asset.height}, ${(png.length / 1024).toFixed(1)} kB)`);
}

await writeFile(path.join(publicDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log('Wrote public/site.webmanifest');
