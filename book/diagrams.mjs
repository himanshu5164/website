// One picture for each data-structure topic, drawn by hand in the same style as the tree pictures
// (flowcharts.mjs adds them to the flowchart set, so they reach the site, the PDF and the DOCX).
import { line, arrow, text, box, svg } from './flowgen.mjs';

const INK = '#0e3a2e';
const HOT = '#ffd200';
const DIM = '#e8e6dd';
const OK = '#bfe3c8';
const W = 360;
const hand = (name, height, title, parts) => svg(name, W, height, title, parts);

// a row of square boxes starting at x0; over and under put a small label above or below a box
const cells = (x0, y, labels, o = {}) => {
  const { w = 44, h = 34, fills = [], over = [], under = [] } = o;
  return labels.flatMap((s, i) => [
    `<rect x="${x0 + i * w}" y="${y - h / 2}" width="${w}" height="${h}" fill="${fills[i] ?? '#fbf9f3'}" stroke="${INK}" stroke-width="2"/>`,
    text(x0 + i * w + w / 2, y + 5, String(s)),
    ...(over[i] === undefined ? [] : [text(x0 + i * w + w / 2, y - h / 2 - 7, String(over[i]))]),
    ...(under[i] === undefined ? [] : [text(x0 + i * w + w / 2, y + h / 2 + 16, String(under[i]))]),
  ]);
};
const ball = (x, y, label, fill = '#ffffff') => [`<circle cx="${x}" cy="${y}" r="16" fill="${fill}" stroke="${INK}" stroke-width="2"/>`, text(x, y + 5, String(label))];
const guide = (y, label) => [`<line x1="4" y1="${y}" x2="356" y2="${y}" stroke="#9aa39d" stroke-width="1" stroke-dasharray="4 5"/>`, text(4, y - 6, label, 'start')];
const curve = (pts, stroke) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="3"/>`;
// a list node cut into parts: parts is the text of each part, w the width of each part
const node = (x0, y, parts, w, fill = '#fbf9f3') => [
  `<rect x="${x0}" y="${y - 15}" width="${w * parts.length}" height="30" fill="${fill}" stroke="${INK}" stroke-width="2"/>`,
  ...parts.flatMap((s, i) => [...(i ? [line([x0 + i * w, y - 15], [x0 + i * w, y + 15])] : []), text(x0 + i * w + w / 2, y + 5, s)]),
];

function arrayMemory() {
  return [
    ...cells(40, 55, [10, 20, 30, 40, 50], { w: 56, h: 36, over: ['a[0]', 'a[1]', 'a[2]', 'a[3]', 'a[4]'], under: [1000, 1004, 1008, 1012, 1016] }),
    text(180, 112, 'an int takes 4 bytes, so each address is 4 more'),
  ];
}

function gridMemory() {
  const flat = ['0,0', '0,1', '0,2', '1,0', '1,1', '1,2'];
  return [
    text(4, 18, 'a[2][3] as you draw it', 'start'),
    ...cells(105, 48, ['0,0', '0,1', '0,2'], { w: 50 }),
    ...cells(105, 82, ['1,0', '1,1', '1,2'], { w: 50 }),
    arrow([180, 106], [180, 134]),
    text(4, 128, 'in memory', 'start'),
    ...cells(30, 160, flat, { w: 50, fills: ['', '', '', '', HOT, ''].map((f) => f || undefined), under: [1000, 1004, 1008, 1012, 1016, 1020] }),
    text(180, 215, 'row 0 first, then row 1: row-major order'),
  ];
}

function bigoChart() {
  const px = (x) => 40 + x * 30;
  const py = (v) => 205 - Math.min(v, 10.5) * 17;
  const pts = (f) => Array.from({ length: 41 }, (_, k) => k / 4).map((x) => [px(x), py(f(x))]).filter(([, y]) => y >= 24);
  return [
    line([40, 20], [40, 205], [345, 205]),
    text(46, 18, 'work', 'start'),
    text(345, 226, 'n', 'end'),
    curve(pts(() => 1), '#0b6f7a'),
    curve(pts((x) => 1.4 * Math.log2(x + 1)), '#2e8b57'),
    curve(pts((x) => 0.8 * x), '#b8860b'),
    curve(pts((x) => (x * x) / 10), '#b42318'),
    ...[['O(1)', '#0b6f7a', 40], ['O(log n)', '#2e8b57', 100], ['O(n)', '#b8860b', 200], ['O(n²)', '#b42318', 262]].flatMap(([name, colour, x]) => [curve([[x, 240], [x + 18, 240]], colour), text(x + 24, 245, name, 'start', colour)]),
  ];
}

function binarySteps() {
  const keys = [5, 12, 18, 23, 37, 41, 59, 64, 78, 90];
  const row = (y, low, high, mid, say) => [
    text(10, y - 30, say, 'start'),
    ...cells(10, y, keys, { w: 34, h: 30, fills: keys.map((_, k) => (k === mid ? HOT : k < low || k > high ? DIM : undefined)), under: keys.map((_, k) => (k === low ? 'low' : k === high ? 'high' : k === mid ? 'mid' : undefined)).map((s, k) => s ?? (undefined)) }),
  ];
  return [
    ...row(56, 0, 9, 4, 'find 41: mid is 37, too small, go right'),
    ...row(146, 5, 9, 7, 'mid is 64, too big, go left'),
    ...row(236, 5, 6, 5, 'mid is 41: found'),
  ];
}

function callStack() {
  return [
    text(4, 18, 'call stack, newest on top', 'start'),
    box(130, 64, 'fact(1)  n = 1', 150), text(215, 69, 'returns 1', 'start'),
    box(130, 118, 'fact(2)  n = 2', 150), text(215, 123, 'returns 2 × 1 = 2', 'start'),
    box(130, 172, 'fact(3)  n = 3', 150), text(215, 177, 'returns 3 × 2 = 6', 'start'),
    arrow([22, 150], [22, 84]), text(4, 168, 'newer', 'start'),
    text(180, 222, 'each call waits for the one above it'),
  ];
}

function listKinds() {
  const singly = (y, wrap) => [
    text(4, y - 26, wrap ? 'Circular: the last node points back to the first' : 'Singly: each node knows only the next', 'start'),
    text(4, y + 5, 'head', 'start'), arrow([40, y], [68, y]),
    ...[[68, '10', '•'], [162, '20', '•'], [256, '30', wrap ? '•' : '∅']].flatMap(([x, d, n]) => node(x, y, [d, n], 32)),
    arrow([116, y], [162, y]), arrow([210, y], [256, y]),
    ...(wrap ? [arrow([304, y + 15], [304, y + 40], [92, y + 40], [92, y + 16])] : []),
  ];
  return [
    ...singly(38, false),
    text(4, 98, 'Doubly: a link to the next and the previous', 'start'),
    text(4, 134, 'head', 'start'), arrow([40, 129], [62, 129]),
    ...[[62, '∅', '10', '•'], [158, '•', '20', '•'], [254, '•', '30', '∅']].flatMap(([x, p, d, n]) => node(x, 129, [p, d, n], 26)),
    arrow([140, 123], [158, 123]), arrow([158, 135], [140, 135]), arrow([236, 123], [254, 123]), arrow([254, 135], [236, 135]),
    ...singly(206, true),
  ];
}

function polyList() {
  return [
    text(35, 18, 'head'), arrow([35, 24], [35, 48]),
    ...[[20, '5', '2', '•'], [135, '4', '1', '•'], [250, '2', '0', '∅']].flatMap(([x, c, p, n]) => node(x, 65, [c, p, n], 30)),
    arrow([110, 65], [135, 65]), arrow([225, 65], [250, 65]),
    text(110, 100, 'coef | power | next'),
    text(180, 128, '5x² + 4x + 2, highest power first'),
  ];
}

function stackParts() {
  return [
    box(180, 66, '30', 100), box(180, 106, '20', 100), box(180, 146, '10', 100),
    text(236, 71, '← top', 'start'), text(236, 151, '← bottom', 'start'),
    text(4, 16, 'push 40', 'start'), arrow([20, 24], [20, 66], [128, 66]),
    text(300, 16, 'pop'), arrow([232, 56], [300, 56], [300, 22]),
    text(180, 190, 'last in, first out'),
  ];
}

function queueParts() {
  return [
    ...cells(70, 70, [10, 20, 30, 40], { w: 56, h: 36, under: ['front', '', '', 'rear'] }),
    arrow([348, 70], [298, 70]), text(322, 44, 'enqueue'),
    arrow([66, 70], [14, 70]), text(38, 44, 'dequeue'),
    text(180, 132, 'first in, first out'),
  ];
}

function circularQueue() {
  const at = (i) => [180 + 72 * Math.cos((i / 6) * 2 * Math.PI - Math.PI / 2), 100 + 64 * Math.sin((i / 6) * 2 * Math.PI - Math.PI / 2)];
  const items = ['', '', 20, 30, 40, ''];
  return [
    `<ellipse cx="180" cy="100" rx="72" ry="64" fill="none" stroke="#9aa39d" stroke-dasharray="4 5"/>`,
    ...items.flatMap((v, i) => {
      const [x, y] = at(i);
      return [`<rect x="${x - 22}" y="${y - 15}" width="44" height="30" fill="${v === '' ? '#fbf9f3' : HOT}" stroke="${INK}" stroke-width="2"/>`, text(x, y + 5, String(v)), text(x + (x > 180 ? 36 : x < 180 ? -36 : 0), y + (x === 180 ? (y < 100 ? -22 : 30) : 4), String(i))];
    }),
    text(180, 92, 'front = 2'), text(180, 112, 'rear = 4'),
    text(180, 224, 'after the last box comes box 0 again'),
  ];
}

function deque() {
  return [
    ...cells(76, 72, [10, 20, 30, 40], { w: 52, h: 34 }),
    arrow([10, 60], [74, 60]), text(10, 40, 'addFront', 'start'), arrow([74, 84], [10, 84]), text(10, 112, 'delFront', 'start'),
    arrow([350, 60], [286, 60]), text(350, 40, 'addRear', 'end'), arrow([286, 84], [350, 84]), text(350, 112, 'delRear', 'end'),
  ];
}

function priorityQueue() {
  return [
    ...cells(70, 70, [5, 10, 20, 30], { w: 56, h: 36, fills: [HOT], under: ['highest', '', '', 'lowest'] }),
    arrow([66, 70], [14, 70]), text(38, 44, 'remove'),
    text(180, 132, 'a smaller number means a higher priority'),
  ];
}

function hashTable() {
  const chains = { 0: [700], 1: [50, 85, 92], 3: [73, 101], 6: [76] };
  const rows = Array.from({ length: 7 }, (_, i) => {
    const y = 36 + i * 32;
    return [
      text(30, y + 5, String(i)),
      `<rect x="48" y="${y - 13}" width="40" height="26" fill="#fbf9f3" stroke="${INK}" stroke-width="2"/>`,
      ...(chains[i] ?? []).flatMap((key, k) => [
        ...(k === 0 ? [arrow([88, y], [118, y])] : [arrow([160 + (k - 1) * 70, y], [188 + (k - 1) * 70, y])]),
        `<rect x="${118 + k * 70}" y="${y - 13}" width="42" height="26" fill="#fbf9f3" stroke="${INK}" stroke-width="2"/>`,
        text(139 + k * 70, y + 5, String(key)),
      ]),
    ];
  });
  return [text(4, 14, 'slot = key mod 7, collisions chain', 'start'), ...rows.flat()];
}

function indexBlocks() {
  const blocks = [[5, 12, 18, 23], [37, 41, 59, 64], [78, 90]];
  return [
    text(48, 16, 'index'), text(220, 16, 'data blocks'),
    ...blocks.flatMap((b, i) => {
      const y = 50 + i * 50;
      return [
        ...cells(18, y, [b.at(-1)], { w: 60, h: 32 }),
        arrow([78, y], [130, y]),
        ...cells(132, y, b, { w: 38, h: 32 }),
      ];
    }),
    text(180, 202, 'the index keeps the last key of every block'),
  ];
}

function bstTree() {
  const at = { 50: [180, 0], 30: [120, 1], 70: [240, 1], 20: [90, 2], 40: [150, 2], 60: [210, 2], 80: [270, 2] };
  const y = (level) => 34 + level * 60;
  const edges = [[50, 30], [50, 70], [30, 20], [30, 40], [70, 60], [70, 80]];
  return [
    ...[0, 1, 2].flatMap((level) => guide(y(level), `Level ${level}`)),
    ...edges.map(([p, c]) => line([at[p][0], y(at[p][1])], [at[c][0], y(at[c][1])])),
    ...Object.entries(at).flatMap(([label, [x, level]]) => ball(x, y(level), label)),
    text(180, 168 + 22, 'left side smaller, right side bigger'),
  ];
}

function heapArray() {
  const keys = [50, 35, 40, 20, 5, 10];
  const at = [[180, 0], [120, 1], [240, 1], [90, 2], [150, 2], [210, 2]];
  const y = (level) => 34 + level * 60;
  return [
    ...[0, 1, 2].flatMap((level) => guide(y(level), `Level ${level}`)),
    ...keys.slice(1).map((_, k) => line([at[Math.floor(k / 2)][0], y(at[Math.floor(k / 2)][1])], [at[k + 1][0], y(at[k + 1][1])])),
    ...keys.flatMap((key, i) => ball(at[i][0], y(at[i][1]), key, i === 0 ? HOT : '#ffffff')),
    ...cells(42, 222, keys, { w: 46, h: 32, over: ['0', '1', '2', '3', '4', '5'] }),
    text(180, 276, 'the children of box i are boxes 2i + 1 and 2i + 2'),
  ];
}

function graphRep() {
  const at = [[50, 50], [140, 50], [50, 130], [140, 130]];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3]];
  const matrix = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => (edges.some(([a, b]) => (a === i && b === j) || (a === j && b === i)) ? 1 : 0)));
  return [
    ...edges.map(([a, b]) => line(at[a], at[b])),
    ...at.flatMap(([x, y], i) => ball(x, y, i)),
    text(240, 26, 'adjacency matrix'),
    ...[0, 1, 2, 3].flatMap((i) => [text(220 + i * 32, 56, String(i)), text(190, 76 + i * 28 + 5, String(i))]),
    ...matrix.flatMap((r, i) => cells(204, 76 + i * 28, r, { w: 32, h: 28, fills: r.map((x) => (x ? HOT : undefined)) })),
    text(180, 208, 'adjacency list'),
    text(180, 228, '0: 1 2 | 1: 0 3 | 2: 0 3 | 3: 1 2'),
    text(180, 250, 'matrix: n × n boxes. list: real edges only'),
  ];
}

function sortPasses() {
  const rows = [['start', [5, 3, 8, 1], []], ['pass 1', [3, 5, 1, 8], [3]], ['pass 2', [3, 1, 5, 8], [2, 3]], ['pass 3', [1, 3, 5, 8], [0, 1, 2, 3]]];
  return [
    ...rows.flatMap(([name, vals, done], i) => [text(10, 42 + i * 52 + 5, name, 'start'), ...cells(130, 42 + i * 52, vals, { w: 50, h: 36, fills: vals.map((_, k) => (done.includes(k) ? OK : undefined)) })]),
    text(180, 250, 'the biggest value settles at the end'),
  ];
}

function stringMemory() {
  return [
    ...cells(58, 56, ['c', 'a', 't', '\\0'], { w: 60, h: 38, over: ['s[0]', 's[1]', 's[2]', 's[3]'], under: [99, 97, 116, 0] }),
    text(180, 128, 'one character per box, then a hidden 0 at the end'),
  ];
}

function linearScan() {
  const keys = [8, 3, 9, 5, 7, 2];
  return [
    text(4, 20, 'find 5, starting at the left', 'start'),
    ...cells(48, 66, keys, { w: 44, h: 36, fills: keys.map((k, i) => (i === 3 ? HOT : i < 3 ? DIM : undefined)), over: [0, 1, 2, 3, 4, 5], under: ['no', 'no', 'no', 'found'] }),
    text(180, 124, 'one box at a time: n boxes, at most n checks'),
  ];
}

function arrayShift() {
  const row = (y, say, vals, fills) => [text(4, y - 28, say, 'start'), ...cells(55, y, vals, { w: 50, h: 34, fills })];
  return [
    ...row(52, 'insert 25 at position 2: start', [10, 20, 30, 40, ''], []),
    ...row(132, 'shift 40 and 30 one box to the right', [10, 20, '', 30, 40], [, , DIM, , ]),
    ...row(212, 'drop 25 into the gap', [10, 20, 25, 30, 40], [, , HOT, , ]),
  ];
}

function twoStacks() {
  const vals = [10, 20, 30, '', '', '', 60, 50];
  return [
    text(4, 20, 'one array of 8 boxes holds two stacks', 'start'),
    ...cells(20, 70, vals, { w: 40, h: 36, fills: vals.map((v, i) => (v === '' ? undefined : i < 3 ? OK : HOT)), over: [0, 1, 2, 3, 4, 5, 6, 7], under: ['', '', 'topA', '', '', '', 'topB', ''] }),
    text(4, 129, 'A grows right', 'start'), arrow([120, 124], [172, 124]),
    arrow([240, 124], [188, 124]), text(356, 129, 'B grows left', 'end'),
    text(180, 168, 'full only when the two tops meet'),
  ];
}

function stackLinked() {
  return [
    text(4, 20, 'the top of the stack is the head of the list', 'start'),
    text(4, 59, 'top', 'start'), arrow([32, 54], [56, 54]),
    ...[[56, '30', '•'], [144, '20', '•'], [232, '10', '∅']].flatMap(([x, d, n]) => node(x, 54, [d, n], 32)),
    arrow([104, 54], [144, 54]), arrow([192, 54], [232, 54]),
    text(180, 112, 'push and pop both work at the head: O(1)'),
  ];
}

function postfixEval() {
  const steps = [['2', [2]], ['3', [2, 3]], ['4', [2, 3, 4]], ['*', [2, 12]], ['+', [14]]];
  return [
    text(4, 18, 'evaluate 2 3 4 * + with a stack', 'start'),
    ...steps.flatMap(([tok, st], i) => {
      const x = 42 + i * 70;
      return [
        text(x, 52, tok), line([x - 28, 60], [x + 28, 60]),
        ...st.flatMap((v, k) => ['<rect x="' + (x - 22) + '" y="' + (152 - k * 32 - 14) + '" width="44" height="28" fill="' + (k === st.length - 1 ? HOT : '#fbf9f3') + '" stroke="' + INK + '" stroke-width="2"/>', text(x, 152 - k * 32 + 5, String(v))]),
      ];
    }),
    text(180, 192, 'a number is pushed; an operator pops two'),
  ];
}

function selectPasses() {
  const rows = [['start', [5, 3, 8, 1], []], ['pass 1', [1, 3, 8, 5], [0]], ['pass 2', [1, 3, 8, 5], [0, 1]], ['pass 3', [1, 3, 5, 8], [0, 1, 2, 3]]];
  return [
    ...rows.flatMap(([name, vals, done], i) => [text(10, 42 + i * 52 + 5, name, 'start'), ...cells(130, 42 + i * 52, vals, { w: 50, h: 36, fills: vals.map((_, k) => (done.includes(k) ? OK : undefined)) })]),
    text(180, 250, 'the smallest of the rest swaps to the front'),
  ];
}

function insertPasses() {
  const rows = [['start', [5, 3, 8, 1], [0]], ['insert 3', [3, 5, 8, 1], [0, 1]], ['insert 8', [3, 5, 8, 1], [0, 1, 2]], ['insert 1', [1, 3, 5, 8], [0, 1, 2, 3]]];
  return [
    ...rows.flatMap(([name, vals, done], i) => [text(10, 42 + i * 52 + 5, name, 'start'), ...cells(130, 42 + i * 52, vals, { w: 50, h: 36, fills: vals.map((_, k) => (done.includes(k) ? OK : undefined)) })]),
    text(180, 250, 'the left part stays sorted; slide the next in'),
  ];
}

function mergeSplit() {
  const group = (cx, vals, y) => cells(cx - (vals.length * 36) / 2, y, vals, { w: 36, h: 30 });
  return [
    text(4, 18, 'split', 'start'),
    ...group(180, [5, 3, 8, 1], 40),
    ...group(100, [5, 3], 90), ...group(260, [8, 1], 90),
    ...[60, 140, 220, 300].flatMap((cx, i) => group(cx, [[5], [3], [8], [1]][i], 140)),
    text(4, 188, 'merge', 'start'),
    ...group(100, [3, 5], 210), ...group(260, [1, 8], 210),
    ...group(180, [1, 3, 5, 8], 260),
  ];
}

function quickPartition() {
  return [
    text(4, 20, 'pivot = 5 (the last value)', 'start'),
    ...cells(55, 64, [7, 2, 9, 4, 5], { w: 50, h: 36, fills: [undefined, undefined, undefined, undefined, HOT] }),
    text(4, 120, 'after partition', 'start'),
    ...cells(55, 160, [2, 4, 5, 9, 7], { w: 50, h: 36, fills: [OK, OK, HOT, DIM, DIM], under: ['small', 'small', 'pivot', 'big', 'big'] }),
    text(180, 222, 'the pivot is in its final place; sort each side'),
  ];
}

function shellGaps() {
  const vals = [9, 5, 8, 1, 7, 3, 6, 2];
  const cx = (i) => 36 + i * 36 + 18;
  return [
    text(4, 18, 'gap 4: compare values four boxes apart', 'start'),
    ...[0, 1, 2, 3].map((i) => line([cx(i), 118], [cx(i), 100 - i * 16], [cx(i + 4), 100 - i * 16], [cx(i + 4), 118])),
    ...cells(36, 136, vals, { w: 36, h: 36 }),
    text(180, 204, 'then gap 2, then gap 1: nearly sorted'),
  ];
}

function radixPasses() {
  const rows = [['start', [170, 45, 75, 90]], ['ones digit', [170, 90, 45, 75]], ['tens digit', [45, 170, 75, 90]], ['hundreds digit', [45, 75, 90, 170]]];
  return [
    ...rows.flatMap(([name, vals], i) => [text(10, 42 + i * 52 + 5, name, 'start'), ...cells(130, 42 + i * 52, vals, { w: 52, h: 36, fills: i === 3 ? vals.map(() => OK) : undefined })]),
    text(180, 250, 'one digit at a time, right to left'),
  ];
}

function doublyList() {
  const y = 78;
  const xs = [20, 140, 260];
  const data = [[null, '10', '•'], ['•', '20', '•'], ['•', '30', null]];
  return [
    text(4, 18, 'each node holds prev, data and next', 'start'),
    text(65, 42, 'prev | data | next'),
    ...data.flatMap(([p, d, n], i) => node(xs[i], y, [p ?? '∅', d, n ?? '∅'], 30)),
    ...[0, 1].flatMap((i) => [arrow([xs[i] + 90, y - 6], [xs[i + 1], y - 6]), arrow([xs[i + 1], y + 6], [xs[i] + 90, y + 6])]),
    text(65, y + 52, 'head'), arrow([65, y + 38], [65, y + 17]),
    text(180, 160, 'next walks right, prev walks left'),
    text(180, 182, 'first prev and last next are ∅'),
  ];
}

function circularList() {
  const y = 78;
  const xs = [52, 152, 252];
  return [
    text(4, 18, 'the last node points back to the first', 'start'),
    text(84, 44, 'head'), arrow([84, 50], [84, y - 16]),
    ...[['10', '•'], ['20', '•'], ['30', '•']].flatMap(([d, n], i) => node(xs[i], y, [d, n], 32)),
    arrow([116, y], [152, y]), arrow([216, y], [252, y]),
    arrow([308, y + 15], [308, y + 44], [72, y + 44], [72, y + 16]),
    text(180, 150, 'no nullptr: stop when curr is head again'),
  ];
}

function listSearch() {
  const y = 66;
  const xs = [28, 128, 228];
  return [
    text(4, 18, 'find 30: walk from head, one node at a time', 'start'),
    ...['10', '20', '30'].flatMap((d, i) => [
      ...node(xs[i], y, [d, i < 2 ? '•' : '∅'], 32, i === 2 ? HOT : i < 2 ? DIM : '#fbf9f3'),
      text(xs[i] + 32, y + 40, ['no', 'no', 'found'][i]),
    ]),
    arrow([92, y], [128, y]), arrow([192, y], [228, y]),
    text(244, 36, 'curr'), arrow([244, 40], [244, y - 17]),
    text(180, 128, 'no index: O(n) checks at worst'),
  ];
}

function sequentialStop() {
  const keys = [5, 12, 18, 23, 37, 41, 59];
  return [
    text(4, 20, 'find 20 in a sorted list', 'start'),
    ...cells(24, 66, keys, { w: 46, h: 36, fills: keys.map((k, i) => (i === 3 ? HOT : i > 3 ? DIM : undefined)), over: [0, 1, 2, 3, 4, 5, 6], under: ['small', 'small', 'small', 'stop', '', '', ''] }),
    text(180, 124, '23 is bigger than 20: nothing later can match'),
  ];
}

export const diagrams = {
  'array-mem': hand('array-mem', 130, 'An array of five ints in memory: a[0] to a[4] sit side by side at addresses 1000, 1004, 1008, 1012 and 1016.', arrayMemory()),
  'grid-mem': hand('grid-mem', 232, 'A table with 2 rows and 3 columns stored row by row in memory, so row 0 comes first and row 1 follows.', gridMemory()),
  'bigo-chart': hand('bigo-chart', 256, 'How work grows with n: O(1) stays flat, O(log n) rises slowly, O(n) is a straight line and O(n squared) climbs steeply.', bigoChart()),
  'binary-steps': hand('binary-steps', 284, 'Binary search for 41 in ten sorted keys: the middle is 37, then 64, then 41, so each step drops half of the keys.', binarySteps()),
  'call-stack': hand('call-stack', 236, 'The call stack for fact(3): fact(3) calls fact(2), which calls fact(1). The answers 1, 2 and 6 come back in turn.', callStack()),
  'list-kinds': hand('list-kinds', 262, 'Three linked lists: singly, doubly and circular, drawn as nodes joined by arrows.', listKinds()),
  'poly-list': hand('poly-list', 140, 'The polynomial 5x squared plus 4x plus 2 as three linked nodes holding coefficient, power and next.', polyList()),
  'stack-parts': hand('stack-parts', 200, 'A stack holding 30, 20 and 10 with 30 on top. Push adds on top, pop takes from the top.', stackParts()),
  'queue-parts': hand('queue-parts', 146, 'A queue holding 10, 20, 30 and 40. New values join at the rear on the right; values leave from the front on the left.', queueParts()),
  'circular-queue': hand('circular-queue', 236, 'A circular queue of six boxes holding 20, 30 and 40 in boxes 2 to 4, with front at box 2 and rear at box 4.', circularQueue()),
  deque: hand('deque', 126, 'A deque holding 10, 20, 30 and 40 that adds and removes at both the front and the rear.', deque()),
  pqueue: hand('pqueue', 146, 'A priority queue kept in order: 5 has the highest priority and leaves first, 30 the lowest.', priorityQueue()),
  'hash-table': hand('hash-table', 262, 'A hash table of seven slots. Keys 50, 85 and 92 collide in slot 1 and form a chain; 73 and 101 share slot 3.', hashTable()),
  'index-blocks': hand('index-blocks', 216, 'An index with three entries, 23, 64 and 90, each pointing to a block of sorted data keys.', indexBlocks()),
  'bst-tree': hand('bst-tree', 214, 'A binary search tree with 50 at the root, 30 and 70 below it, then 20, 40, 60 and 80. Smaller values sit left, bigger values right.', bstTree()),
  'heap-array': hand('heap-array', 290, 'A max-heap of 50, 35, 40, 20, 5 and 10 drawn as a tree and stored in an array, with the biggest value at the root.', heapArray()),
  'graph-rep': hand('graph-rep', 266, 'A graph of four vertices with edges 0-1, 0-2, 1-3 and 2-3, shown as an adjacency matrix and an adjacency list.', graphRep()),
  'sort-passes': hand('sort-passes', 266, 'Bubble sort on 5, 3, 8, 1: after each pass the biggest unsorted value moves to the end, until the list reads 1, 3, 5, 8.', sortPasses()),
  'string-mem': hand('string-mem', 146, 'The string cat stored as the characters c, a and t followed by a hidden zero, with their codes 99, 97, 116 and 0.', stringMemory()),
  'linear-scan': hand('linear-scan', 130, 'Linear search for 5 in 8, 3, 9, 5, 7, 2: boxes are checked from the left until the 5 is found at position 3.', linearScan()),
  'array-shift': hand('array-shift', 244, 'Inserting 25 at position 2 of 10, 20, 30, 40: shift 30 and 40 one box right, then drop 25 into the gap.', arrayShift()),
  'two-stacks': hand('two-stacks', 184, 'Two stacks share one array of eight boxes: stack A grows from the left, stack B grows from the right, and it is full when the tops meet.', twoStacks()),
  'stack-linked': hand('stack-linked', 128, 'A stack kept as a linked list: top points to 30, then 20, then 10. Push and pop work at the head.', stackLinked()),
  'postfix-eval': hand('postfix-eval', 210, 'Evaluating 2 3 4 * + with a stack: 2, 3 and 4 are pushed, the star turns 3 and 4 into 12, the plus turns 2 and 12 into 14.', postfixEval()),
  'select-passes': hand('select-passes', 266, 'Selection sort on 5, 3, 8, 1: each pass swaps the smallest of the rest to the front, until the list reads 1, 3, 5, 8.', selectPasses()),
  'insert-passes': hand('insert-passes', 266, 'Insertion sort on 5, 3, 8, 1: the left part stays sorted while the next value slides into place.', insertPasses()),
  'merge-split': hand('merge-split', 284, 'Merge sort on 5, 3, 8, 1: split into halves down to single values, then merge pairs into 3, 5 and 1, 8, then 1, 3, 5, 8.', mergeSplit()),
  'quick-partition': hand('quick-partition', 240, 'Quick sort partition around pivot 5: smaller values go left, bigger values go right, and the pivot lands in its final place.', quickPartition()),
  'shell-gaps': hand('shell-gaps', 220, 'Shell sort on eight values with gap 4: values four boxes apart are compared, then the gap shrinks to 2 and 1.', shellGaps()),
  'radix-passes': hand('radix-passes', 266, 'Radix sort on 170, 45, 75, 90: sort by the ones digit, then tens, then hundreds, giving 45, 75, 90, 170.', radixPasses()),
  'doubly-list': hand('doubly-list', 198, 'A doubly linked list of 10, 20 and 30: every node holds prev, data and next, with arrows both ways between neighbours.', doublyList()),
  'circular-list': hand('circular-list', 166, 'A circular linked list of 10, 20 and 30: the last node points back to the first, so no pointer is nullptr.', circularList()),
  'list-search': hand('list-search', 140, 'Searching a linked list for 30: curr walks from head past 10 and 20 and stops at 30.', listSearch()),
  'sequential-stop': hand('sequential-stop', 136, 'Sequential search for 20 in 5, 12, 18, 23, 37, 41, 59: it stops at 23 because 23 is bigger than 20 and the list is sorted.', sequentialStop()),
};
