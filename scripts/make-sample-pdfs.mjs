// Generates clearly-marked SAMPLE PDFs for the content collection entries.
// They are real, openable PDFs (Helvetica base-14 fonts, no dependencies) whose
// only purpose is to demonstrate download links in the website preview.
//
// Usage: node scripts/make-sample-pdfs.mjs
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const noticesDir = path.join(root, 'src', 'content', 'notices');
const minutesDir = path.join(root, 'src', 'content', 'minutes');
const publicDir = path.join(root, 'public');

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1).replace(/\\"/g, '"');
    }
    data[kv[1]] = value;
  }
  return data;
}

/** Convert text to a PDF-safe WinAnsi-ish ASCII string. */
function ascii(text) {
  return String(text ?? '')
    .replace(/₹/g, 'Rs. ')
    .replace(/[—–]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/×/g, 'x')
    .replace(/…/g, '...')
    .replace(/·/g, '-')
    .replace(/[^\x20-\x7e]/g, '');
}

function escapePdf(text) {
  return ascii(text).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrap(text, maxChars) {
  const words = ascii(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    if (!current.length) current = word;
    else if (current.length + 1 + word.length <= maxChars) current += ` ${word}`;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current.length) lines.push(current);
  return lines.length ? lines : [''];
}

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 56;
const CONTENT_W = PAGE_W - MARGIN * 2;

/** Build a one-or-more page PDF from an array of drawing operations per page. */
function buildPdf(pages) {
  const pageCount = pages.length;
  const objects = [];

  // Reserve object numbers: 1 catalog, 2 pages, 3 bold font, 4 regular font,
  // then (page, content) pairs starting at 5.
  const pageObjNum = (index) => 5 + index * 2;
  const contentObjNum = (index) => 6 + index * 2;
  const totalObjects = 4 + pageCount * 2;

  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] =
    '<< /Type /Pages /Kids [' +
    Array.from({ length: pageCount }, (_, i) => `${pageObjNum(i)} 0 R`).join(' ') +
    `] /Count ${pageCount} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';

  for (let i = 0; i < pageCount; i += 1) {
    const stream = pages[i];
    objects[pageObjNum(i)] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
      `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNum(i)} 0 R >>`;
    const bytes = Buffer.byteLength(stream, 'latin1');
    objects[contentObjNum(i)] =
      `<< /Length ${bytes} >>\nstream\n${stream}\nendstream`;
  }

  let output = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets = new Array(totalObjects + 1).fill(0);

  for (let n = 1; n <= totalObjects; n += 1) {
    offsets[n] = Buffer.byteLength(output, 'latin1');
    output += `${n} 0 obj\n${objects[n]}\nendobj\n`;
  }

  const xrefStart = Buffer.byteLength(output, 'latin1');
  output += `xref\n0 ${totalObjects + 1}\n0000000000 65535 f \n`;
  for (let n = 1; n <= totalObjects; n += 1) {
    output += `${String(offsets[n]).padStart(10, '0')} 00000 n \n`;
  }
  output +=
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(output, 'latin1');
}

function makeDocument({ title, date, docType, lines }) {
  // Content cursor; pages are created on demand.
  const pages = [];
  let ops = '';
  let y = 0;

  const startPage = () => {
    ops = '';
    // Header band
    ops += 'q 0.051 0.235 0.275 rg 0 761.89 595.28 80 re f Q\n';
    ops += 'q 0.941 0.604 0.165 rg 0 761.89 595.28 5 re f Q\n';
    ops += 'BT /F1 9 Tf 1 1 1 rg 1 0 0 1 56 816 Tm (DDA RWA LIG NARELA  |  POCKET-4, SECTOR G7/G8, NARELA, DELHI 110040) Tj ET\n';
    ops += 'BT /F2 8 Tf 0.82 0.9 0.89 rg 1 0 0 1 56 801 Tm (Community website preview build - sample document for layout demonstration) Tj ET\n';
    ops += 'BT /F1 8 Tf 0.82 0.9 0.89 rg 1 0 0 1 56 779 Tm (www - official RWA website content pending approval) Tj ET\n';

    // Orange sample banner
    ops += 'q 1 0.937 0.867 rg 56 706 483.28 38 re f Q\n';
    ops += 'q 0.941 0.604 0.165 rg 56 706 4 38 re f Q\n';
    ops += 'BT /F1 10.5 Tf 0.31 0.19 0.04 rg 1 0 0 1 72 721 Tm (SAMPLE DOCUMENT - FOR WEBSITE PREVIEW ONLY) Tj ET\n';
    ops += 'BT /F2 8.5 Tf 0.38 0.27 0.15 rg 1 0 0 1 72 710 Tm (This is NOT an official RWA notice, minutes record or legal document.) Tj ET\n';

    y = 672;
    // Footer
    ops += `BT /F2 8 Tf 0.42 0.48 0.47 rg 1 0 0 1 56 34 Tm (Sample generated for the website preview - not an official RWA record.   Page ${pages.length + 1}) Tj ET\n`;
    ops += 'q 0.85 0.88 0.87 rg 56 50 483.28 0.7 re f Q\n';
    pages.push(ops);
  };

  const ensureSpace = (needed) => {
    if (y - needed < 70) {
      startPage();
      return true;
    }
    return false;
  };

  const drawText = (text, { font = 'F2', size = 10.5, color = '0.12 0.16 0.17', leading = 16, x = MARGIN, maxChars = 92 } = {}) => {
    for (const line of wrap(text, maxChars)) {
      ensureSpace(leading);
      ops += `BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y.toFixed(2)} Tm (${escapePdf(line)}) Tj ET\n`;
      y -= leading;
    }
  };

  startPage();

  // Document label
  ops += `BT /F1 8.5 Tf 0.76 0.44 0.1 rg 1 0 0 1 ${MARGIN} ${y} Tm (${escapePdf(docType.toUpperCase())}) Tj ET\n`;
  y -= 22;

  // Title (bold, larger)
  for (const line of wrap(title, 52)) {
    ensureSpace(24);
    ops += `BT /F1 16 Tf 0.051 0.235 0.275 rg 1 0 0 1 ${MARGIN} ${y} Tm (${escapePdf(line)}) Tj ET\n`;
    y -= 22;
  }
  y -= 4;
  drawText(`Date: ${date}`, { size: 10, color: '0.36 0.43 0.42', leading: 16 });

  // Divider
  ensureSpace(12);
  ops += `q 0.88 0.85 0.8 rg ${MARGIN} ${(y + 2).toFixed(2)} ${CONTENT_W} 0.8 re f Q\n`;
  y -= 14;

  for (const block of lines) {
    if (block.type === 'heading') {
      ensureSpace(34);
      y -= 6;
      drawText(block.text, { font: 'F1', size: 12.5, color: '0.086 0.416 0.451', leading: 19 });
      y -= 2;
    } else if (block.type === 'bullet') {
      const linesText = wrap(block.text, 88);
      linesText.forEach((line, i) => {
        ensureSpace(16);
        if (i === 0) {
          ops += `BT /F2 10.5 Tf 0.76 0.44 0.1 rg 1 0 0 1 ${MARGIN + 4} ${y.toFixed(2)} Tm (-) Tj ET\n`;
        }
        ops += `BT /F2 10.5 Tf 0.14 0.2 0.21 rg 1 0 0 1 ${MARGIN + 18} ${y.toFixed(2)} Tm (${escapePdf(line)}) Tj ET\n`;
        y -= 16;
      });
      y -= 3;
    } else if (block.type === 'para') {
      drawText(block.text, { size: 10.5, leading: 16.5 });
      y -= 8;
    } else if (block.type === 'gap') {
      y -= block.size ?? 10;
    }
  }

  // Footer note on last page
  y -= 10;
  ensureSpace(40);
  ops += `q 0.957 0.937 0.898 rg ${MARGIN} ${(y - 34).toFixed(2)} ${CONTENT_W} 44 re f Q\n`;
  ops += `BT /F2 9 Tf 0.36 0.26 0.12 rg 1 0 0 1 ${MARGIN + 12} ${(y - 14).toFixed(2)} Tm (Sample content: prepared only to demonstrate the website preview. It will be replaced before launch.) Tj ET\n`;
  ops += `BT /F2 9 Tf 0.36 0.26 0.12 rg 1 0 0 1 ${MARGIN + 12} ${(y - 27).toFixed(2)} Tm (For verified information, contact the RWA office. In an emergency, call 112.) Tj ET\n`;

  // Stamp total page count now that pagination is complete.
  const numbered = pages.map((page, index) =>
    page.replace(/Page \d+\)/g, `Page ${index + 1} of ${pages.length})`),
  );

  return buildPdf(numbered);
}

const NOTICE_BODY = [
  { type: 'heading', text: 'About this sample' },
  {
    type: 'para',
    text: 'This PDF accompanies a sample notice on the community website preview. The notice page on the website shows how an official RWA circular will be presented: title, date, category, summary and a downloadable PDF copy.',
  },
  {
    type: 'bullet',
    text: 'The real notice, once approved by the RWA, will carry the Association letterhead, reference number and authorised signature.',
  },
  {
    type: 'bullet',
    text: 'Residents should treat only notices published with official RWA approval as binding.',
  },
  {
    type: 'bullet',
    text: 'For emergencies, call 112. For local RWA matters, contact the RWA office.',
  },
  { type: 'heading', text: 'Website preview note' },
  {
    type: 'para',
    text: 'Sample generated for the website layout demonstration. Not an official RWA notice, circular, order or legal document.',
  },
];

const AGENDA_BODY = [
  { type: 'heading', text: 'Sample agenda' },
  { type: 'bullet', text: '1. Confirmation of the agenda and reading of the previous minutes.' },
  { type: 'bullet', text: '2. Review of pending maintenance and repair works in common areas.' },
  { type: 'bullet', text: '3. Lift servicing, security arrangements and street lighting.' },
  { type: 'bullet', text: '4. Cleanliness, waste collection and community park upkeep.' },
  { type: 'bullet', text: '5. Review of accounts and budget estimates.' },
  { type: 'bullet', text: '6. Community events, website updates and resident feedback.' },
  { type: 'bullet', text: '7. Any other matter with the permission of the chair.' },
  { type: 'heading', text: 'Note' },
  {
    type: 'para',
    text: 'This agenda is a sample created for the website preview. The actual agenda will be circulated by the RWA before the meeting.',
  },
];

const MINUTES_BODY = [
  { type: 'heading', text: 'Sample record summary' },
  {
    type: 'para',
    text: 'This sample minutes document illustrates how approved meeting records will be published on the website after confirmation by the committee or General Body.',
  },
  { type: 'bullet', text: 'Attendance: sample attendance is shown on the website record and is not a real count.' },
  { type: 'bullet', text: 'Decisions: the actual decisions will be recorded in the official minutes after approval.' },
  { type: 'bullet', text: 'Action points: responsibilities and timelines will be listed in the approved minutes.' },
  { type: 'heading', text: 'Note' },
  {
    type: 'para',
    text: 'This is sample content prepared for the website preview and is not an official record of the Residents Welfare Association.',
  },
];

async function readEntries(dir) {
  const files = (await readdir(dir)).filter((file) => file.endsWith('.md'));
  const entries = [];
  for (const file of files) {
    const source = await readFile(path.join(dir, file), 'utf8');
    entries.push({ file, data: parseFrontmatter(source) });
  }
  return entries;
}

async function main() {
  const notices = await readEntries(noticesDir);
  const minutes = await readEntries(minutesDir);
  const written = [];

  for (const { data } of notices) {
    if (!data.pdf) continue;
    const pdf = makeDocument({
      title: data.title ?? 'Sample notice',
      date: data.date ?? '',
      docType: 'Notice / circular - sample',
      lines: NOTICE_BODY,
    });
    const target = path.join(publicDir, data.pdf);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, pdf);
    written.push(data.pdf);
  }

  for (const { data } of minutes) {
    if (data.agendaPdf) {
      const pdf = makeDocument({
        title: data.title ?? 'Sample meeting',
        date: data.date ?? '',
        docType: 'Agenda - sample',
        lines: AGENDA_BODY,
      });
      const target = path.join(publicDir, data.agendaPdf);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, pdf);
      written.push(data.agendaPdf);
    }
    if (data.minutesPdf) {
      const pdf = makeDocument({
        title: data.title ?? 'Sample meeting',
        date: data.date ?? '',
        docType: 'Minutes - sample',
        lines: MINUTES_BODY,
      });
      const target = path.join(publicDir, data.minutesPdf);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, pdf);
      written.push(data.minutesPdf);
    }
  }

  console.log(`Generated ${written.length} sample PDFs:`);
  for (const item of written) console.log(`  public/${item}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
