// Generates the 8 original illustrated placeholder SVGs used by the gallery.
// They are flat vector drawings (not photographs) and should be replaced by
// real, consented RWA photographs before launch.
//
// Usage: node scripts/make-gallery-art.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'gallery');
const W = 800;
const H = 600;

const C = {
  teal950: '#08252c',
  teal900: '#0d3c46',
  teal800: '#10505c',
  teal700: '#166a73',
  teal600: '#2a8a8f',
  teal500: '#3aa0a0',
  teal100: '#d9eeec',
  teal50: '#edf7f5',
  cream: '#f8f4eb',
  paper: '#fffdf9',
  creamDeep: '#e9dfcd',
  sand: '#e4cfa8',
  accent: '#f09a2a',
  accentLight: '#ffd08a',
  accentDeep: '#c9770f',
  accentSoft: '#ffe6c4',
  red: '#cf463c',
  green: '#2f8a5e',
  greenDark: '#1f6a48',
  greenLight: '#7cc59a',
  greenPale: '#bfe3c9',
  blue: '#4c6fbd',
  navy: '#243a6b',
  pink: '#e98b8b',
  wood: '#9a6238',
  woodDark: '#6f4526',
  skin1: '#f2c9a3',
  skin2: '#cf9668',
  skin3: '#9c6a45',
  hair: '#2b2320',
  grey: '#9aa7a5',
};

const wrap = (defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">\n<defs>\n${defs}\n</defs>\n${body}\n</svg>\n`;

const linear = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map(([offset, color, opacity = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`)
    .join('')}</linearGradient>`;

const radial = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops
    .map(([offset, color, opacity = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`)
    .join('')}</radialGradient>`;

const stars = (count, seed = 7, maxY = 330) => {
  let out = '';
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < count; i += 1) {
    const x = 20 + rnd() * (W - 40);
    const y = 20 + rnd() * maxY;
    const r = 1 + rnd() * 2.2;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.35 + rnd() * 0.5).toFixed(2)}"/>`;
  }
  return out;
};

const cloud = (x, y, scale = 1, fill = '#ffffff', opacity = 0.9) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" opacity="${opacity}"><ellipse cx="0" cy="0" rx="46" ry="20"/><circle cx="-20" cy="-10" r="20"/><circle cx="8" cy="-18" r="24"/><circle cx="32" cy="-4" r="16"/></g>`;

const tree = (x, y, scale = 1, dark = C.greenDark, mid = C.green, light = C.greenLight) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="-9" y="-70" width="18" height="80" rx="7" fill="${C.woodDark}"/>
    <path d="M0 -60 L-22 -78 M0 -76 L20 -92" stroke="${C.woodDark}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="-26" cy="-112" r="34" fill="${dark}"/>
    <circle cx="26" cy="-116" r="36" fill="${dark}"/>
    <circle cx="0" cy="-148" r="42" fill="${dark}"/>
    <circle cx="-12" cy="-124" r="30" fill="${mid}"/>
    <circle cx="22" cy="-134" r="28" fill="${mid}"/>
    <circle cx="0" cy="-158" r="28" fill="${mid}"/>
    <circle cx="-8" cy="-166" r="16" fill="${light}" opacity="0.85"/>
    <circle cx="22" cy="-148" r="13" fill="${light}" opacity="0.7"/>
  </g>`;

const bush = (x, y, scale = 1, fill = C.green) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}"><ellipse cx="0" cy="0" rx="34" ry="22"/><circle cx="-20" cy="-10" r="18"/><circle cx="14" cy="-14" r="20"/></g>`;

const flower = (x, y, color = C.accent, r = 5) =>
  `<g transform="translate(${x} ${y})"><circle cx="0" cy="${-r}" r="${r}" fill="${color}"/><circle cx="${r}" cy="0" r="${r}" fill="${color}"/><circle cx="0" cy="${r}" r="${r}" fill="${color}"/><circle cx="${-r}" cy="0" r="${r}" fill="${color}"/><circle cx="0" cy="0" r="${r * 0.8}" fill="#fff3c4"/></g>`;

const person = (x, y, scale, { skin = C.skin2, hair = C.hair, shirt = C.teal700, flip = false, back = false } = {}) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})">
    <path d="M-26 86 Q-26 30 0 30 Q26 30 26 86 Z" fill="${shirt}"/>
    <circle cx="0" cy="6" r="22" fill="${skin}"/>
    ${back ? '' : `<circle cx="-7" cy="2" r="2.4" fill="${C.hair}"/><circle cx="7" cy="2" r="2.4" fill="${C.hair}"/><path d="M-6 12 Q0 17 6 12" stroke="${C.hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
    <path d="M-22 -2 Q-22 -26 0 -26 Q22 -26 22 -2 Q14 -12 0 -11 Q-14 -12 -22 -2 Z" fill="${hair}"/>
  </g>`;

/* ------------------------------------------------------------------ */
/* 1. Diwali Milan                                                     */
/* ------------------------------------------------------------------ */
function diwali() {
  const defs = [
    linear('dl-sky', [[0, '#092830'], [0.6, '#10505c'], [1, '#1b6b72']]),
    radial('dl-flame', [[0, '#fff6cf', 1], [0.4, '#ffd166', 0.85], [1, '#f09a2a', 0]]),
    radial('dl-floor', [[0, '#f09a2a', 0.35], [1, '#f09a2a', 0]]),
  ].join('\n');

  let garland = '';
  for (let i = 0; i <= 24; i += 1) {
    const t = i / 24;
    const x = 40 + t * 720;
    const y = 28 + Math.sin(t * Math.PI) * 118;
    garland += `<circle cx="${x.toFixed(1)}" cy="${(y + (i % 2 ? 9 : -2)).toFixed(1)}" r="${i % 2 ? 8 : 6.5}" fill="${i % 3 === 0 ? C.accentDeep : C.accent}"/>`;
  }
  garland += `<path d="M40 22 Q400 190 760 22" stroke="${C.accentDeep}" stroke-width="3" fill="none" opacity="0.6"/>`;

  const diya = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="8" rx="150" ry="58" fill="url(#dl-floor)"/>
      <ellipse cx="0" cy="14" rx="64" ry="13" fill="#06191e" opacity="0.5"/>
      <path d="M-56 0 Q-54 34 0 36 Q54 34 56 0 Q28 12 0 12 Q-28 12 -56 0 Z" fill="#b5622a"/>
      <path d="M-56 0 Q-28 12 0 12 Q28 12 56 0 Q40 -10 0 -10 Q-40 -10 -56 0 Z" fill="#d9843c"/>
      <path d="M-52 4 Q-26 14 0 14 Q26 14 52 4" stroke="${C.accentLight}" stroke-width="2.5" fill="none" opacity="0.55"/>
      <circle cx="0" cy="-22" r="34" fill="url(#dl-flame)"/>
      <path d="M0 -56 Q17 -32 11 -17 Q6 -7 0 -7 Q-6 -7 -11 -17 Q-17 -32 0 -56 Z" fill="#ffb23e"/>
      <path d="M0 -42 Q8 -28 5 -18 Q3 -12 0 -12 Q-3 -12 -5 -18 Q-8 -28 0 -42 Z" fill="#fff2b8"/>
    </g>`;

  const body = `
  <rect width="${W}" height="${H}" fill="url(#dl-sky)"/>
  ${stars(34, 11, 280)}
  <circle cx="665" cy="92" r="46" fill="#ffe7b8" opacity="0.16"/>
  <circle cx="665" cy="92" r="26" fill="#ffe7b8" opacity="0.85"/>
  ${garland}
  <path d="M0 430 Q200 398 400 420 Q600 442 800 408 L800 600 L0 600 Z" fill="#0b3139"/>
  <path d="M0 462 Q220 436 420 458 Q620 478 800 446 L800 600 L0 600 Z" fill="#0e3a43"/>
  <!-- rangoli -->
  <g transform="translate(400 512)">
    <circle r="118" fill="#0b3139" opacity="0.6"/>
    ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="0" cy="-70" rx="15" ry="34" fill="${i % 2 ? C.accent : '#e2653f'}" opacity="0.85" transform="rotate(${i * 30})"/>`).join('')}
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="0" cy="-46" r="6" fill="${C.accentLight}" transform="rotate(${i * 30 + 15})"/>`).join('')}
    <circle r="30" fill="${C.accent}" opacity="0.9"/>
    <circle r="18" fill="#fff3d1"/>
    <circle r="8" fill="${C.red}"/>
  </g>
  ${diya(150, 500, 0.78)}
  ${diya(650, 520, 0.7)}
  ${diya(285, 552, 0.92)}
  ${diya(525, 560, 0.88)}
  ${diya(400, 420, 0.62)}
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 2. Republic Day                                                     */
/* ------------------------------------------------------------------ */
function republicDay() {
  const defs = [
    linear('rd-sky', [[0, '#bfe6ea'], [0.62, '#e9f5f1'], [1, '#f8f4eb']]),
    linear('rd-ground', [[0, '#6db491'], [1, '#3f8f6c']]),
  ].join('\n');

  const people = [
    [520, 500, 0.62, C.accent, C.skin2, true],
    [585, 505, 0.68, C.teal700, C.skin1],
    [655, 500, 0.6, C.red, C.skin3, true],
    [712, 508, 0.64, C.blue, C.skin2],
  ]
    .map(([x, y, s, shirt, skin, flip]) => person(x, y, s, { shirt, skin, flip, bottom: C.teal900 }))
    .join('');

  const body = `
  <rect width="${W}" height="${H}" fill="url(#rd-sky)"/>
  <circle cx="648" cy="118" r="74" fill="#ffe2ad" opacity="0.5"/>
  <circle cx="648" cy="118" r="44" fill="#ffd08a"/>
  ${cloud(140, 110, 1.1, '#ffffff', 0.85)}
  ${cloud(470, 70, 0.7, '#ffffff', 0.7)}
  ${cloud(700, 210, 0.8, '#ffffff', 0.6)}
  <!-- flag pole -->
  <rect x="214" y="86" width="10" height="430" rx="5" fill="#c9d4d2"/>
  <rect x="211" y="86" width="16" height="14" rx="7" fill="${C.accent}"/>
  <circle cx="219" cy="80" r="8" fill="${C.accentDeep}"/>
  <!-- tricolour -->
  <g>
    <path d="M224 104 C 300 76, 372 132, 492 100 L 492 142 C 372 174, 300 118, 224 146 Z" fill="#f28b30"/>
    <path d="M224 146 C 300 118, 372 174, 492 142 L 492 184 C 372 216, 300 160, 224 188 Z" fill="#ffffff"/>
    <path d="M224 188 C 300 160, 372 216, 492 184 L 492 226 C 372 258, 300 202, 224 230 Z" fill="#2f8a5e"/>
    <g transform="translate(356 166)" stroke="#243a6b" fill="none">
      <circle r="21" stroke-width="2.6"/>
      <circle r="4" fill="#243a6b" stroke="none"/>
      ${Array.from({ length: 24 }, (_, i) => `<line x1="0" y1="0" x2="0" y2="-20" stroke-width="1.3" transform="rotate(${i * 15})"/>`).join('')}
    </g>
    <path d="M224 104 C 300 76, 372 132, 492 100" stroke="#ffffff" stroke-opacity="0.25" stroke-width="4" fill="none"/>
  </g>
  <!-- park -->
  <path d="M0 440 Q180 402 380 430 Q590 458 800 418 L800 600 L0 600 Z" fill="url(#rd-ground)"/>
  <path d="M0 510 Q240 480 480 510 Q660 532 800 508 L800 600 L0 600 Z" fill="#2f7f5f" opacity="0.6"/>
  <path d="M300 600 Q330 520 420 470 Q440 462 452 470 Q410 512 410 600 Z" fill="${C.sand}"/>
  ${tree(92, 482, 1.05)}
  ${tree(736, 480, 0.9, C.greenDark, C.green, C.greenLight)}
  ${tree(620, 500, 0.62, C.greenDark, C.green, C.greenLight)}
  ${bush(180, 492, 0.9, C.greenDark)}
  ${bush(560, 500, 0.8, C.green)}
  <g transform="translate(420 448)"><rect x="-8" y="-58" width="16" height="64" rx="6" fill="${C.woodDark}"/><ellipse cx="0" cy="6" rx="40" ry="9" fill="#1f6a48" opacity="0.35"/></g>
  ${people}
  <g transform="translate(560 452)"><rect x="-2" y="-52" width="4" height="56" fill="${C.woodDark}"/><path d="M2 -50 L26 -44 L2 -36 Z" fill="#f28b30"/></g>
  ${flower(120, 540, C.accent)}
  ${flower(148, 556, '#ffffff')}
  ${flower(660, 560, C.accent)}
  ${flower(690, 545, C.pink)}
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 3. Health Camp                                                      */
/* ------------------------------------------------------------------ */
function healthCamp() {
  const defs = linear('hc-bg', [[0, '#fbf7ef'], [1, '#eef7f3']]);
  const body = `
  <rect width="${W}" height="${H}" fill="url(#hc-bg)"/>
  <rect y="470" width="${W}" height="130" fill="#d9eeec"/>
  <circle cx="690" cy="96" r="120" fill="${C.accentSoft}" opacity="0.55"/>
  <circle cx="690" cy="96" r="74" fill="#ffe6c4" opacity="0.8"/>
  <!-- canopy -->
  <g>
    <rect x="86" y="188" width="12" height="320" rx="6" fill="#c8d3d1"/>
    <rect x="462" y="188" width="12" height="320" rx="6" fill="#c8d3d1"/>
    <path d="M58 190 L500 190 L474 130 L84 130 Z" fill="${C.accent}"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${84 + i * 65} 130 L${112 + i * 65} 130 L${104 + i * 65} 190 L${76 + i * 65} 190 Z" fill="#fff3df" opacity="0.92"/>`).join('')}
    <rect x="58" y="190" width="442" height="22" rx="11" fill="${C.accentDeep}"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${74 + i * 51}" cy="213" r="17" fill="${i % 2 ? '#fff3df' : C.accentDeep}"/>`).join('')}
    <path d="M40 230 L40 252 L518 252 L518 230 Z" fill="none"/>
    <rect x="40" y="232" width="16" height="16" rx="4" fill="${C.accentDeep}"/>
    <rect x="498" y="232" width="16" height="16" rx="4" fill="${C.accentDeep}"/>
  </g>
  <!-- doctor behind desk -->
  <g transform="translate(300 330)">
    <path d="M-58 160 Q-58 68 0 68 Q58 68 58 160 Z" fill="#ffffff" stroke="#d6e2df" stroke-width="2"/>
    <path d="M-22 68 L0 110 L22 68 Z" fill="${C.teal700}"/>
    <path d="M-58 150 Q-80 120 -72 96" stroke="#ffffff" stroke-width="20" stroke-linecap="round" fill="none" stroke-opacity="0"/>
    <circle cx="0" cy="30" r="38" fill="${C.skin1}"/>
    <path d="M-38 22 Q-38 -14 0 -14 Q38 -14 38 22 Q24 4 0 6 Q-24 4 -38 22 Z" fill="${C.hair}"/>
    <circle cx="-13" cy="30" r="3.6" fill="${C.hair}"/>
    <circle cx="13" cy="30" r="3.6" fill="${C.hair}"/>
    <path d="M-11 46 Q0 54 11 46" stroke="${C.hair}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="140" r="11" fill="${C.teal100}" stroke="${C.teal700}" stroke-width="3"/>
    <path d="M0 70 L0 98" stroke="${C.teal700}" stroke-width="5"/>
    <circle cx="0" cy="106" r="9" fill="${C.teal700}"/>
  </g>
  <!-- desk -->
  <rect x="150" y="452" width="420" height="24" rx="10" fill="${C.teal800}"/>
  <rect x="176" y="476" width="368" height="94" rx="10" fill="${C.teal700}"/>
  <rect x="176" y="498" width="368" height="26" fill="#ffffff" opacity="0.92"/>
  <path d="M336 511 h14 v-8 h12 v16 h-12 v8 h-14 z" fill="${C.red}" transform="translate(4 0)"/>
  <rect x="392" y="505" width="110" height="12" rx="6" fill="${C.teal100}"/>
  <!-- resident seated -->
  <g transform="translate(628 430)">
    <rect x="-40" y="60" width="80" height="16" rx="8" fill="${C.woodDark}"/>
    <rect x="-34" y="76" width="12" height="70" rx="5" fill="${C.woodDark}"/>
    <rect x="22" y="76" width="12" height="70" rx="5" fill="${C.woodDark}"/>
    <path d="M-34 66 Q-42 10 0 6 Q44 8 40 66 Z" fill="${C.blue}"/>
    <circle cx="4" cy="-22" r="30" fill="${C.skin2}"/>
    <path d="M-26 -26 Q-24 -58 6 -56 Q38 -54 34 -20 Q20 -40 0 -38 Q-16 -38 -26 -26 Z" fill="${C.hair}"/>
    <circle cx="-7" cy="-18" r="3" fill="${C.hair}"/>
    <circle cx="14" cy="-18" r="3" fill="${C.hair}"/>
    <path d="M-3 -6 Q5 -1 13 -6" stroke="${C.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </g>
  <!-- foreground medical props -->
  <g transform="translate(116 520)">
    <rect x="-52" y="-52" width="104" height="86" rx="16" fill="#ffffff" stroke="#cfdedb" stroke-width="3"/>
    <rect x="-46" y="-58" width="92" height="18" rx="8" fill="${C.teal700}"/>
    <rect x="-11" y="-36" width="22" height="56" rx="4" fill="${C.red}" transform="translate(0 -58)"/>
    <rect x="-28" y="-19" width="56" height="22" rx="4" fill="${C.red}" transform="translate(0 -58)"/>
  </g>
  <!-- stethoscope on desk -->
  <g transform="translate(232 420)" fill="none" stroke-linecap="round">
    <path d="M-36 -24 Q-40 26 0 30 Q40 26 36 -24" stroke="${C.teal700}" stroke-width="6"/>
    <circle cx="-36" cy="-28" r="6" fill="${C.teal700}"/>
    <circle cx="36" cy="-28" r="6" fill="${C.teal700}"/>
    <path d="M0 30 L0 54" stroke="${C.teal700}" stroke-width="6"/>
    <circle cx="0" cy="64" r="14" fill="${C.teal100}" stroke="${C.teal700}" stroke-width="6"/>
  </g>
  <!-- heart balloon -->
  <g transform="translate(706 304)">
    <path d="M0 26 C-46 -6 -34 -48 -8 -40 C-2 -38 0 -32 0 -28 C0 -32 2 -38 8 -40 C34 -48 46 -6 0 26 Z" fill="${C.red}" opacity="0.92"/>
    <path d="M0 26 Q6 58 -8 86" stroke="${C.red}" stroke-width="3" fill="none" opacity="0.6"/>
  </g>
  ${flower(736, 566, C.accent)}
  ${flower(760, 540, C.pink)}
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 4. General Body Meeting                                             */
/* ------------------------------------------------------------------ */
function generalBody() {
  const defs = [
    linear('gb-wall', [[0, '#fbf7ef'], [1, '#f1e8d8']]),
    linear('gb-screen', [[0, '#ffffff'], [1, '#eaf4f2']]),
  ].join('\n');

  // audience from back: three rows
  const shirtColors = [C.teal700, C.blue, C.accent, C.red, C.green, C.teal600, '#8d6bb0', '#c98a4b', C.teal800, C.pink];
  const rows = [
    { y: 548, xs: [105, 215, 325, 435, 545, 655], scale: 1.02, tone: 0.82 },
    { y: 478, xs: [150, 262, 374, 486, 598], scale: 0.88, tone: 1 },
  ];
  let audience = '';
  rows.forEach((row, ri) => {
    row.xs.forEach((x, i) => {
      const shirt = shirtColors[(i + ri * 3) % shirtColors.length];
      const skin = [C.skin2, C.skin3, C.skin1][(i + ri) % 3];
      audience += `<g opacity="${row.tone}">${person(x, row.y, row.scale, { shirt, skin, back: true, bottom: C.teal900 })}</g>`;
    });
  });

  const body = `
  <rect width="${W}" height="${H}" fill="url(#gb-wall)"/>
  <!-- wall panel / stage backdrop -->
  <rect x="0" y="330" width="${W}" height="270" fill="#e7d9c2"/>
  <rect x="0" y="330" width="${W}" height="18" fill="#d9c8ad"/>
  <rect x="0" y="356" width="${W}" height="244" fill="#efe3cf"/>
  <!-- pendant lamps -->
  ${[180, 400, 620].map((x) => `<g><line x1="${x}" y1="0" x2="${x}" y2="46" stroke="${C.woodDark}" stroke-width="3"/><path d="M${x - 34} 74 Q${x} 34 ${x + 34} 74 Z" fill="${C.teal800}"/><ellipse cx="${x}" cy="74" rx="34" ry="7" fill="${C.accentLight}"/><ellipse cx="${x}" cy="88" rx="52" ry="14" fill="${C.accentLight}" opacity="0.22"/></g>`).join('')}
  <!-- projection screen -->
  <g>
    <rect x="58" y="92" width="360" height="226" rx="10" fill="${C.teal900}"/>
    <rect x="68" y="102" width="340" height="206" rx="4" fill="url(#gb-screen)"/>
    <rect x="68" y="102" width="340" height="44" rx="4" fill="${C.teal700}"/>
    <rect x="90" y="116" width="150" height="16" rx="8" fill="#ffffff" opacity="0.9"/>
    <rect x="252" y="116" width="52" height="16" rx="8" fill="${C.accent}"/>
    <rect x="90" y="172" width="210" height="12" rx="6" fill="${C.teal700}" opacity="0.75"/>
    <rect x="90" y="198" width="280" height="10" rx="5" fill="${C.teal700}" opacity="0.28"/>
    <rect x="90" y="218" width="250" height="10" rx="5" fill="${C.teal700}" opacity="0.28"/>
    <rect x="90" y="238" width="270" height="10" rx="5" fill="${C.teal700}" opacity="0.28"/>
    <!-- bar chart -->
    <rect x="90" y="268" width="34" height="26" rx="4" fill="${C.accent}"/>
    <rect x="132" y="258" width="34" height="36" rx="4" fill="${C.teal600}"/>
    <rect x="174" y="250" width="34" height="44" rx="4" fill="${C.teal800}"/>
    <rect x="216" y="264" width="34" height="30" rx="4" fill="${C.accentLight}"/>
    <rect x="258" y="254" width="34" height="40" rx="4" fill="${C.teal600}"/>
    <rect x="66" y="318" width="344" height="8" rx="4" fill="#b9c9c5"/>
  </g>
  <!-- speaker at podium -->
  <g transform="translate(600 300)">
    <ellipse cx="0" cy="188" rx="120" ry="20" fill="${C.teal900}" opacity="0.14"/>
    <path d="M-38 180 L-26 100 L26 100 L38 180 Z" fill="${C.wood}"/>
    <rect x="-34" y="84" width="68" height="20" rx="6" fill="${C.woodDark}"/>
    <rect x="-16" y="38" width="32" height="50" rx="12" fill="${C.skin3}"/>
    <circle cx="0" cy="8" r="28" fill="${C.skin3}"/>
    <path d="M-27 4 Q-26 -28 0 -28 Q26 -28 27 4 Q16 -12 0 -12 Q-16 -12 -27 4 Z" fill="${C.hair}"/>
    <path d="M-48 86 Q-44 40 -6 38 Q40 40 44 86 Z" fill="${C.teal700}"/>
    <path d="M-40 70 Q-80 42 -84 8" stroke="${C.teal700}" stroke-width="20" stroke-linecap="round" fill="none"/>
    <circle cx="-86" cy="4" r="11" fill="${C.skin3}"/>
    <rect x="-120" y="-8" width="44" height="6" rx="3" fill="${C.accentDeep}" transform="rotate(-30 -98 -5)"/>
  </g>
  <!-- mic on podium -->
  <path d="M576 382 Q566 352 552 340" stroke="${C.teal900}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="548" cy="336" r="9" fill="${C.teal900}"/>
  <!-- audience -->
  <g>${audience}</g>
  <!-- clock -->
  <g transform="translate(718 76)">
    <circle r="34" fill="#ffffff" stroke="${C.teal800}" stroke-width="6"/>
    <line x1="0" y1="0" x2="0" y2="-18" stroke="${C.teal900}" stroke-width="4" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="13" y2="8" stroke="${C.accentDeep}" stroke-width="4" stroke-linecap="round"/>
    <circle r="4" fill="${C.teal900}"/>
  </g>
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 5. Committee Meeting                                                */
/* ------------------------------------------------------------------ */
function committeeMeeting() {
  const defs = linear('cm-wall', [[0, '#eef7f5'], [1, '#f8f4eb']]);
  const paperSheet = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
      <rect x="-46" y="-32" width="92" height="64" rx="6" fill="${C.paper}" stroke="#e2d8c6" stroke-width="1.5" transform="rotate(-4)"/>
      <rect x="-38" y="-24" width="98" height="68" rx="6" fill="#ffffff" stroke="#e2d8c6" stroke-width="1.5" transform="rotate(3)"/>
      <rect x="-26" y="-16" width="52" height="7" rx="3.5" fill="${C.teal700}" opacity="0.75" transform="rotate(3)"/>
      <rect x="-26" y="-3" width="70" height="4.5" rx="2.2" fill="#b9c9c5" transform="rotate(3)"/>
      <rect x="-26" y="7" width="60" height="4.5" rx="2.2" fill="#b9c9c5" transform="rotate(3)"/>
      <rect x="-26" y="17" width="40" height="4.5" rx="2.2" fill="${C.accent}" transform="rotate(3)"/>
    </g>`;

  const seatTop = (x, y, s, shirt, skin, hair = C.hair) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-54 92 Q-54 34 0 34 Q54 34 54 92 Z" fill="${shirt}"/>
      <path d="M-24 46 Q0 66 24 46" stroke="${C.teal900}" stroke-opacity="0.15" stroke-width="4" fill="none"/>
      <circle cx="0" cy="4" r="31" fill="${skin}"/>
      <path d="M-31 0 Q-30 -34 0 -34 Q30 -34 31 0 Q20 -16 0 -16 Q-20 -16 -31 0 Z" fill="${hair}"/>
      <circle cx="-10" cy="2" r="3.2" fill="${C.hair}"/>
      <circle cx="10" cy="2" r="3.2" fill="${C.hair}"/>
      <path d="M-8 15 Q0 21 8 15" stroke="${C.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>`;

  const body = `
  <rect width="${W}" height="${H}" fill="url(#cm-wall)"/>
  <rect y="470" width="${W}" height="130" fill="#e6d8c2"/>
  <ellipse cx="400" cy="470" rx="330" ry="40" fill="${C.teal900}" opacity="0.1"/>
  <!-- wall art / window -->
  <rect x="56" y="58" width="150" height="120" rx="14" fill="#ffffff" stroke="#dbe7e4" stroke-width="4"/>
  <rect x="70" y="72" width="122" height="70" rx="6" fill="${C.teal100}"/>
  <circle cx="160" cy="92" r="14" fill="${C.accentLight}"/>
  <path d="M70 142 Q110 108 142 128 Q168 112 192 132 L192 142 Z" fill="${C.teal600}" opacity="0.8"/>
  <rect x="94" y="156" width="74" height="8" rx="4" fill="${C.teal700}" opacity="0.35"/>
  <!-- clock -->
  <g transform="translate(716 82)">
    <circle r="36" fill="#ffffff" stroke="${C.teal800}" stroke-width="6"/>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="0" cy="-27" r="2" fill="${C.teal700}" transform="rotate(${i * 30})"/>`).join('')}
    <line x1="0" y1="0" x2="-14" y2="-10" stroke="${C.teal900}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="15" y2="-8" stroke="${C.accentDeep}" stroke-width="4.5" stroke-linecap="round"/>
    <circle r="4.5" fill="${C.teal900}"/>
  </g>
  <!-- whiteboard with notes -->
  <g transform="translate(470 56)">
    <rect x="0" y="0" width="190" height="118" rx="12" fill="#ffffff" stroke="${C.teal800}" stroke-width="5"/>
    <rect x="22" y="24" width="70" height="10" rx="5" fill="${C.accent}"/>
    <rect x="22" y="48" width="140" height="7" rx="3.5" fill="#b9c9c5"/>
    <rect x="22" y="66" width="118" height="7" rx="3.5" fill="#b9c9c5"/>
    <rect x="22" y="84" width="84" height="7" rx="3.5" fill="#b9c9c5"/>
    <path d="M120 30 l8 9 l16 -18" stroke="${C.green}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="136" y="76" width="34" height="26" rx="4" fill="${C.accentSoft}"/>
  </g>
  <!-- back row members -->
  ${seatTop(238, 262, 1.05, C.blue, C.skin1)}
  ${seatTop(400, 236, 1.1, C.teal700, C.skin2, '#1d1a18')}
  ${seatTop(562, 262, 1.05, C.red, C.skin3)}
  <!-- table -->
  <ellipse cx="400" cy="392" rx="300" ry="92" fill="#0b3139" opacity="0.22"/>
  <ellipse cx="400" cy="378" rx="300" ry="90" fill="${C.woodDark}"/>
  <ellipse cx="400" cy="368" rx="290" ry="82" fill="#b37a4b"/>
  <ellipse cx="400" cy="368" rx="290" ry="82" fill="none" stroke="#d6a274" stroke-width="4" opacity="0.55"/>
  <ellipse cx="400" cy="372" rx="220" ry="58" fill="#a46c40" opacity="0.55"/>
  <!-- table items -->
  ${paperSheet(238, 372, -8)}
  ${paperSheet(400, 384, 4)}
  ${paperSheet(560, 368, 12)}
  <!-- laptop / file -->
  <g transform="translate(492 340) rotate(8)">
    <rect x="-38" y="-24" width="76" height="46" rx="6" fill="${C.teal900}"/>
    <rect x="-32" y="-18" width="64" height="34" rx="3" fill="${C.teal100}"/>
    <rect x="-38" y="22" width="76" height="7" rx="3.5" fill="#08252c"/>
  </g>
  <!-- table lamp -->
  <g transform="translate(400 352)">
    <ellipse cx="0" cy="34" rx="42" ry="10" fill="${C.teal900}" opacity="0.25"/>
    <rect x="-5" y="-6" width="10" height="34" rx="4" fill="${C.accentDeep}"/>
    <ellipse cx="0" cy="28" rx="26" ry="8" fill="${C.accentDeep}"/>
    <path d="M-30 -6 L-16 -50 L16 -50 L30 -6 Z" fill="${C.accent}"/>
    <ellipse cx="0" cy="-6" rx="30" ry="8" fill="${C.accentLight}"/>
    <ellipse cx="0" cy="18" rx="92" ry="34" fill="${C.accentLight}" opacity="0.25"/>
  </g>
  <!-- glasses of water -->
  <g transform="translate(320 330)">
    <path d="M-10 -22 L10 -22 L7 14 Q0 20 -7 14 Z" fill="#cdebe8" opacity="0.85"/>
    <path d="M-8 -6 L8 -6 L6.5 12 Q0 17 -6.5 12 Z" fill="${C.teal500}" opacity="0.7"/>
  </g>
  <g transform="translate(620 356)">
    <path d="M-10 -22 L10 -22 L7 14 Q0 20 -7 14 Z" fill="#cdebe8" opacity="0.85"/>
    <path d="M-8 -8 L8 -8 L6.5 12 Q0 17 -6.5 12 Z" fill="${C.teal500}" opacity="0.7"/>
  </g>
  <!-- front row members (backs to viewer) -->
  ${seatTop(168, 452, 1.2, C.green, C.skin2, '#2b2320')}
  ${seatTop(632, 452, 1.2, C.accent, C.skin1, '#3b2b22')}
  <!-- front shoulders overlap table edge -->
  <rect x="96" y="548" width="150" height="52" fill="${C.green}"/>
  <rect x="554" y="548" width="160" height="52" fill="${C.accent}"/>
  <!-- notepad + pen near front -->
  ${paperSheet(108, 520, 6)}
  ${paperSheet(694, 524, -7)}
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 6. Park Rejuvenation                                                */
/* ------------------------------------------------------------------ */
function parkRejuvenation() {
  const defs = [
    linear('pk-sky', [[0, '#bfe6ea'], [0.65, '#eaf6f1'], [1, '#faf5e9']]),
    linear('pk-lawn', [[0, '#8ecfa9'], [1, '#4ea07c']]),
    linear('pk-path', [[0, '#f1e3c8'], [1, '#dcc59c']]),
  ].join('\n');

  const bench = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-84" y="-38" width="168" height="16" rx="8" fill="${C.wood}"/>
      <rect x="-84" y="-16" width="168" height="16" rx="8" fill="${C.wood}"/>
      <rect x="-92" y="8" width="184" height="18" rx="9" fill="#b37a4b"/>
      <rect x="-72" y="24" width="14" height="42" rx="5" fill="${C.teal900}"/>
      <rect x="58" y="24" width="14" height="42" rx="5" fill="${C.teal900}"/>
      <path d="M-90 -10 Q-108 -16 -108 6" stroke="${C.teal900}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M90 -10 Q108 -16 108 6" stroke="${C.teal900}" stroke-width="10" fill="none" stroke-linecap="round"/>
    </g>`;

  const body = `
  <rect width="${W}" height="${H}" fill="url(#pk-sky)"/>
  <circle cx="656" cy="106" r="86" fill="#ffe2ad" opacity="0.55"/>
  <circle cx="656" cy="106" r="52" fill="#ffd08a"/>
  ${cloud(170, 96, 1.15, '#ffffff', 0.9)}
  ${cloud(428, 66, 0.7, '#ffffff', 0.75)}
  <!-- distant skyline / trees -->
  <path d="M0 360 Q120 330 240 356 Q380 386 520 350 Q660 320 800 352 L800 430 L0 430 Z" fill="#a9dcc4"/>
  <!-- lawn -->
  <path d="M0 392 Q200 360 420 388 Q620 414 800 380 L800 600 L0 600 Z" fill="url(#pk-lawn)"/>
  <path d="M0 540 Q220 502 460 530 Q650 552 800 524 L800 600 L0 600 Z" fill="#3f9070" opacity="0.55"/>
  <!-- winding path -->
  <path d="M322 600 Q350 520 470 478 Q560 446 600 410 Q520 462 452 492 Q390 522 420 600 Z" fill="url(#pk-path)"/>
  <path d="M342 600 Q366 528 468 488" stroke="#ffffff" stroke-width="3" opacity="0.45" fill="none" stroke-dasharray="10 12"/>
  <!-- trees -->
  ${tree(108, 462, 1.3)}
  ${tree(258, 442, 0.95, C.greenDark, C.green, C.greenLight)}
  ${tree(706, 452, 1.22, C.greenDark, C.green, C.greenLight)}
  ${tree(590, 430, 0.72, C.greenDark, C.green, C.greenLight)}
  <!-- lamp post -->
  <g transform="translate(478 434)">
    <rect x="-5" y="-150" width="10" height="152" rx="5" fill="${C.teal900}"/>
    <path d="M0 -150 Q0 -176 26 -176" stroke="${C.teal900}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M12 -186 L40 -186 L46 -170 L6 -170 Z" fill="${C.teal800}"/>
    <ellipse cx="26" cy="-168" rx="17" ry="6" fill="${C.accentLight}"/>
  </g>
  <!-- flower bed -->
  ${bush(150, 548, 1.25, C.greenDark)}
  ${bush(680, 560, 1.15, C.greenDark)}
  ${flower(112, 528, C.accent, 6)}
  ${flower(142, 540, C.pink, 6)}
  ${flower(176, 530, '#ffffff', 6)}
  ${flower(648, 544, C.accent, 6)}
  ${flower(678, 532, C.pink, 6)}
  ${flower(714, 546, '#ffffff', 6)}
  <!-- bench -->
  ${bench(268, 514, 1.05)}
  <ellipse cx="268" cy="588" rx="104" ry="12" fill="${C.teal900}" opacity="0.18"/>
  <!-- sapling with support -->
  <g transform="translate(618 486)">
    <rect x="-4" y="-22" width="8" height="66" rx="4" fill="${C.wood}"/>
    <path d="M0 -14 L-16 -32 M0 -24 L16 -44" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-16" cy="-44" r="22" fill="${C.green}"/>
    <circle cx="16" cy="-54" r="24" fill="${C.greenLight}"/>
    <circle cx="0" cy="-66" r="20" fill="${C.green}"/>
    <circle cx="-4" cy="-72" r="10" fill="${C.greenPale}" opacity="0.8"/>
    <rect x="-22" y="38" width="44" height="10" rx="5" fill="${C.woodDark}" opacity="0.45"/>
  </g>
  <!-- butterflies -->
  <g transform="translate(530 300) scale(0.9)" fill="${C.accent}">
    <path d="M0 0 Q-18 -20 -24 -6 Q-26 8 0 4 Z"/><path d="M0 0 Q18 -20 24 -6 Q26 8 0 4 Z"/>
    <path d="M0 4 Q-14 4 -16 16 Q-8 22 0 8 Z" fill="${C.accentDeep}"/><path d="M0 4 Q14 4 16 16 Q8 22 0 8 Z" fill="${C.accentDeep}"/>
  </g>
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 7. Street Lighting                                                  */
/* ------------------------------------------------------------------ */
function streetLighting() {
  const defs = [
    linear('sl-sky', [[0, '#0a2230'], [0.55, '#14405a'], [0.85, '#3d6a78'], [1, '#c98a55']]),
    radial('sl-glow', [[0, '#ffe9b0', 0.95], [0.35, '#ffcf7a', 0.5], [1, '#f09a2a', 0]]),
    linear('sl-road', [[0, '#36525c'], [1, '#182c34']]),
    linear('sl-walk', [[0, '#4e6a72'], [1, '#2b434c']]),
  ].join('\n');

  const block = (x, y, w, h, cols, rows, flip = false) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0b2b36"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="#123b48"/>`;
    const cw = (w - 26) / cols;
    const ch = (h - 40) / rows;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const lit = (r * 7 + c * 3 + (flip ? 2 : 0)) % 5 < 2;
        const wx = x + 16 + c * cw;
        const wy = y + 26 + r * ch;
        s += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="${(cw - 10).toFixed(1)}" height="${(ch - 14).toFixed(1)}" rx="4" fill="${lit ? '#ffd58a' : '#123b48'}" opacity="${lit ? 0.92 : 0.9}"/>`;
      }
    }
    return s;
  };

  const lamp = (x, topY, baseY, s, flip = false) => `<g transform="translate(${x} ${baseY}) scale(${flip ? -s : s} ${s})">
      <circle cx="-58" cy="${(topY - baseY) / s + 22}" r="150" fill="url(#sl-glow)" opacity="0.85"/>
      <rect x="-6" y="${(topY - baseY) / s}" width="12" height="${-((topY - baseY) / s)}" rx="6" fill="#0a2029"/>
      <path d="M0 ${(topY - baseY) / s} Q0 ${(topY - baseY) / s - 30} -44 ${(topY - baseY) / s - 30}" stroke="#0a2029" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M-70 ${(topY - baseY) / s - 48} L-20 ${(topY - baseY) / s - 46} L-28 ${(topY - baseY) / s - 24} L-62 ${(topY - baseY) / s - 24} Z" fill="#123b48"/>
      <ellipse cx="-45" cy="${(topY - baseY) / s - 22}" rx="17" ry="7" fill="#fff1c4"/>
      <ellipse cx="-45" cy="${(topY - baseY) / s - 14}" rx="24" ry="10" fill="#ffe1a0" opacity="0.45"/>
    </g>`;

  const body = `
  <rect width="${W}" height="${H}" fill="url(#sl-sky)"/>
  ${stars(26, 5, 190)}
  <!-- distant buildings -->
  <rect x="250" y="240" width="90" height="180" rx="6" fill="#0f3340" opacity="0.7"/>
  <rect x="352" y="270" width="70" height="150" rx="6" fill="#0f3340" opacity="0.55"/>
  <rect x="436" y="228" width="100" height="192" rx="6" fill="#0f3340" opacity="0.7"/>
  <!-- side blocks -->
  ${block(-16, 120, 220, 330, 4, 6)}
  ${block(600, 140, 230, 310, 4, 6, true)}
  <!-- road & footpaths -->
  <path d="M0 600 L322 400 L478 400 L800 600 Z" fill="url(#sl-road)"/>
  <path d="M0 520 L332 400 L310 400 L0 560 Z" fill="url(#sl-walk)"/>
  <path d="M800 520 L468 400 L490 400 L800 560 Z" fill="url(#sl-walk)"/>
  <path d="M368 600 L388 400 L412 400 L438 600 Z" fill="#3f8d92" opacity="0.25"/>
  <!-- lane dashes -->
  ${[0, 1, 2, 3, 4].map((i) => { const t = i / 5; const y = 420 + t * 170; const w = 6 + t * 16; const h = 10 + t * 30; return `<rect x="${400 - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#ffe1a0" opacity="0.72"/>`; }).join('')}
  <!-- trees -->
  <g fill="#0a2530">
    <rect x="196" y="454" width="12" height="70" rx="5"/>
    <circle cx="202" cy="424" r="46"/><circle cx="172" cy="446" r="30"/><circle cx="232" cy="444" r="32"/>
    <rect x="612" y="458" width="12" height="66" rx="5"/>
    <circle cx="618" cy="430" r="44"/><circle cx="650" cy="450" r="28"/><circle cx="586" cy="450" r="30"/>
  </g>
  <!-- lamps: two foreground and two mid -->
  ${lamp(596, 190, 508, 1.25, true)}
  ${lamp(172, 214, 508, 1.05, false)}
  ${lamp(498, 300, 420, 0.55, true)}
  ${lamp(268, 318, 420, 0.55, false)}
  <!-- lit puddles on road -->
  <ellipse cx="560" cy="520" rx="120" ry="26" fill="#ffd58a" opacity="0.14"/>
  <ellipse cx="200" cy="530" rx="110" ry="24" fill="#ffd58a" opacity="0.13"/>
  <!-- resident walking home -->
  <g transform="translate(452 512) scale(0.78)">
    <ellipse cx="0" cy="88" rx="34" ry="8" fill="#000" opacity="0.3"/>
    <path d="M-14 82 L-8 38 L8 38 L14 82 Z" fill="#0a2029"/>
    <path d="M-20 40 Q-22 -6 0 -8 Q22 -6 20 40 Z" fill="#d97b2a"/>
    <circle cx="0" cy="-28" r="17" fill="#e8b48b"/>
    <path d="M-17 -30 Q-16 -48 0 -48 Q16 -48 17 -30 Q8 -40 0 -40 Q-8 -40 -17 -30 Z" fill="#1a1512"/>
    <path d="M-18 4 Q-34 18 -36 34" stroke="#d97b2a" stroke-width="11" stroke-linecap="round" fill="none"/>
    <rect x="-46" y="36" width="20" height="18" rx="4" fill="#ffe1a0"/>
  </g>
  <!-- firefly / dust motes -->
  <circle cx="330" cy="470" r="3" fill="#ffe9b0" opacity="0.6"/>
  <circle cx="500" cy="450" r="2.4" fill="#ffe9b0" opacity="0.5"/>
  <circle cx="290" cy="510" r="2.8" fill="#ffe9b0" opacity="0.45"/>
  `;
  return wrap(defs, body);
}

/* ------------------------------------------------------------------ */
/* 8. Lift Upgrade                                                     */
/* ------------------------------------------------------------------ */
function liftUpgrade() {
  const defs = [
    linear('lu-bg', [[0, '#fbf7ef'], [1, '#e9f3f0']]),
    linear('lu-inside', [[0, '#fff3d6'], [1, '#ffcf85']]),
    linear('lu-metal', [[0, '#e6efee'], [1, '#b7c8c7']]),
  ].join('\n');

  const body = `
  <rect width="${W}" height="${H}" fill="url(#lu-bg)"/>
  <circle cx="128" cy="108" r="110" fill="${C.accentSoft}" opacity="0.55"/>
  <circle cx="716" cy="470" r="150" fill="${C.teal100}" opacity="0.8"/>
  <rect y="512" width="${W}" height="88" fill="#dfe9e6"/>
  <rect y="512" width="${W}" height="8" fill="#cbd9d6"/>
  <!-- building -->
  <g transform="translate(300 40)">
    <rect x="0" y="0" width="404" height="496" rx="20" fill="${C.teal800}"/>
    <rect x="0" y="0" width="404" height="34" rx="20" fill="${C.teal900}"/>
    <rect x="0" y="20" width="404" height="20" fill="${C.teal900}"/>
    <!-- side windows -->
    ${[0, 1, 2, 3].map((r) => [0, 1].map((c) => `<g><rect x="${28 + c * 86}" y="${70 + r * 102}" width="64" height="72" rx="9" fill="#0b3039"/><rect x="${34 + c * 86}" y="${76 + r * 102}" width="52" height="60" rx="6" fill="${(r + c) % 3 === 0 ? '#ffe1a0' : '#1d5a66'}" opacity="0.92"/><rect x="${55 + c * 86}" y="${76 + r * 102}" width="5" height="60" fill="#0b3039" opacity="0.5"/></g>`).join('')).join('')}
    ${[0, 1, 2, 3].map((r) => `<g><rect x="${322}" y="${70 + r * 102}" width="64" height="72" rx="9" fill="#0b3039"/><rect x="${328}" y="${76 + r * 102}" width="52" height="60" rx="6" fill="${r % 2 ? '#ffd58a' : '#1d5a66'}" opacity="0.92"/><rect x="${349}" y="${76 + r * 102}" width="5" height="60" fill="#0b3039" opacity="0.5"/></g>`).join('')}
    <!-- lift shaft frame -->
    <rect x="140" y="52" width="124" height="420" rx="12" fill="#0b2f39"/>
    <!-- indicator panel -->
    <rect x="168" y="64" width="68" height="30" rx="8" fill="${C.teal950}"/>
    <path d="M186 84 l8 -12 l8 12 Z" fill="${C.accentLight}"/>
    <rect x="208" y="74" width="16" height="10" rx="3" fill="${C.accentLight}" opacity="0.8"/>
    <!-- open doors: warm interior -->
    <rect x="152" y="104" width="100" height="368" rx="6" fill="url(#lu-inside)"/>
    <!-- interior walls / handrail -->
    <rect x="152" y="104" width="100" height="26" fill="#ffe1a0"/>
    <rect x="166" y="268" width="72" height="8" rx="4" fill="${C.accentDeep}" opacity="0.6"/>
    <rect x="152" y="420" width="100" height="52" fill="#e8b56a" opacity="0.55"/>
    <!-- left door leaf (slid open) -->
    <rect x="118" y="100" width="38" height="376" rx="5" fill="url(#lu-metal)"/>
    <rect x="118" y="100" width="38" height="376" rx="5" fill="none" stroke="#8fa5a3" stroke-width="3"/>
    <rect x="146" y="272" width="6" height="36" rx="3" fill="${C.teal800}"/>
    <!-- right door leaf -->
    <rect x="248" y="100" width="38" height="376" rx="5" fill="url(#lu-metal)"/>
    <rect x="248" y="100" width="38" height="376" rx="5" fill="none" stroke="#8fa5a3" stroke-width="3"/>
    <rect x="252" y="272" width="6" height="36" rx="3" fill="${C.teal800}"/>
    <!-- glow spilling out -->
    <path d="M152 476 L252 476 L322 556 L82 556 Z" fill="#ffe1a0" opacity="0.38"/>
    <!-- inside: happy resident -->
    <g transform="translate(202 386) scale(0.72)">
      <path d="M-28 116 Q-28 34 0 34 Q28 34 28 116 Z" fill="${C.teal700}"/>
      <circle cx="0" cy="4" r="25" fill="${C.skin2}"/>
      <path d="M-24 0 Q-22 -28 0 -28 Q22 -28 24 0 Q14 -12 0 -12 Q-14 -12 -24 0 Z" fill="${C.hair}"/>
      <circle cx="-8" cy="2" r="2.8" fill="${C.hair}"/><circle cx="8" cy="2" r="2.8" fill="${C.hair}"/>
      <path d="M-7 13 Q0 19 7 13" stroke="${C.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>
    <!-- floor edge -->
    <rect x="104" y="476" width="196" height="14" rx="7" fill="#0b2f39"/>
    <rect x="120" y="490" width="164" height="10" rx="5" fill="${C.accent}"/>
  </g>
  <!-- maintenance tools: left-bottom -->
  <g transform="translate(118 476)">
    <!-- toolbox -->
    <rect x="-74" y="-28" width="148" height="92" rx="14" fill="${C.red}"/>
    <rect x="-74" y="-4" width="148" height="18" fill="#a9342b"/>
    <rect x="-30" y="-50" width="60" height="26" rx="10" fill="none" stroke="${C.teal900}" stroke-width="10"/>
    <rect x="-12" y="-8" width="24" height="20" rx="5" fill="${C.accentLight}"/>
    <!-- wrench across the top -->
    <g transform="translate(58 -46) rotate(24)">
      <rect x="-8" y="-46" width="16" height="86" rx="8" fill="#9fb3b1"/>
      <path d="M-16 -46 L-16 -70 L-6 -60 L6 -60 L16 -70 L16 -46 Z" fill="#9fb3b1"/>
      <circle cx="0" cy="36" r="13" fill="#9fb3b1"/>
      <circle cx="0" cy="36" r="5.5" fill="${C.cream}"/>
    </g>
  </g>
  <!-- checklist clipboard -->
  <g transform="translate(694 250) rotate(6)">
    <rect x="-56" y="-72" width="112" height="148" rx="12" fill="${C.wood}"/>
    <rect x="-44" y="-56" width="88" height="122" rx="6" fill="#ffffff"/>
    <rect x="-20" y="-84" width="40" height="22" rx="7" fill="#9fb3b1"/>
    <circle cx="-28" cy="-30" r="8" fill="${C.green}"/><path d="M-32 -30 l3 3 l6 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-12" y="-34" width="44" height="7" rx="3.5" fill="#b9c9c5"/>
    <circle cx="-28" cy="0" r="8" fill="${C.green}"/><path d="M-32 0 l3 3 l6 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-12" y="-4" width="36" height="7" rx="3.5" fill="#b9c9c5"/>
    <circle cx="-28" cy="30" r="8" fill="none" stroke="${C.accent}" stroke-width="3"/>
    <rect x="-12" y="26" width="40" height="7" rx="3.5" fill="#b9c9c5"/>
  </g>
  <!-- safety cone -->
  <g transform="translate(112 552)">
    <ellipse cx="0" cy="26" rx="52" ry="12" fill="${C.teal900}" opacity="0.16"/>
    <path d="M-34 22 L-8 -58 L8 -58 L34 22 Z" fill="${C.accent}"/>
    <path d="M-22 -10 L22 -10 L26 2 L-26 2 Z" fill="#fff7e8"/>
    <rect x="-42" y="22" width="84" height="14" rx="7" fill="${C.accentDeep}"/>
  </g>
  <!-- sparkles -->
  <g fill="${C.accentLight}">
    <path d="M672 118 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z"/>
    <path d="M242 180 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" opacity="0.8"/>
  </g>
  `;
  return wrap(defs, body);
}

const files = {
  'diwali-milan.svg': diwali(),
  'republic-day.svg': republicDay(),
  'health-camp.svg': healthCamp(),
  'general-body.svg': generalBody(),
  'committee-meeting.svg': committeeMeeting(),
  'park-rejuvenation.svg': parkRejuvenation(),
  'street-lighting.svg': streetLighting(),
  'lift-upgrade.svg': liftUpgrade(),
};

await mkdir(outDir, { recursive: true });
for (const [name, svg] of Object.entries(files)) {
  await writeFile(path.join(outDir, name), svg, 'utf8');
  console.log(`Wrote public/gallery/${name} (${(Buffer.byteLength(svg) / 1024).toFixed(1)} kB)`);
}
