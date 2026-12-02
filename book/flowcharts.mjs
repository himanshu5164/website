// Draws every flowchart of the book. Runs by itself at the start of every book build
// (the site draws program charts live, so it needs no redraw).
// Writes content/flow/<name>.svg (used by the site and the PDF) and <name>.png (used by the DOCX).
//  - Chapter 1's teaching charts are placed by hand below.
//  - Chapters 2+ are laid out from content/algorithms.json (see flowgen.mjs).
import { mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { line, terminal, io, box, diamond, arrow, text, svg, chart, split, hasFlowchart, flowName } from './flowgen.mjs';
import { diagrams } from './diagrams.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'content', 'flow');
const W = 360;
const hand = (name, height, title, parts) => svg(name, W, height, title, parts);

// circles for nodes, a dashed line for every level
function binaryTree() {
  const y = (level) => 34 + level * 66;
  const at = { A: [226, 0], B: [142, 1], C: [312, 1], D: [90, 2], E: [194, 2], F: [312, 2], H: [162, 3], I: [226, 3], G: [312, 3] };
  const edges = ['AB', 'AC', 'BD', 'BE', 'CF', 'EH', 'EI', 'FG'];
  const guides = [0, 1, 2, 3].flatMap((level) => [
    `<line x1="4" y1="${y(level)}" x2="356" y2="${y(level)}" stroke="#9aa39d" stroke-width="1" stroke-dasharray="4 5"/>`,
    text(4, y(level) - 6, `Level ${level}`, 'start'),
  ]);
  const joins = edges.map(([p, c]) => line([at[p][0], y(at[p][1])], [at[c][0], y(at[c][1])]));
  const nodes = Object.entries(at).flatMap(([name, [x, level]]) => [
    `<circle cx="${x}" cy="${y(level)}" r="18" fill="#ffffff" stroke="#0e3a2e" stroke-width="2.5"/>`,
    text(x, y(level) + 5, name),
  ]);
  return [...guides, ...joins, ...nodes];
}

// the same pattern as the binary tree, with a pill for a node that holds several keys
function bTree() {
  const y = (level) => 34 + level * 88;
  const pill = (x, level, label) => [
    `<rect x="${x - 40}" y="${y(level) - 19}" width="80" height="38" rx="19" fill="#ffffff" stroke="#0e3a2e" stroke-width="2.5"/>`,
    text(x, y(level) + 5, label),
  ];
  return [
    ...[0, 1].flatMap((level) => [
      `<line x1="4" y1="${y(level)}" x2="356" y2="${y(level)}" stroke="#9aa39d" stroke-width="1" stroke-dasharray="4 5"/>`,
      text(4, y(level) - 24, `Level ${level}`, 'start'),
    ]),
    ...[70, 180, 290].map((x) => line([180, y(0)], [x, y(1)])),
    ...pill(180, 0, '30 | 60'),
    ...pill(70, 1, '10 | 20'),
    ...pill(180, 1, '40 | 50'),
    ...pill(290, 1, '70 | 80'),
  ];
}

// one row per AVL case: the heavy tree on the left, the balanced tree on the right
function rotations() {
  const circle = (x, y, label) => [
    `<circle cx="${x}" cy="${y}" r="15" fill="#ffffff" stroke="#0e3a2e" stroke-width="2.5"/>`,
    text(x, y + 5, label),
  ];
  const cases = [
    ['LL: rotate right', [[100, '30'], [65, '20'], [30, '10']]],
    ['RR: rotate left', [[30, '10'], [65, '20'], [100, '30']]],
    ['LR: rotate left, then right', [[100, '30'], [35, '10'], [75, '20']]],
    ['RL: rotate right, then left', [[30, '10'], [95, '30'], [55, '20']]],
  ];
  return cases.flatMap(([name, shape], row) => {
    const top = row * 150 + 14;
    const y = (level) => top + 30 + level * 44;
    return [
      // a dashed line for every level, as in the other tree pictures
      ...[0, 1, 2].map((level) => `<line x1="4" y1="${y(level)}" x2="356" y2="${y(level)}" stroke="#9aa39d" stroke-width="1" stroke-dasharray="4 5"/>`),
      text(4, top, name, 'start'),
      line([shape[0][0], y(0)], [shape[1][0], y(1)]),
      line([shape[1][0], y(1)], [shape[2][0], y(2)]),
      ...shape.flatMap(([x, label], level) => circle(x, y(level), label)),
      arrow([150, y(1)], [205, y(1)]),
      line([280, y(0)], [245, y(1)]), line([280, y(0)], [315, y(1)]),
      ...circle(280, y(0), '20'), ...circle(245, y(1), '10'), ...circle(315, y(1), '30'),
    ];
  });
}

// a round node of any colour, with white text on red or black
const dot = (x, y, label, fill) => [
  `<circle cx="${x}" cy="${y}" r="16" fill="${fill}" stroke="#0e3a2e" stroke-width="2"/>`,
  text(x, y + 5, label, 'middle', fill === '#ffffff' ? '#0e3a2e' : '#ffffff'),
];
const RED = '#b42318';
const BLACK = '#14211c';
const pillAt = (x, y, label, w = 80) => [
  `<rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="#ffffff" stroke="#0e3a2e" stroke-width="2.5"/>`,
  text(x, y + 5, label),
];

function rbTree() {
  return [
    line([180, 40], [100, 100]), line([180, 40], [260, 100]),
    line([100, 100], [60, 160]), line([100, 100], [140, 160]), line([260, 100], [220, 160]),
    ...dot(180, 40, '20', BLACK), ...dot(100, 100, '10', RED), ...dot(260, 100, '30', BLACK),
    ...dot(60, 160, '5', BLACK), ...dot(140, 160, '15', BLACK), ...dot(220, 160, '25', RED),
    text(10, 30, 'dark = black', 'start'), text(250, 30, 'red = red', 'start'),
    text(180, 205, 'black nodes on every path: 2'),
  ];
}

function rbFix() {
  const three = (x, y, top, left, right) => [
    line([x, y], [x - 40, y + 50]), line([x, y], [x + 40, y + 50]),
    ...dot(x, y, ...top), ...dot(x - 40, y + 50, ...left), ...dot(x + 40, y + 50, ...right),
  ];
  return [
    text(4, 14, 'Red uncle: recolour', 'start'),
    line([40, 90], [20, 140]),
    ...three(80, 40, ['30', BLACK], ['20', RED], ['40', RED]),
    ...dot(20, 140, '10', RED),
    arrow([150, 70], [205, 70]),
    line([240, 90], [220, 140]),
    ...three(280, 40, ['30', RED], ['20', BLACK], ['40', BLACK]),
    ...dot(220, 140, '10', RED),
    text(4, 184, 'Black uncle: swap colours and rotate', 'start'),
    line([110, 215], [75, 260]), line([75, 260], [40, 305]),
    ...dot(110, 215, '30', BLACK), ...dot(75, 260, '20', RED), ...dot(40, 305, '10', RED),
    arrow([150, 250], [205, 250]),
    ...three(280, 220, ['20', BLACK], ['10', RED], ['30', RED]),
  ];
}

function bSplit() {
  return [
    text(4, 14, 'Too full', 'start'),
    ...pillAt(80, 60, '10 | 20 | 30', 130),
    arrow([155, 60], [200, 60]),
    text(215, 14, 'After the split', 'start'),
    line([285, 45], [245, 105]), line([285, 45], [325, 105]),
    ...pillAt(285, 45, '20', 50), ...pillAt(245, 105, '10', 50), ...pillAt(325, 105, '30', 50),
  ];
}

function bPlusTree() {
  return [
    line([180, 40], [55, 120]), line([180, 40], [180, 120]), line([180, 40], [305, 120]),
    arrow([100, 120], [135, 120]), arrow([225, 120], [260, 120]),
    ...pillAt(180, 40, '30 | 50', 90),
    ...pillAt(55, 120, '10 | 20', 90), ...pillAt(180, 120, '30 | 40', 90), ...pillAt(305, 120, '50 | 60', 90),
    text(180, 163, 'every key is in a leaf'), text(180, 181, 'the leaves are linked'),
  ];
}

const CHARTS = {
  'rb-tree': hand('rb-tree', 215, 'A red-black tree: black root 20, red child 10 with black children 5 and 15, black child 30 with a red child 25.', rbTree()),
  'rb-fix': hand('rb-fix', 325, 'Two repairs: with a red uncle the colours change; with a black uncle in a straight line the colours swap and the tree rotates.', rbFix()),
  'b-split': hand('b-split', 130, 'A node holding 10, 20 and 30 splits: 20 moves up, 10 and 30 become two leaves.', bSplit()),
  'b-plus-tree': hand('b-plus-tree', 190, 'A B+ tree: the root holds 30 and 50; three linked leaves hold 10 20, 30 40 and 50 60.', bPlusTree()),
  rotations: hand('rotations', 600, 'The four AVL rotations. In each case the unbalanced tree of 10, 20 and 30 becomes 20 with children 10 and 30.', rotations()),
  symbols: hand('symbols', 300, 'Flowchart symbols', [
    terminal(90, 30, 'Start'), text(190, 35, 'Start / Stop', 'start'),
    io(90, 90, 'Input n', 130), text(190, 95, 'Input / Output', 'start'),
    box(90, 150, 'sum = 0', 130), text(190, 155, 'Process', 'start'),
    diamond(90, 218, 'i ≤ n ?', 120, 56), text(190, 223, 'Decision', 'start'),
    arrow([30, 275], [150, 275]), text(190, 280, 'Flow line', 'start'),
  ]),
  sequence: hand('sequence', 340, 'Flowchart: add two numbers', [
    terminal(180, 30, 'Start'), arrow([180, 49], [180, 78]),
    io(180, 98, 'Input a, b'), arrow([180, 117], [180, 146]),
    box(180, 166, 'sum = a + b'), arrow([180, 185], [180, 214]),
    io(180, 234, 'Print sum'), arrow([180, 253], [180, 282]),
    terminal(180, 302, 'Stop'),
  ]),
  decision: hand('decision', 374, 'Flowchart: print the bigger of two numbers', [
    terminal(180, 30, 'Start'), arrow([180, 49], [180, 76]),
    io(180, 96, 'Input a, b'), arrow([180, 115], [180, 142]),
    diamond(180, 173, 'a > b ?'),
    arrow([115, 173], [75, 173], [75, 234]), text(92, 165, 'Yes'),
    arrow([245, 173], [285, 173], [285, 234]), text(268, 165, 'No'),
    io(75, 254, 'Print a', 120), io(285, 254, 'Print b', 120),
    arrow([75, 273], [75, 336], [125, 336]),
    arrow([285, 273], [285, 336], [235, 336]),
    terminal(180, 336, 'Stop'),
  ]),
  loop: hand('loop', 470, 'Flowchart: sum of 1 to n', [
    terminal(180, 30, 'Start'), arrow([180, 49], [180, 70]),
    io(180, 90, 'Input n'), arrow([180, 109], [180, 128]),
    box(180, 154, ['sum = 0', 'i = 1']), arrow([180, 178], [180, 208]),
    diamond(180, 239, 'i ≤ n ?'),
    arrow([180, 270], [180, 296]), text(197, 288, 'Yes', 'start'),
    box(180, 322, ['sum = sum + i', 'i = i + 1']),
    arrow([100, 322], [40, 322], [40, 239], [115, 239]),
    arrow([245, 239], [315, 239], [315, 370]), text(272, 231, 'No'),
    io(280, 390, 'Print sum', 140), arrow([280, 409], [280, 428]),
    terminal(280, 447, 'Stop'),
  ]),
  // Chapter 6: the two parts of a node, then three nodes joined by their addresses (made up).
  'node-parts': hand('node-parts', 232, 'A node has two parts, data and next. head holds 100. The node at 100 holds 10 and next 200, the node at 200 holds 20 and next 300, the node at 300 holds 30 and next null.', [
    text(100, 22, 'data'), text(235, 22, 'next'),
    box(100, 50, '10', 90), box(235, 50, '200', 180),
    text(100, 90, 'the value'), text(235, 90, 'address of next node'),
    text(65, 128, 'head = 100'), arrow([65, 134], [65, 150]),
    ...[[20, '10', '200', 100], [135, '20', '300', 200], [250, '30', 'null', 300]].flatMap(([x, data, next, at]) => [
      box(x + 22.5, 170, data, 45), box(x + 67.5, 170, next, 45), text(x + 45, 214, `at ${at}`),
    ]),
    arrow([110, 170], [135, 170]), arrow([225, 170], [250, 170]),
  ]),
  // Chapter 2: kinds of data structures.
  'ds-types': hand('ds-types', 290, 'Data structures are linear (array, linked list, stack, queue) or non-linear (tree, graph).', [
    box(180, 30, 'Data structures', 180),
    arrow([180, 49], [180, 70], [90, 70], [90, 92]),
    arrow([180, 49], [180, 70], [270, 70], [270, 92]),
    box(90, 112, 'Linear', 140), box(270, 112, 'Non-linear', 140),
    ...['Array', 'Linked list', 'Stack', 'Queue'].map((s, i) => box(90, 162 + i * 36, s, 110)),
    ...['Tree', 'Graph'].map((s, i) => box(270, 162 + i * 36, s, 110)),
  ]),
  // Chapter 9: one binary tree, levels marked, in the pattern of the author lab (Fig. 3.1).
  'tree-parts': hand('tree-parts', 262, 'A binary tree. A is the root, with children B and C. B has children D and E, C has child F. E has children H and I, F has child G.', binaryTree()),
  // Chapter 9: a B tree: many keys in one node, all leaves level.
  'b-tree': hand('b-tree', 158, 'A B tree: the root holds 30 and 60. Its three leaves hold 10 20, 40 50, and 70 80.', bTree()),
  // Chapter 11: an undirected graph and a directed one.
  'graph-kinds': hand('graph-kinds', 190, 'Left: an undirected graph of three vertices joined by lines. Right: a directed graph where arrows show the direction.', [
    line([85, 50], [35, 125]), line([85, 50], [135, 125]), line([35, 125], [135, 125]),
    box(85, 45, 'A', 40), box(35, 135, 'B', 40), box(135, 135, 'C', 40),
    arrow([260, 64], [225, 116]), arrow([292, 116], [264, 64]), arrow([230, 135], [290, 135]),
    box(260, 45, 'A', 40), box(210, 135, 'B', 40), box(310, 135, 'C', 40),
    text(85, 178, 'undirected'), text(260, 178, 'directed'),
  ]),
};

Object.assign(CHARTS, diagrams);
const algorithms = JSON.parse(readFileSync(join(root, 'content', 'algorithms.json'), 'utf8'));
for (const [path, lines] of Object.entries(algorithms)) {
  const extra = path.startsWith('extra/'); // algorithms shown in the text, without a program
  if (!extra && !hasFlowchart(path)) continue;
  split(lines).forEach((part, k) => {
    const name = extra ? path.slice('extra/'.length) : flowName(path, k);
    const title = `Flowchart: ${part[0].replace(/^ALGORITHM\s+/, '').replace(/\s{2,}.*$/, '')}`;
    CHARTS[name] = chart(name, title, part);
  });
}

mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch();
const page = await browser.newPage();
for (const [name, markup] of Object.entries(CHARTS)) {
  writeFileSync(join(out, `${name}.svg`), markup + '\n');
  const [, width, height] = markup.match(/width="(\d+)" height="(\d+)"/).map(Number);
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  await page.setContent(`<body style="margin:0;background:#fff">${markup}</body>`);
  await page.screenshot({ path: join(out, `${name}.png`) });
}
await browser.close();
// Everything here is generated: drop drawings whose algorithm no longer exists.
for (const f of readdirSync(out)) if (!(f.replace(/\.(svg|png)$/, '') in CHARTS)) rmSync(join(out, f));
console.log(`${Object.keys(CHARTS).length} flowcharts in content/flow`);
