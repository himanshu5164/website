// Step-by-step lessons for arrays, searching, recursion, linked lists, polynomials, stacks,
// queues, expressions, hashing, indexing, heaps and search trees. Adapted from the author's DSC
// Exam Lab. A lesson is { title, fields, def, code, gen }: gen(values) returns frames
//   { key, say: {en, hi}, scene: [parts], rows: [[label, value]], state }
// where key lights a pseudocode line. Parts are drawn by visualizers/LabScene.jsx.

const S = (en, hi) => ({ en, hi: hi ?? en });
const L = (en, hi) => S(en, hi);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const fail = (en, hi) => {
  throw Object.assign(new Error(en), { say: S(en, hi) });
};
const cell = (v, s = '', tag = '') => ({ v: v ?? '', s, tag });
// a row of boxes; states and tags are keyed by index
const strip = (arr, states = {}, tags = {}, cap = null, more = {}) => ({ t: 'cells', cap, items: arr.map((v, i) => cell(v, states[i], tags[i])), ...more });
const row = (en, hi, value) => [S(en, hi), value];

function recorder() {
  const frames = [];
  return { frames, add: (key, say, scene, rows = [], state = '') => frames.push({ key, say, scene, rows, state }) };
}

const NUMBER = /^-?\d{1,3}$/;
export const parseList = (text, min, max) => {
  const parts = text.trim().split(/[\s,]+/).filter(Boolean);
  if (parts.length < min || parts.length > max || !parts.every((p) => NUMBER.test(p))) return null;
  return parts.map(Number);
};

/* ---------- arrays ---------- */
const INSERT_CODE = [
  ['n ← number of values in use', 'start'],
  ['for i ← n down to pos + 1', 'shift'],
  ['  a[i] ← a[i - 1]  (move right)', 'shift'],
  ['a[pos] ← value', 'place'],
  ['n ← n + 1', 'end'],
];
const DELETE_CODE = [
  ['n ← number of values in use', 'start'],
  ['value ← a[pos]', 'pick'],
  ['for i ← pos to n - 2', 'shift'],
  ['  a[i] ← a[i + 1]  (move left)', 'shift'],
  ['n ← n - 1', 'drop'],
];

const array = {
  title: S('Array: insert and delete', 'Array: insert aur delete'),
  fields: [
    { id: 'op', type: 'pick', label: S('Operation', 'Kya karna hai'), options: [['insert', S('Insert', 'Insert')], ['delete', S('Delete', 'Delete')]] },
    { id: 'where', type: 'pick', label: S('Where', 'Kahan'), options: [['begin', S('At beginning', 'Shuru mein')], ['end', S('At end', 'End mein')], ['any', S('Any position', 'Kisi position pe')]] },
    { id: 'pos', type: 'int', label: S('Position', 'Position'), min: 0, max: 5, show: (v) => v.where === 'any' },
    { id: 'value', type: 'int', label: S('Value', 'Value'), min: 0, max: 999, show: (v) => v.op === 'insert' },
  ],
  def: { op: 'insert', where: 'begin', pos: 2, value: 15 },
  code: (v) => (v.op === 'insert' ? INSERT_CODE : DELETE_CODE),
  gen(v) {
    const r = recorder();
    const cap = 6;
    const inserting = v.op === 'insert';
    const a = inserting ? [10, 20, 30, 40] : [10, 20, 30, 40, 50];
    let n = a.length;
    const last = inserting ? n : n - 1;
    const pos = v.where === 'begin' ? 0 : v.where === 'end' ? last : clamp(v.pos, 0, last);
    const shown = () => Array.from({ length: cap }, (_, i) => a[i] ?? '');
    let moves = 0;
    const rows = () => [row('Values in use (n)', 'Use mein values (n)', n), row('Position', 'Position', pos), row('Moves', 'Moves', moves)];
    const text = () => shown().filter((x) => x !== '').join(' ');
    r.add('start', S(`${n} values sit in ${cap} boxes. ${inserting ? `Insert ${v.value} at position ${pos}.` : `Delete the value at position ${pos}.`}`, `${cap} dabbon mein ${n} values hain. ${inserting ? `Position ${pos} pe ${v.value} daalo.` : `Position ${pos} wali value delete karo.`}`), [strip(shown(), {}, { [n]: inserting ? 'free' : '' }, 'a')], rows(), text());
    if (inserting) {
      for (let i = n; i > pos; i--) {
        a[i] = a[i - 1];
        moves++;
        r.add('shift', S(`Move ${a[i]} one step right: box ${i - 1} to box ${i}.`, `${a[i]} ko ek step right karo: dabba ${i - 1} se ${i}.`), [strip(shown(), { [i - 1]: 'rel', [i]: 'now' }, {}, 'a')], rows(), text());
      }
      a[pos] = v.value;
      n++;
      r.add('place', S(`Box ${pos} is free: write ${v.value} there.`, `Dabba ${pos} khali hai: ${v.value} likho.`), [strip(shown(), { [pos]: 'done' }, {}, 'a')], rows(), text());
      r.add('end', S(`n is now ${n}. ${moves} move(s). ${moves === 0 ? 'At the end nothing moves: O(1).' : 'Every value after the position moved: O(n).'}`, `n ab ${n}. ${moves} move. ${moves === 0 ? 'End mein kuch nahi hilta: O(1).' : 'Position ke baad ki har value hili: O(n).'}`), [strip(shown(), {}, {}, 'a')], rows(), text());
    } else {
      const gone = a[pos];
      r.add('pick', S(`Pick ${gone} at position ${pos}.`, `Position ${pos} pe ${gone} chuno.`), [strip(shown(), { [pos]: 'hi' }, {}, 'a')], rows(), text());
      for (let i = pos; i < n - 1; i++) {
        a[i] = a[i + 1];
        moves++;
        r.add('shift', S(`Move ${a[i]} one step left: box ${i + 1} to box ${i}.`, `${a[i]} ko ek step left karo: dabba ${i + 1} se ${i}.`), [strip(shown(), { [i + 1]: 'rel', [i]: 'now' }, {}, 'a')], rows(), text());
      }
      n--;
      a[n] = '';
      r.add('drop', S(`n is now ${n}. ${moves} move(s). ${moves === 0 ? 'At the end nothing moves: O(1).' : 'Every value after the position moved: O(n).'}`, `n ab ${n}. ${moves} move. ${moves === 0 ? 'End mein kuch nahi hilta: O(1).' : 'Position ke baad ki har value hili: O(n).'}`), [strip(shown(), {}, {}, 'a')], rows(), text());
    }
    return r.frames;
  },
};

const address = {
  title: S('Where an element sits in memory', 'Element memory mein kahan hai'),
  fields: [
    { id: 'R', type: 'int', label: S('Rows', 'Rows'), min: 2, max: 4 },
    { id: 'C', type: 'int', label: S('Columns', 'Columns'), min: 2, max: 5 },
    { id: 'i', type: 'int', label: S('Row i', 'Row i'), min: 0, max: 3 },
    { id: 'j', type: 'int', label: S('Column j', 'Column j'), min: 0, max: 4 },
    { id: 'base', type: 'int', label: S('Base address', 'Base address'), min: 0, max: 9999 },
    { id: 'size', type: 'int', label: S('Bytes per element', 'Ek element ke bytes'), min: 1, max: 8 },
  ],
  def: { R: 3, C: 4, i: 1, j: 2, base: 1000, size: 4 },
  code: [
    ['row-major: before ← i * C + j', 'rowBefore'],
    ['  address ← base + before * size', 'rowAddr'],
    ['column-major: before ← j * R + i', 'colBefore'],
    ['  address ← base + before * size  (columns)', 'colAddr'],
    ['C++ stores arrays row by row', 'end'],
  ],
  gen(v) {
    const { R, C, i, j, base, size } = v;
    if (i >= R || j >= C) fail(`Row i must be below ${R} and column j below ${C}.`, `Row i ${R} se chhota aur column j ${C} se chhota hona chahiye.`);
    const r = recorder();
    const grid = { t: 'grid', rows: R, cols: C, now: [i, j] };
    const memory = (order, before, cap) => strip(order.map(([a, b]) => `${a},${b}`), { ...Object.fromEntries(Array.from({ length: before }, (_, k) => [k, 'wait'])), [before]: 'now' }, Object.fromEntries(order.map((_, k) => [k, `${base + k * size}`])), cap);
    const byRow = Array.from({ length: R * C }, (_, k) => [Math.floor(k / C), k % C]);
    const byCol = Array.from({ length: R * C }, (_, k) => [k % R, Math.floor(k / R)]);
    const rowBefore = i * C + j;
    const colBefore = j * R + i;
    const rowAddr = base + rowBefore * size;
    const colAddr = base + colBefore * size;
    r.add('rowBefore', S(`Row by row: ${i} full row(s) of ${C}, plus ${j} more, so ${rowBefore} elements come before a[${i}][${j}].`, `Row by row: ${C} ki ${i} poori row, aur ${j} aur, toh a[${i}][${j}] se pehle ${rowBefore} elements.`), [grid, memory(byRow, rowBefore, S('Row-major memory (the number under a box is its address)', 'Row-major memory (dabbe ke neeche uska address)'))], [row('Row-major before', 'Row-major se pehle', rowBefore)], `${rowBefore}`);
    r.add('rowAddr', S(`Address = ${base} + ${rowBefore} × ${size} = ${rowAddr}.`, `Address = ${base} + ${rowBefore} × ${size} = ${rowAddr}.`), [grid, memory(byRow, rowBefore, S('Row-major memory', 'Row-major memory'))], [row('Row-major address', 'Row-major address', rowAddr)], `${rowAddr}`);
    r.add('colBefore', S(`Column by column: ${j} full column(s) of ${R}, plus ${i} more, so ${colBefore} elements come before it.`, `Column by column: ${R} ke ${j} poore column, aur ${i} aur, toh ${colBefore} elements pehle.`), [grid, memory(byCol, colBefore, S('Column-major memory', 'Column-major memory'))], [row('Column-major before', 'Column-major se pehle', colBefore)], `${colBefore}`);
    r.add('colAddr', S(`Address = ${base} + ${colBefore} × ${size} = ${colAddr}.`, `Address = ${base} + ${colBefore} × ${size} = ${colAddr}.`), [grid, memory(byCol, colBefore, S('Column-major memory', 'Column-major memory'))], [row('Column-major address', 'Column-major address', colAddr)], `${colAddr}`);
    r.add('end', S(`C++ uses row-major, so a[${i}][${j}] is at ${rowAddr}. No searching: one multiplication and one addition, O(1).`, `C++ row-major use karta hai, toh a[${i}][${j}] ${rowAddr} pe hai. Search nahi: ek multiply aur ek jod, O(1).`), [grid], [row('Row-major address', 'Row-major address', rowAddr)], `${rowAddr}`);
    return r.frames;
  },
};

/* ---------- searching ---------- */
const linear = {
  title: S('Linear search', 'Linear search'),
  fields: [
    { id: 'list', type: 'list', label: S('Values', 'Values'), min: 2, max: 10 },
    { id: 'target', type: 'int', label: S('Find', 'Dhoondho'), min: -999, max: 999 },
  ],
  def: { list: '42 7 19 88 3 56', target: 88 },
  code: [
    ['for i ← 0 to n - 1', 'check'],
    ['  if a[i] = target: return i', 'found'],
    ['return "not found"', 'missing'],
  ],
  gen(v) {
    const a = v.list;
    const r = recorder();
    let steps = 0;
    for (let i = 0; i < a.length; i++) {
      steps++;
      const seen = Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'out']));
      const rows = [row('Comparisons', 'Comparisons', steps)];
      r.add('check', S(`Is a[${i}] = ${a[i]} the same as ${v.target}?`, `Kya a[${i}] = ${a[i]}, ${v.target} ke barabar hai?`), [strip(a, { ...seen, [i]: 'now' }, { [i]: 'i' }, 'a')], rows, `i = ${i}`);
      if (a[i] === v.target) {
        r.add('found', S(`Yes: found ${v.target} at position ${i} after ${steps} comparison(s).`, `Haan: ${v.target} position ${i} pe mila, ${steps} comparison ke baad.`), [strip(a, { ...seen, [i]: 'done' }, { [i]: 'i' }, 'a')], rows, `found at ${i}`);
        return r.frames;
      }
    }
    r.add('missing', S(`Checked all ${a.length} boxes: ${v.target} is not in the array. Worst case: n comparisons, O(n).`, `Saare ${a.length} dabbe dekh liye: ${v.target} array mein nahi. Worst case: n comparisons, O(n).`), [strip(a, Object.fromEntries(a.map((_, k) => [k, 'out'])), {}, 'a')], [row('Comparisons', 'Comparisons', steps)], 'not found');
    return r.frames;
  },
};

// sequential search on a sorted list: like linear search, but it stops as soon as a value is bigger than the target
const sequential = {
  title: S('Sequential search on a sorted list', 'Sorted list pe sequential search'),
  fields: [
    { id: 'list', type: 'list', label: S('Values (sorted for you)', 'Values (hum sort kar denge)'), min: 2, max: 10 },
    { id: 'target', type: 'int', label: S('Find', 'Dhoondho'), min: -999, max: 999 },
  ],
  def: { list: '5 12 18 23 37 41 59', target: 20 },
  code: [
    ['for i ← 0 to n - 1', 'check'],
    ['  if a[i] = target: return i', 'found'],
    ['  if a[i] > target: stop, not found', 'early'],
    ['return "not found"', 'missing'],
  ],
  gen(v) {
    const a = [...v.list].sort((x, y) => x - y);
    const r = recorder();
    const all = Object.fromEntries(a.map((_, k) => [k, 'out']));
    let steps = 0;
    for (let i = 0; i < a.length; i++) {
      steps++;
      const seen = Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'out']));
      const rows = [row('Comparisons', 'Comparisons', steps)];
      r.add('check', S(`Is a[${i}] = ${a[i]} the same as ${v.target}?`, `Kya a[${i}] = ${a[i]}, ${v.target} ke barabar hai?`), [strip(a, { ...seen, [i]: 'now' }, { [i]: 'i' }, 'a')], rows, `i = ${i}`);
      if (a[i] === v.target) {
        r.add('found', S(`Yes: found ${v.target} at position ${i} after ${steps} comparison(s).`, `Haan: ${v.target} position ${i} pe mila, ${steps} comparison ke baad.`), [strip(a, { ...seen, [i]: 'done' }, { [i]: 'i' }, 'a')], rows, `found at ${i}`);
        return r.frames;
      }
      if (a[i] > v.target) {
        const saved = a.length - steps;
        r.add('early', S(`${a[i]} is bigger than ${v.target}, and the list is sorted, so ${v.target} cannot be further on. Stop: ${saved} box(es) never checked.`, `${a[i]}, ${v.target} se bada hai aur list sorted hai, toh ${v.target} aage nahi ho sakta. Ruko: ${saved} dabba dekha hi nahi.`), [strip(a, { ...all, [i]: 'hi' }, { [i]: 'i' }, 'a')], rows, 'not found');
        return r.frames;
      }
    }
    r.add('missing', S(`Checked all ${a.length} boxes: ${v.target} is bigger than every value, so it is not here. n comparisons, O(n).`, `Saare ${a.length} dabbe dekh liye: ${v.target} har value se bada hai, toh yahan nahi. n comparisons, O(n).`), [strip(a, all, {}, 'a')], [row('Comparisons', 'Comparisons', steps)], 'not found');
    return r.frames;
  },
};

const binary = {
  title: S('Binary search', 'Binary search'),
  fields: [
    { id: 'list', type: 'list', label: S('Values (sorted for you)', 'Values (hum sort kar denge)'), min: 2, max: 12 },
    { id: 'target', type: 'int', label: S('Find', 'Dhoondho'), min: -999, max: 999 },
  ],
  def: { list: '5 12 18 23 37 41 59 64 78 90', target: 41 },
  code: [
    ['low ← 0, high ← n - 1', 'start'],
    ['while low ≤ high', 'mid'],
    ['  mid ← (low + high) / 2', 'mid'],
    ['  if a[mid] = target: return mid', 'found'],
    ['  if a[mid] < target: low ← mid + 1', 'goRight'],
    ['  else high ← mid - 1', 'goLeft'],
    ['return "not found"', 'missing'],
  ],
  gen(v) {
    const a = [...v.list].sort((x, y) => x - y);
    const r = recorder();
    let low = 0;
    let high = a.length - 1;
    let steps = 0;
    const tags = (mid) => {
      const t = {};
      const put = (k, name) => (t[k] = t[k] ? `${t[k]}/${name}` : name);
      if (low <= high) put(low, 'low');
      if (mid !== null && mid >= 0) put(mid, 'mid');
      if (high >= 0 && low <= high) put(high, 'high');
      return t;
    };
    const dim = () => Object.fromEntries(a.map((_, k) => [k, k < low || k > high ? 'out' : '']).filter(([, s]) => s));
    r.add('start', S(`The values are sorted. low = 0 and high = ${high} cover the whole array.`, `Values sorted hain. low = 0 aur high = ${high} poora array cover karte hain.`), [strip(a, {}, tags(null), 'a')], [row('Comparisons', 'Comparisons', 0)], 'start');
    while (low <= high) {
      steps++;
      const mid = Math.floor((low + high) / 2);
      const rows = [row('Comparisons', 'Comparisons', steps), row('Left to search', 'Bacha hua', high - low + 1)];
      r.add('mid', S(`mid = (${low} + ${high}) / 2 = ${mid}. Compare a[${mid}] = ${a[mid]} with ${v.target}.`, `mid = (${low} + ${high}) / 2 = ${mid}. a[${mid}] = ${a[mid]} ko ${v.target} se compare karo.`), [strip(a, { ...dim(), [mid]: 'now' }, tags(mid), 'a')], rows, `${low}..${high}`);
      if (a[mid] === v.target) {
        r.add('found', S(`Equal: found ${v.target} at position ${mid}. Each step halves the search, so O(log n).`, `Barabar: ${v.target} position ${mid} pe mila. Har step search aadha karta hai, toh O(log n).`), [strip(a, { ...dim(), [mid]: 'done' }, tags(mid), 'a')], rows, `found at ${mid}`);
        return r.frames;
      }
      if (a[mid] < v.target) {
        low = mid + 1;
        r.add('goRight', S(`${a[mid]} is smaller than ${v.target}: everything up to ${mid} is too small. Set low = ${low}.`, `${a[mid]}, ${v.target} se chhota hai: ${mid} tak sab chhota. low = ${low}.`), [strip(a, dim(), tags(mid), 'a')], rows, `${low}..${high}`);
      } else {
        high = mid - 1;
        r.add('goLeft', S(`${a[mid]} is bigger than ${v.target}: everything from ${mid} on is too big. Set high = ${high}.`, `${a[mid]}, ${v.target} se bada hai: ${mid} se aage sab bada. high = ${high}.`), [strip(a, dim(), tags(mid), 'a')], rows, `${low}..${high}`);
      }
    }
    r.add('missing', S(`low passed high: ${v.target} is not in the array.`, `low, high se aage nikal gaya: ${v.target} array mein nahi.`), [strip(a, Object.fromEntries(a.map((_, k) => [k, 'out'])), {}, 'a')], [row('Comparisons', 'Comparisons', steps)], 'not found');
    return r.frames;
  },
};

/* ---------- recursion ---------- */
const recursion = {
  title: S('Recursion and the call stack', 'Recursion aur call stack'),
  fields: [
    { id: 'kind', type: 'pick', label: S('Function', 'Function'), options: [['factorial', S('factorial(n)', 'factorial(n)')], ['fibonacci', S('fib(n)', 'fib(n)')]] },
    { id: 'n', type: 'int', label: S('n (up to 6, up to 5 for fib)', 'n (6 tak, fib ke liye 5 tak)'), min: 1, max: 6 },
  ],
  def: { kind: 'factorial', n: 3 },
  code: (v) =>
    v.kind === 'factorial'
      ? [['fact(n)'], ['  if n ≤ 1: return 1', 'base'], ['  return n × fact(n - 1)', 'call', 'multiply'], ['  return the value', 'return']]
      : [['fib(n)'], ['  if n < 2: return n', 'base'], ['  return fib(n - 1) + fib(n - 2)', 'call', 'multiply'], ['  return the value', 'return']],
  gen(v) {
    const fib = v.kind === 'fibonacci';
    if (fib && v.n > 5) fail('Use n = 5 or less for fib: the calls grow very fast.', 'fib ke liye n = 5 ya kam lo: calls bahut tezi se badhti hain.');
    const name = fib ? 'fib' : 'fact';
    const r = recorder();
    const stack = [];
    let calls = 0;
    const show = (key, say, result = '') =>
      r.add(key, say, [{ t: 'calls', frames: stack.map((f, i) => ({ text: f, s: i === stack.length - 1 ? 'now' : 'wait' })).reverse() }], [row('Calls made', 'Ki gayi calls', calls), row('Stack depth', 'Stack depth', stack.length)], result);
    const run = (k) => {
      stack.push(`${name}(${k})`);
      calls++;
      show('call', S(`Call ${name}(${k}): a new frame goes on top of the call stack.`, `${name}(${k}) call karo: call stack ke upar naya frame.`));
      let value;
      if (k <= (fib ? 1 : 1)) {
        value = fib ? k : 1;
        show('base', S(`${name}(${k}) is the base case: it returns ${value} without calling anything.`, `${name}(${k}) base case hai: bina kisi call ke ${value} lautata hai.`));
      } else {
        const first = run(k - 1);
        const second = fib ? run(k - 2) : 1;
        value = fib ? first + second : k * first;
        show('multiply', S(fib ? `Back in ${name}(${k}): ${first} + ${second} = ${value}.` : `Back in ${name}(${k}): ${k} × ${first} = ${value}.`, fib ? `${name}(${k}) mein wapas: ${first} + ${second} = ${value}.` : `${name}(${k}) mein wapas: ${k} × ${first} = ${value}.`));
      }
      stack.pop();
      show('return', S(`${name}(${k}) returns ${value} and its frame is removed.`, `${name}(${k}) ${value} lautata hai aur uska frame hat jaata hai.`), `${value}`);
      return value;
    };
    const result = run(v.n);
    r.frames.at(-1).say = S(`Done: ${name}(${v.n}) = ${result}, after ${calls} call(s).${fib ? ' Many calls repeat the same work.' : ''}`, `Ho gaya: ${name}(${v.n}) = ${result}, ${calls} call ke baad.${fib ? ' Kai calls wahi kaam dohrati hain.' : ''}`);
    return r.frames;
  },
};

/* ---------- linked lists ---------- */
const list = {
  title: S('Linked list operations', 'Linked list operations'),
  fields: [
    { id: 'kind', type: 'pick', label: S('Kind of list', 'List ka type'), options: [['single', S('Singly', 'Singly')], ['double', S('Doubly', 'Doubly')], ['circular', S('Circular', 'Circular')]] },
    { id: 'op', type: 'pick', label: S('Operation', 'Kya karna hai'), options: [['traverse', S('Traverse', 'Traverse')], ['search', S('Search', 'Search')], ['insert', S('Insert', 'Insert')], ['delete', S('Delete', 'Delete')]] },
    { id: 'where', type: 'pick', label: S('Where', 'Kahan'), options: [['begin', S('At beginning', 'Shuru mein')], ['end', S('At end', 'End mein')], ['any', S('Any position', 'Kisi position pe')]], show: (v) => v.op === 'insert' || v.op === 'delete' },
    { id: 'pos', type: 'int', label: S('Position', 'Position'), min: 0, max: 4, show: (v) => (v.op === 'insert' || v.op === 'delete') && v.where === 'any' },
    { id: 'value', type: 'int', label: S('Value', 'Value'), min: 0, max: 999, show: (v) => v.op === 'insert' || v.op === 'search' },
  ],
  def: { kind: 'single', op: 'insert', where: 'any', pos: 2, value: 25 },
  code: (v) => {
    const wrap = v.kind === 'circular' ? 'curr ≠ head' : 'curr ≠ nullptr';
    if (v.op === 'traverse') return [['curr ← head', 'start'], [`while ${wrap}`, 'visit'], ['  visit curr', 'visit'], ['  curr ← curr.next', 'visit'], ['stop', 'end']];
    if (v.op === 'search') return [['curr ← head', 'start'], [`while ${wrap}`, 'compare'], ['  if curr.value = target: found', 'found'], ['  curr ← curr.next', 'compare'], ['not found', 'missing']];
    if (v.op === 'insert')
      return [['fresh ← new node holding value', 'make'], ['walk to the node before the place', 'walk'], ['fresh.next ← before.next', 'link1'], ...(v.kind === 'double' ? [['fresh.prev ← before, next.prev ← fresh', 'prev']] : []), ['before.next ← fresh  (or head ← fresh)', 'link2'], ['done', 'end']];
    return [['walk to the node before the one to delete', 'walk'], ['gone ← before.next', 'mark'], ['before.next ← gone.next  (or head ← head.next)', 'skip'], ...(v.kind === 'double' ? [['gone.next.prev ← before', 'prev']] : []), ['delete gone', 'free'], ['done', 'end']];
  },
  gen(v) {
    const r = recorder();
    const nodes = [10, 20, 30];
    const kind = v.kind;
    const view = (states = {}, tags = {}, extra = []) => [{ t: 'list', kind, nodes: nodes.map((x, i) => cell(x, states[i], tags[i])) }, ...extra];
    const rows = (walked) => [row('Nodes', 'Nodes', nodes.length), row('Steps walked', 'Chale hue steps', walked)];
    const text = () => nodes.join(' → ') || 'empty';
    let walked = 0;
    const visited = (k) => Object.fromEntries(Array.from({ length: k }, (_, i) => [i, 'out']));
    if (v.op === 'traverse') {
      r.add('start', S('curr starts at head, the first node.', 'curr head se, yaani pehle node se, shuru hota hai.'), view({ 0: 'now' }, { 0: 'curr' }), rows(0), text());
      nodes.forEach((x, i) => {
        walked = i + 1;
        r.add('visit', S(`Visit ${x}, then move curr to the next node.`, `${x} dekho, phir curr ko agle node pe le jao.`), view({ ...visited(i), [i]: 'now' }, { [i]: 'curr' }), rows(walked), text());
      });
      r.add('end', kind === 'circular' ? S('curr is back at head: stop. A circular list never reaches nullptr.', 'curr wapas head pe: ruko. Circular list kabhi nullptr tak nahi pahunchti.') : S('curr is nullptr: the end of the list.', 'curr nullptr hai: list khatam.'), view(visited(nodes.length)), rows(walked), text());
    } else if (v.op === 'search') {
      r.add('start', S(`Look for ${v.value}. curr starts at head.`, `${v.value} dhoondho. curr head se shuru.`), view({ 0: 'now' }, { 0: 'curr' }), rows(0), text());
      for (let i = 0; i < nodes.length; i++) {
        walked = i + 1;
        r.add('compare', S(`Is ${nodes[i]} the same as ${v.value}?`, `Kya ${nodes[i]}, ${v.value} ke barabar hai?`), view({ ...visited(i), [i]: 'now' }, { [i]: 'curr' }), rows(walked), text());
        if (nodes[i] === v.value) {
          r.add('found', S(`Found ${v.value} at position ${i}.`, `${v.value} position ${i} pe mila.`), view({ ...visited(i), [i]: 'done' }, { [i]: 'curr' }), rows(walked), `found at ${i}`);
          return r.frames;
        }
      }
      r.add('missing', S(`The end: ${v.value} is not in the list. O(n).`, `End: ${v.value} list mein nahi. O(n).`), view(visited(nodes.length)), rows(walked), 'not found');
    } else if (v.op === 'insert') {
      const k = v.where === 'begin' ? 0 : v.where === 'end' ? nodes.length : clamp(v.pos, 0, nodes.length);
      const fresh = () => ({ t: 'cells', cap: S('new node', 'naya node'), items: [cell(v.value, 'rel')] });
      r.add('make', S(`Make a new node holding ${v.value}. It is not in the list yet.`, `${v.value} wala naya node banao. Abhi list mein nahi hai.`), view({}, {}, [fresh()]), rows(0), text());
      const before = k - 1;
      if (k > 0) {
        for (let i = 0; i <= before; i++) {
          walked = i + 1;
          r.add('walk', S(`Walk to the node before position ${k}: now at ${nodes[i]}.`, `Position ${k} se pehle wale node tak chalo: abhi ${nodes[i]} pe.`), view({ ...visited(i), [i]: 'now' }, { [i]: 'before' }, [fresh()]), rows(walked), text());
        }
      } else if (kind === 'circular' && nodes.length) {
        for (let i = 0; i < nodes.length; i++) {
          walked = i + 1;
          r.add('walk', S(`Circular list: walk to the last node, ${nodes[i]}, to fix its link.`, `Circular list: link theek karne ke liye aakhri node, ${nodes[i]}, tak chalo.`), view({ ...visited(i), [i]: 'now' }, { [i]: 'last?' }, [fresh()]), rows(walked), text());
        }
      }
      const into = k < nodes.length ? nodes[k] : null;
      r.add('link1', S(`fresh.next takes what comes next: ${into === null ? (kind === 'circular' ? 'back to head' : 'nullptr') : into}.`, `fresh.next ko agla milta hai: ${into === null ? (kind === 'circular' ? 'wapas head' : 'nullptr') : into}.`), view(k > 0 ? { [before]: 'now' } : {}, k > 0 ? { [before]: 'before' } : {}, [fresh()]), rows(walked), text());
      if (kind === 'double') r.add('prev', S('Set the back links too: fresh.prev and the prev of the node after it.', 'Peeche ke links bhi: fresh.prev aur uske baad wale node ka prev.'), view({}, {}, [fresh()]), rows(walked), text());
      nodes.splice(k, 0, v.value);
      r.add('link2', S(k === 0 ? `head now points to the new node ${v.value}${kind === 'circular' ? ', and the last node points to it too' : ''}.` : `${nodes[k - 1]}.next now points to the new node ${v.value}. Two arrows changed, no value moved.`, k === 0 ? `head ab naye node ${v.value} ko point karta hai${kind === 'circular' ? ', aur aakhri node bhi use point karta hai' : ''}.` : `${nodes[k - 1]}.next ab naye node ${v.value} ko point karta hai. Do arrows badle, koi value nahi hili.`), view({ [k]: 'done' }), rows(walked), text());
      r.add('end', S(`Inserted. ${k === 0 && kind !== 'circular' ? 'At the beginning no walking was needed: O(1).' : 'Walking to the place costs O(n); the change itself is O(1).'}`, `Daal diya. ${k === 0 && kind !== 'circular' ? 'Shuru mein chalna nahi pada: O(1).' : 'Jagah tak chalne mein O(n); badlav khud O(1).'}`), view(), rows(walked), text());
    } else {
      const k = v.where === 'begin' ? 0 : v.where === 'end' ? nodes.length - 1 : clamp(v.pos, 0, nodes.length - 1);
      const gone = nodes[k];
      const goneBox = () => ({ t: 'cells', cap: S('removed node', 'hataya node'), items: [cell(gone, 'hi')] });
      if (k > 0) {
        for (let i = 0; i < k; i++) {
          walked = i + 1;
          r.add('walk', S(`Walk to the node before the one to delete: now at ${nodes[i]}.`, `Delete hone wale se pehle wale node tak chalo: abhi ${nodes[i]} pe.`), view({ ...visited(i), [i]: 'now' }, { [i]: 'before' }), rows(walked), text());
        }
      }
      r.add('mark', S(`The node to delete is ${gone}.`, `Delete hone wala node ${gone} hai.`), view({ [k]: 'hi' }, k > 0 ? { [k - 1]: 'before' } : { 0: 'head' }), rows(walked), text());
      nodes.splice(k, 1);
      r.add('skip', S(k === 0 ? `head moves to the next node. ${gone} is no longer reachable.` : `${nodes[k - 1]}.next skips ${gone} and points to what came after it.`, k === 0 ? `head agle node pe jaata hai. ${gone} tak ab pahunch nahi.` : `${nodes[k - 1]}.next, ${gone} ko chhod ke uske baad wale ko point karta hai.`), view({}, {}, [goneBox()]), rows(walked), text());
      if (kind === 'double') r.add('prev', S('Fix the back link of the node after it.', 'Uske baad wale node ka peeche wala link theek karo.'), view({}, {}, [goneBox()]), rows(walked), text());
      r.add('free', S(`delete frees the memory of ${gone}, so there is no leak.`, `delete ${gone} ki memory free karta hai, toh leak nahi.`), view(), rows(walked), text());
      r.add('end', S(`Deleted. ${k === 0 ? 'No walking was needed: O(1).' : 'Walking to the place costs O(n); the change itself is O(1).'}`, `Delete ho gaya. ${k === 0 ? 'Chalna nahi pada: O(1).' : 'Jagah tak chalne mein O(n); badlav khud O(1).'}`), view(), rows(walked), text());
    }
    return r.frames;
  },
};

/* ---------- polynomial addition ---------- */
const TERM = /^([+-]?)(\d*)x(?:\^(\d+))?$|^([+-]?)(\d+)$/;
export function parsePoly(text) {
  const parts = text.replace(/\s+/g, '').replace(/-/g, '+-').split('+').filter(Boolean);
  const terms = new Map();
  for (const p of parts) {
    const m = p.match(TERM);
    if (!m) return null;
    const [coef, power] = m[5] !== undefined ? [Number(`${m[4]}${m[5]}`), 0] : [Number(`${m[1]}${m[2] === '' ? 1 : m[2]}`), m[3] === undefined ? 1 : Number(m[3])];
    terms.set(power, (terms.get(power) ?? 0) + coef);
  }
  return terms.size && terms.size <= 5 ? [...terms].sort((a, b) => b[0] - a[0]) : null;
}
const termText = ([p, c]) => (p === 0 ? `${c}` : `${c === 1 ? '' : c === -1 ? '-' : c}x${p === 1 ? '' : `^${p}`}`);
const polyText = (terms) => (terms.length ? terms.map(termText).join(' + ').replace(/\+ -/g, '- ') : '0');

const poly = {
  title: S('Adding polynomials with linked lists', 'Linked list se polynomials jodna'),
  fields: [
    { id: 'a', type: 'text', label: S('First polynomial', 'Pehla polynomial') },
    { id: 'b', type: 'text', label: S('Second polynomial', 'Doosra polynomial') },
  ],
  def: { a: '5x^2 + 4x + 2', b: '3x^3 + 2x^2 + 1' },
  code: [
    ['p ← head of A, q ← head of B', 'start'],
    ['while p and q both have terms'],
    ['  if power(p) = power(q): add the coefficients', 'equal'],
    ['  else if power(p) > power(q): copy p', 'copyA'],
    ['  else copy q', 'copyB'],
    ['copy whatever terms are left', 'rest'],
    ['result is the sum', 'end'],
  ],
  gen(v) {
    const A = parsePoly(v.a);
    const B = parsePoly(v.b);
    if (!A || !B) fail('Write each polynomial like 5x^2 + 4x + 2 (up to 5 terms).', 'Har polynomial aise likho: 5x^2 + 4x + 2 (5 terms tak).');
    const r = recorder();
    const out = [];
    let p = 0;
    let q = 0;
    const scene = (cp, cq) => [
      strip(A.map(termText), cp === null ? {} : { [cp]: 'now' }, cp === null ? {} : { [cp]: 'p' }, 'A'),
      strip(B.map(termText), cq === null ? {} : { [cq]: 'now' }, cq === null ? {} : { [cq]: 'q' }, 'B'),
      strip(out.map(termText), out.length ? { [out.length - 1]: 'done' } : {}, {}, S('Sum', 'Jod')),
    ];
    const rows = () => [row('Terms in the sum', 'Jod ke terms', out.length)];
    r.add('start', S('p points at the first term of A, q at the first term of B. Both lists are in order of power.', 'p A ke pehle term pe, q B ke pehle term pe. Dono lists power ke order mein.'), scene(0, 0), rows(), polyText(out));
    while (p < A.length && q < B.length) {
      if (A[p][0] === B[q][0]) {
        const sum = A[p][1] + B[q][1];
        r.add('equal', S(`Same power ${A[p][0]}: add the coefficients ${A[p][1]} + ${B[q][1]} = ${sum}.`, `Power ${A[p][0]} same: coefficients ${A[p][1]} + ${B[q][1]} = ${sum} jodo.`), scene(p, q), rows(), polyText(out));
        if (sum !== 0) out.push([A[p][0], sum]);
        p++;
        q++;
      } else if (A[p][0] > B[q][0]) {
        out.push(A[p]);
        r.add('copyA', S(`Power ${A[p][0]} is bigger than ${B[q][0]}: copy the term ${termText(A[p])} from A.`, `Power ${A[p][0]}, ${B[q][0]} se bada: A se term ${termText(A[p])} copy karo.`), scene(p, q), rows(), polyText(out));
        p++;
      } else {
        out.push(B[q]);
        r.add('copyB', S(`Power ${B[q][0]} is bigger than ${A[p][0]}: copy the term ${termText(B[q])} from B.`, `Power ${B[q][0]}, ${A[p][0]} se bada: B se term ${termText(B[q])} copy karo.`), scene(p, q), rows(), polyText(out));
        q++;
      }
    }
    while (p < A.length || q < B.length) {
      const t = p < A.length ? A[p++] : B[q++];
      out.push(t);
      r.add('rest', S(`One list is finished: copy the left term ${termText(t)}.`, `Ek list khatam: bacha term ${termText(t)} copy karo.`), scene(null, null), rows(), polyText(out));
    }
    r.add('end', S(`Sum = ${polyText(out)}. Each list was walked once: O(m + n).`, `Jod = ${polyText(out)}. Har list ek baar chali: O(m + n).`), scene(null, null), rows(), polyText(out));
    return r.frames;
  },
};

/* ---------- stacks ---------- */
// "push 5, pop" -> [["push", 5], ["pop", null]]; null when an operation is unknown or misses its number
function parseOps(text, names, withValue) {
  const parts = text.split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
  if (!parts.length || parts.length > 14) return null;
  const ops = [];
  for (const part of parts) {
    const [name, value] = part.toLowerCase().split(/\s+/);
    if (!names.includes(name) || (withValue.includes(name) !== (value !== undefined)) || (value !== undefined && !NUMBER.test(value))) return null;
    ops.push([name, value === undefined ? null : Number(value)]);
  }
  return ops;
}

const stack = {
  title: S('Stack: push, pop, peek', 'Stack: push, pop, peek'),
  fields: [
    { id: 'cap', type: 'int', label: S('Size of the array', 'Array ki size'), min: 2, max: 6 },
    { id: 'ops', type: 'text', label: S('Operations (push 5, pop, peek)', 'Operations (push 5, pop, peek)') },
  ],
  def: { cap: 3, ops: 'push 10, push 20, push 30, push 40, pop, peek, pop, pop, pop' },
  code: [
    ['top ← -1', 'start'],
    ['push: if top = size - 1: overflow', 'overflow'],
    ['  else top ← top + 1, a[top] ← value', 'push'],
    ['pop: if top = -1: underflow', 'underflow'],
    ['  else value ← a[top], top ← top - 1', 'pop'],
    ['peek: read a[top], change nothing', 'peek'],
  ],
  gen(v) {
    const ops = parseOps(v.ops, ['push', 'pop', 'peek'], ['push']);
    if (!ops) fail('Write operations like push 10, pop, peek (up to 14).', 'Operations aise likho: push 10, pop, peek (14 tak).');
    const r = recorder();
    const items = [];
    const scene = (alarm = '', top = items.length - 1) => [{ t: 'stack', cap: v.cap, items: items.map((x, i) => cell(x, i === top && alarm === '' ? 'now' : alarm && i === top ? 'hi' : '')), alarm: alarm !== '' }];
    const rows = () => [row('top index', 'top index', items.length - 1), row('Values', 'Values', items.length)];
    r.add('start', S(`The stack has ${v.cap} boxes. top = -1 means empty.`, `Stack mein ${v.cap} dabbe hain. top = -1 matlab khali.`), scene(), rows(), 'empty');
    for (const [name, value] of ops) {
      if (name === 'push') {
        if (items.length === v.cap) {
          r.add('overflow', S(`Push ${value}: top is at the last box, so there is no room. OVERFLOW: nothing changes.`, `Push ${value}: top aakhri dabbe pe, jagah nahi. OVERFLOW: kuch nahi badalta.`), scene('hi'), rows(), `overflow ${value}`);
        } else {
          items.push(value);
          r.add('push', S(`Push ${value}: top moves up to ${items.length - 1} and ${value} is stored there.`, `Push ${value}: top ${items.length - 1} pe jaata hai aur ${value} wahan rakha jaata hai.`), scene(), rows(), items.join(' '));
        }
      } else if (name === 'pop') {
        if (!items.length) r.add('underflow', S('Pop: top is -1, so the stack is empty. UNDERFLOW: nothing to remove.', 'Pop: top -1 hai, stack khali. UNDERFLOW: hatane ko kuch nahi.'), scene('hi'), rows(), 'underflow');
        else {
          const x = items.pop();
          r.add('pop', S(`Pop: take ${x} from the top and move top down. Last in, first out.`, `Pop: top se ${x} lo aur top neeche karo. Last in, first out.`), scene(), rows(), items.join(' ') || 'empty');
        }
      } else if (!items.length) r.add('underflow', S('Peek on an empty stack: UNDERFLOW, there is no top value.', 'Khali stack pe peek: UNDERFLOW, top value nahi.'), scene('hi'), rows(), 'underflow');
      else r.add('peek', S(`Peek: the top value is ${items.at(-1)}. Nothing is removed.`, `Peek: top value ${items.at(-1)} hai. Kuch nahi hatta.`), scene(), rows(), items.join(' '));
    }
    return r.frames;
  },
};

const twostack = {
  title: S('Two stacks in one array', 'Ek array mein do stacks'),
  fields: [{ id: 'ops', type: 'text', label: S('Operations (push1 5, push2 9, pop1, pop2)', 'Operations (push1 5, push2 9, pop1, pop2)') }],
  def: { ops: 'push1 10, push1 20, push2 90, push2 80, push1 30, push2 70, push1 40, push2 60, push1 50, pop2, pop1' },
  code: [
    ['top1 ← -1, top2 ← size', 'start'],
    ['push1: if top1 + 1 = top2: overflow', 'overflow'],
    ['  else top1 ← top1 + 1, a[top1] ← value', 'push1'],
    ['push2: if top2 - 1 = top1: overflow', 'overflow'],
    ['  else top2 ← top2 - 1, a[top2] ← value', 'push2'],
    ['pop1, pop2: take the top, move it back', 'pop', 'underflow'],
  ],
  gen(v) {
    const ops = parseOps(v.ops, ['push1', 'push2', 'pop1', 'pop2'], ['push1', 'push2']);
    if (!ops) fail('Write operations like push1 5, push2 9, pop1 (up to 14).', 'Operations aise likho: push1 5, push2 9, pop1 (14 tak).');
    const size = 8;
    const a = Array(size).fill('');
    let top1 = -1;
    let top2 = size;
    const r = recorder();
    const scene = (states = {}) => [strip(a, states, { ...(top1 >= 0 ? { [top1]: 'top1' } : {}), ...(top2 < size ? { [top2]: 'top2' } : {}) }, S('One array of 8 boxes', 'Ek array, 8 dabbe'))];
    const rows = () => [row('top1', 'top1', top1), row('top2', 'top2', top2), row('Free boxes', 'Khali dabbe', top2 - top1 - 1)];
    r.add('start', S('Stack 1 grows from the left, stack 2 from the right. They share the free boxes in the middle.', 'Stack 1 left se badhta hai, stack 2 right se. Beech ke khali dabbe dono share karte hain.'), scene(), rows(), 'empty');
    for (const [name, value] of ops) {
      if (name.startsWith('push')) {
        if (top1 + 1 === top2) {
          r.add('overflow', S(`${name} ${value}: the two tops would meet, so the array is full. OVERFLOW.`, `${name} ${value}: dono top mil jaate, array full. OVERFLOW.`), scene(), rows(), 'overflow');
        } else if (name === 'push1') {
          a[++top1] = value;
          r.add('push1', S(`push1 ${value}: top1 moves right to ${top1}.`, `push1 ${value}: top1 right jaake ${top1} pe.`), scene({ [top1]: 'now' }), rows(), a.join(' '));
        } else {
          a[--top2] = value;
          r.add('push2', S(`push2 ${value}: top2 moves left to ${top2}.`, `push2 ${value}: top2 left jaake ${top2} pe.`), scene({ [top2]: 'now' }), rows(), a.join(' '));
        }
      } else if (name === 'pop1' ? top1 < 0 : top2 >= size) {
        r.add('underflow', S(`${name}: that stack is empty. UNDERFLOW.`, `${name}: woh stack khali hai. UNDERFLOW.`), scene(), rows(), 'underflow');
      } else if (name === 'pop1') {
        const x = a[top1];
        a[top1--] = '';
        r.add('pop', S(`pop1: take ${x} and move top1 back to ${top1}.`, `pop1: ${x} lo aur top1 wapas ${top1} pe.`), scene(), rows(), a.join(' '));
      } else {
        const x = a[top2];
        a[top2++] = '';
        r.add('pop', S(`pop2: take ${x} and move top2 back to ${top2}.`, `pop2: ${x} lo aur top2 wapas ${top2} pe.`), scene(), rows(), a.join(' '));
      }
    }
    return r.frames;
  },
};

/* ---------- expressions ---------- */
const RANK = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
const infix = {
  title: S('Infix to postfix', 'Infix se postfix'),
  fields: [{ id: 'expr', type: 'text', label: S('Expression (letters or digits, + - * / ^ and brackets)', 'Expression (akshar ya digits, + - * / ^ aur brackets)') }],
  def: { expr: 'K+L-M*N+(O^P)*W' },
  code: [
    ['for each symbol, left to right', 'start'],
    ['  operand: write it to the output', 'operand'],
    ['  "(": push it', 'open'],
    ['  ")": pop to the output until "("', 'close'],
    ['  operator: pop every stronger one first', 'pop'],
    ['    then push the operator', 'push'],
    ['end: pop everything left', 'flush'],
  ],
  gen(v) {
    const expr = v.expr.replace(/\s+/g, '');
    if (!expr || expr.length > 20 || !/^[A-Za-z0-9+\-*/^()]+$/.test(expr)) fail('Use up to 20 symbols: letters, digits, + - * / ^ and brackets.', '20 symbols tak: akshar, digits, + - * / ^ aur brackets.');
    let depth = 0;
    for (const c of expr) {
      depth += c === '(' ? 1 : c === ')' ? -1 : 0;
      if (depth < 0) fail('A closing bracket has no opening bracket.', 'Band bracket ka khula bracket nahi hai.');
    }
    if (depth) fail('An opening bracket is never closed.', 'Khula bracket kabhi band nahi hua.');
    const r = recorder();
    const ops = [];
    let out = '';
    const scene = (at) => [
      strip([...expr], at === null ? {} : { [at]: 'now' }, {}, S('Reading the expression', 'Expression padh rahe hain')),
      { t: 'stack', cap: 0, items: ops.map((x) => cell(x)), label: S('Operator stack', 'Operator stack') },
      strip([...out], out ? { [out.length - 1]: 'done' } : {}, {}, S('Output (postfix)', 'Output (postfix)')),
    ];
    const rows = () => [row('Output', 'Output', out || '—'), row('Stack', 'Stack', ops.join(' ') || 'empty')];
    r.add('start', S('Read the symbols from left to right. Operators wait on a stack, operands go straight to the output.', 'Symbols left se right padho. Operators stack pe wait karte hain, operands seedha output mein.'), scene(null), rows(), '—');
    [...expr].forEach((c, i) => {
      if (/[A-Za-z0-9]/.test(c)) {
        out += c;
        r.add('operand', S(`${c} is an operand: write it to the output.`, `${c} operand hai: output mein likho.`), scene(i), rows(), out);
      } else if (c === '(') {
        ops.push(c);
        r.add('open', S('Open bracket: push it. It stops operators below it from leaving early.', 'Khula bracket: push karo. Yeh neeche ke operators ko jaldi jaane se rokta hai.'), scene(i), rows(), out);
      } else if (c === ')') {
        while (ops.at(-1) !== '(') {
          out += ops.pop();
          r.add('close', S(`Close bracket: pop ${out.at(-1)} to the output.`, `Band bracket: ${out.at(-1)} ko output mein pop karo.`), scene(i), rows(), out);
        }
        ops.pop();
        r.add('close', S('Throw away the pair of brackets.', 'Brackets ki jodi hata do.'), scene(i), rows(), out);
      } else {
        while (ops.length && ops.at(-1) !== '(' && (RANK[ops.at(-1)] > RANK[c] || (RANK[ops.at(-1)] === RANK[c] && c !== '^'))) {
          out += ops.pop();
          r.add('pop', S(`${out.at(-1)} is stronger than or equal to ${c}: it goes to the output first.`, `${out.at(-1)}, ${c} se taqatwar ya barabar: pehle output mein.`), scene(i), rows(), out);
        }
        ops.push(c);
        r.add('push', S(`Push ${c}: it waits on the stack.`, `${c} push karo: stack pe wait karega.`), scene(i), rows(), out);
      }
    });
    while (ops.length) {
      out += ops.pop();
      r.add('flush', S(`End of the expression: pop ${out.at(-1)} to the output.`, `Expression khatam: ${out.at(-1)} ko output mein pop karo.`), scene(null), rows(), out);
    }
    r.add('flush', S(`Done. Postfix: ${out}. Each symbol is pushed and popped at most once: O(n).`, `Ho gaya. Postfix: ${out}. Har symbol zyada se zyada ek baar push aur pop: O(n).`), scene(null), rows(), out);
    return r.frames;
  },
};

const postfix = {
  title: S('Evaluate a postfix expression', 'Postfix expression ka value'),
  fields: [{ id: 'expr', type: 'text', label: S('Postfix (numbers and + - * /, spaces between)', 'Postfix (numbers aur + - * /, beech mein space)') }],
  def: { expr: '2 3 * 4 +' },
  code: [
    ['for each symbol, left to right', 'start'],
    ['  number: push it', 'push'],
    ['  operator: b ← pop, a ← pop', 'pop'],
    ['    push (a operator b)', 'apply'],
    ['the answer is the only value left', 'end'],
  ],
  gen(v) {
    const tokens = v.expr.trim().split(/\s+/);
    if (!tokens.length || tokens.length > 13 || !tokens.every((t) => /^\d{1,3}$/.test(t) || '+-*/'.includes(t) && t.length === 1)) fail('Use up to 13 symbols: numbers and + - * /, with spaces between.', '13 symbols tak: numbers aur + - * /, beech mein space.');
    const r = recorder();
    const st = [];
    const scene = (at, pair = null) => [strip(tokens, at === null ? {} : { [at]: 'now' }, {}, S('Reading the expression', 'Expression padh rahe hain')), { t: 'stack', cap: 0, items: st.map((x, i) => cell(x, pair && i >= st.length - pair ? 'rel' : '')), label: S('Stack', 'Stack') }];
    const rows = () => [row('Values on the stack', 'Stack ki values', st.length)];
    r.add('start', S('Numbers go on the stack. An operator takes the top two values.', 'Numbers stack pe jaate hain. Operator upar ki do values leta hai.'), scene(null), rows(), 'empty');
    tokens.forEach((t, i) => {
      if (/^\d+$/.test(t)) {
        st.push(Number(t));
        r.add('push', S(`${t} is a number: push it.`, `${t} number hai: push karo.`), scene(i), rows(), st.join(' '));
        return;
      }
      if (st.length < 2) fail(`The operator ${t} needs two values, but the stack has ${st.length}.`, `Operator ${t} ko do values chahiye, par stack mein ${st.length} hain.`);
      const b = st.pop();
      const a = st.pop();
      r.add('pop', S(`${t}: the first pop gives b = ${b}, the second gives a = ${a}. The order matters.`, `${t}: pehla pop b = ${b}, doosra a = ${a} deta hai. Order zaroori hai.`), scene(i), rows(), st.join(' ') || 'empty');
      if (t === '/' && b === 0) fail('Division by zero.', 'Zero se divide.');
      const value = t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b);
      st.push(value);
      r.add('apply', S(`Compute a ${t} b = ${a} ${t} ${b} = ${value} and push it back.`, `a ${t} b = ${a} ${t} ${b} = ${value} nikalo aur wapas push karo.`), scene(i, 1), rows(), st.join(' '));
    });
    if (st.length !== 1) fail('This is not a complete postfix expression: more than one value is left.', 'Yeh poora postfix expression nahi: ek se zyada value bachi.');
    r.add('end', S(`Done. The answer is ${st[0]}.`, `Ho gaya. Jawab ${st[0]} hai.`), scene(null), rows(), `${st[0]}`);
    return r.frames;
  },
};

/* ---------- queues ---------- */
const queue = {
  title: S('Queue: enqueue and dequeue', 'Queue: enqueue aur dequeue'),
  fields: [
    { id: 'kind', type: 'pick', label: S('Kind', 'Type'), options: [['linear', S('Simple array queue', 'Simple array queue')], ['circular', S('Circular queue', 'Circular queue')]] },
    { id: 'cap', type: 'int', label: S('Size of the array', 'Array ki size'), min: 3, max: 6 },
    { id: 'ops', type: 'text', label: S('Operations (enq 5, deq)', 'Operations (enq 5, deq)') },
  ],
  def: { kind: 'linear', cap: 4, ops: 'enq 10, enq 20, enq 30, deq, enq 40, enq 50, deq, deq, deq, deq' },
  code: (v) =>
    v.kind === 'linear'
      ? [['front ← 0, rear ← -1', 'start'], ['enq: if rear = size - 1: overflow', 'overflow'], ['  else rear ← rear + 1, a[rear] ← value', 'enq'], ['deq: if front > rear: underflow', 'underflow'], ['  else take a[front], front ← front + 1', 'deq']]
      : [['front ← 0, count ← 0', 'start'], ['enq: if count = size: overflow', 'overflow'], ['  else a[(front + count) mod size] ← value', 'enq'], ['deq: if count = 0: underflow', 'underflow'], ['  else take a[front], front ← (front + 1) mod size', 'deq']],
  gen(v) {
    const ops = parseOps(v.ops, ['enq', 'deq'], ['enq']);
    if (!ops) fail('Write operations like enq 10, deq (up to 14).', 'Operations aise likho: enq 10, deq (14 tak).');
    const circ = v.kind === 'circular';
    const a = Array(v.cap).fill('');
    let front = 0;
    let count = 0;
    let rear = -1; // linear queue only
    const r = recorder();
    const scene = (now = null, alarm = false) => {
      const states = {};
      for (let k = 0; k < count; k++) states[circ ? (front + k) % v.cap : front + k] = 'wait';
      if (now !== null) states[now] = alarm ? 'hi' : 'now';
      if (!circ) for (let k = 0; k < front; k++) states[k] = 'out';
      const tags = {};
      if (count || !circ) {
        tags[front] = 'front';
        const back = circ ? (front + count - 1 + v.cap) % v.cap : rear;
        if (back >= 0 && count) tags[back] = tags[back] ? `${tags[back]}/rear` : 'rear';
      }
      return [circ ? { t: 'ring', cells: a.map((x, i) => cell(x, states[i], tags[i])), alarm } : strip(a, states, tags, S('Queue array', 'Queue array'))];
    };
    const rows = () => [row('Values in the queue', 'Queue ki values', count), row('front', 'front', front), row(circ ? 'count' : 'rear', circ ? 'count' : 'rear', circ ? count : rear)];
    const text = () => (count ? Array.from({ length: count }, (_, k) => a[circ ? (front + k) % v.cap : front + k]).join(' ') : 'empty');
    r.add('start', S(circ ? 'The array is a ring: after the last box comes box 0 again.' : 'front and rear start at the beginning. Boxes in front of front are wasted once they are used.', circ ? 'Array ek ring hai: aakhri dabbe ke baad phir dabba 0.' : 'front aur rear shuru mein. front ke aage ke use hue dabbe waste ho jaate hain.'), scene(), rows(), 'empty');
    for (const [name, value] of ops) {
      if (name === 'enq') {
        const full = circ ? count === v.cap : rear === v.cap - 1;
        if (full) {
          r.add('overflow', S(circ ? `Enqueue ${value}: all ${v.cap} boxes are used. OVERFLOW.` : `Enqueue ${value}: rear is at the last box. OVERFLOW${front > 0 ? ` (even though ${front} box(es) in front are empty: this is why a circular queue is better)` : ''}.`, circ ? `Enqueue ${value}: saare ${v.cap} dabbe bhare. OVERFLOW.` : `Enqueue ${value}: rear aakhri dabbe pe. OVERFLOW${front > 0 ? ` (jabki aage ke ${front} dabbe khali hain: isiliye circular queue behtar hai)` : ''}.`), scene(null, true), rows(), 'overflow');
        } else {
          const at = circ ? (front + count) % v.cap : ++rear;
          a[at] = value;
          count++;
          r.add('enq', S(`Enqueue ${value}: it joins at the back, in box ${at}.`, `Enqueue ${value}: peeche juda, dabba ${at} mein.`), scene(at), rows(), text());
        }
      } else if (count === 0 || (!circ && front > rear)) {
        r.add('underflow', S('Dequeue: the queue is empty. UNDERFLOW.', 'Dequeue: queue khali hai. UNDERFLOW.'), scene(null, true), rows(), 'underflow');
      } else {
        const x = a[front];
        const was = front;
        count--;
        front = circ ? (front + 1) % v.cap : front + 1;
        if (circ) a[was] = '';
        r.add('deq', S(`Dequeue: ${x} leaves from the front (box ${was}), and front moves on. First in, first out.`, `Dequeue: ${x} front (dabba ${was}) se gaya, front aage badha. First in, first out.`), scene(null), rows(), text());
      }
    }
    return r.frames;
  },
};

const deque = {
  title: S('Deque: both ends', 'Deque: dono ends'),
  fields: [{ id: 'ops', type: 'text', label: S('Operations (addfront 5, addrear 7, delfront, delrear)', 'Operations (addfront 5, addrear 7, delfront, delrear)') }],
  def: { ops: 'addrear 20, addrear 30, addfront 10, addfront 5, delrear, delfront, delfront' },
  code: [
    ['addfront: put the value before the front', 'addfront'],
    ['addrear: put the value after the rear', 'addrear'],
    ['delfront: remove the front value', 'delfront'],
    ['delrear: remove the rear value', 'delrear'],
    ['empty deque: underflow', 'underflow'],
  ],
  gen(v) {
    const ops = parseOps(v.ops, ['addfront', 'addrear', 'delfront', 'delrear'], ['addfront', 'addrear']);
    if (!ops) fail('Write operations like addfront 5, delrear (up to 14).', 'Operations aise likho: addfront 5, delrear (14 tak).');
    const items = [];
    const r = recorder();
    const scene = (now = null) => [strip(items, now === null ? {} : { [now]: 'now' }, items.length ? { 0: 'front', [items.length - 1]: items.length === 1 ? 'front/rear' : 'rear' } : {}, S('Deque', 'Deque'))];
    const rows = () => [row('Values', 'Values', items.length)];
    r.add('addfront', S('A deque is open at both ends. It can act as a stack or as a queue.', 'Deque dono ends pe khula hai. Yeh stack ya queue ki tarah chal sakta hai.'), scene(), rows(), 'empty');
    for (const [name, value] of ops) {
      if (name === 'addfront') {
        items.unshift(value);
        r.add('addfront', S(`addfront ${value}: it becomes the new front.`, `addfront ${value}: yeh naya front banta hai.`), scene(0), rows(), items.join(' '));
      } else if (name === 'addrear') {
        items.push(value);
        r.add('addrear', S(`addrear ${value}: it becomes the new rear.`, `addrear ${value}: yeh naya rear banta hai.`), scene(items.length - 1), rows(), items.join(' '));
      } else if (!items.length) {
        r.add('underflow', S(`${name}: the deque is empty. UNDERFLOW.`, `${name}: deque khali hai. UNDERFLOW.`), scene(), rows(), 'underflow');
      } else if (name === 'delfront') {
        const x = items.shift();
        r.add('delfront', S(`delfront: ${x} leaves from the front.`, `delfront: ${x} front se gaya.`), scene(), rows(), items.join(' ') || 'empty');
      } else {
        const x = items.pop();
        r.add('delrear', S(`delrear: ${x} leaves from the rear.`, `delrear: ${x} rear se gaya.`), scene(), rows(), items.join(' ') || 'empty');
      }
    }
    return r.frames;
  },
};

const pqueue = {
  title: S('Priority queue', 'Priority queue'),
  fields: [{ id: 'ops', type: 'text', label: S('Operations (add 30, remove). A smaller number means higher priority.', 'Operations (add 30, remove). Chhota number matlab zyada priority.') }],
  def: { ops: 'add 30, add 10, add 20, add 5, remove, remove' },
  code: [
    ['add: find the first value with lower priority', 'find'],
    ['  insert before it, so the list stays in order', 'add'],
    ['remove: take the front, the highest priority', 'remove'],
    ['empty queue: underflow', 'underflow'],
  ],
  gen(v) {
    const parts = v.ops.split(/[,;]+/).map((s) => s.trim().toLowerCase()).filter(Boolean);
    const ops = parts.map((p) => p.split(/\s+/));
    if (!parts.length || parts.length > 14 || !ops.every(([n, x]) => (n === 'add' && NUMBER.test(x ?? '')) || (n === 'remove' && x === undefined))) fail('Write operations like add 30, remove (up to 14).', 'Operations aise likho: add 30, remove (14 tak).');
    const items = [];
    const r = recorder();
    const scene = (now = null) => [strip(items, now === null ? {} : { [now]: 'now' }, items.length ? { 0: 'highest' } : {}, S('Priority queue, best first', 'Priority queue, sabse achha pehle'))];
    const rows = () => [row('Values', 'Values', items.length)];
    r.add('find', S('The queue keeps its values in priority order. A smaller number means higher priority.', 'Queue values ko priority order mein rakhti hai. Chhota number matlab zyada priority.'), scene(), rows(), 'empty');
    for (const [name, x] of ops) {
      if (name === 'add') {
        const value = Number(x);
        let at = items.findIndex((y) => y > value);
        if (at < 0) at = items.length;
        r.add('find', S(`add ${value}: ${at < items.length ? `${items[at]} is the first one with lower priority, so ${value} goes before it` : 'nothing has lower priority, so it goes at the back'}.`, `add ${value}: ${at < items.length ? `${items[at]} pehla kam priority wala hai, toh ${value} uske pehle` : 'kisi ki priority kam nahi, toh peeche'}.`), scene(at < items.length ? at : null), rows(), items.join(' ') || 'empty');
        items.splice(at, 0, value);
        r.add('add', S(`${value} is in place. Arrival order does not matter, priority does.`, `${value} apni jagah pe. Aane ka order nahi, priority zaroori hai.`), scene(at), rows(), items.join(' '));
      } else if (!items.length) r.add('underflow', S('remove: the queue is empty. UNDERFLOW.', 'remove: queue khali hai. UNDERFLOW.'), scene(), rows(), 'underflow');
      else {
        const first = items.shift();
        r.add('remove', S(`remove: ${first} has the highest priority, so it leaves first.`, `remove: ${first} ki priority sabse zyada, toh woh pehle jaata hai.`), scene(), rows(), items.join(' ') || 'empty');
      }
    }
    return r.frames;
  },
};

/* ---------- hashing and indexing ---------- */
const hash = {
  title: S('Hashing and collisions', 'Hashing aur collisions'),
  fields: [
    { id: 'm', type: 'int', label: S('Table size m', 'Table size m'), min: 5, max: 11 },
    { id: 'list', type: 'list', label: S('Keys', 'Keys'), min: 2, max: 8 },
    { id: 'method', type: 'pick', label: S('When two keys collide', 'Do keys takrayein toh'), options: [['linear', S('Linear probing', 'Linear probing')], ['quad', S('Quadratic probing', 'Quadratic probing')], ['chain', S('Separate chaining', 'Separate chaining')]] },
  ],
  def: { m: 7, list: '50 700 76 85 92 73 101', method: 'linear' },
  code: (v) => [
    ['index ← key mod m', 'hash'],
    ['if the slot is free: store the key', 'place'],
    v.method === 'chain' ? ['else add the key to that slot\'s chain', 'chain'] : v.method === 'linear' ? ['else try index + 1, index + 2, ... (mod m)', 'probe'] : ['else try index + 1², index + 2², ... (mod m)', 'probe'],
    ['if no slot is free: table full', 'full'],
  ],
  gen(v) {
    const r = recorder();
    const slots = Array.from({ length: v.m }, () => []);
    let collisions = 0;
    const scene = (states = {}) => [{ t: 'slots', slots: slots.map((keys, i) => ({ keys, s: states[i] })), cap: S(`Hash table, m = ${v.m}`, `Hash table, m = ${v.m}`) }];
    const rows = () => [row('Keys stored', 'Store hui keys', slots.reduce((n, s) => n + s.length, 0)), row('Collisions', 'Collisions', collisions)];
    r.add('hash', S(`The table has ${v.m} slots. Each key goes to slot key mod ${v.m}.`, `Table mein ${v.m} slots. Har key slot key mod ${v.m} mein jaati hai.`), scene(), rows(), 'start');
    for (const key of v.list) {
      const home = ((key % v.m) + v.m) % v.m;
      r.add('hash', S(`${key} mod ${v.m} = ${home}: slot ${home}.`, `${key} mod ${v.m} = ${home}: slot ${home}.`), scene({ [home]: 'now' }), rows(), `${key} → ${home}`);
      if (!slots[home].length) {
        slots[home].push(key);
        r.add('place', S(`Slot ${home} is free: store ${key}.`, `Slot ${home} khali hai: ${key} rakho.`), scene({ [home]: 'done' }), rows(), `${key} at ${home}`);
        continue;
      }
      collisions++;
      if (v.method === 'chain') {
        slots[home].push(key);
        r.add('chain', S(`Slot ${home} is taken by ${slots[home][0]}: a collision. Chaining adds ${key} to the chain in that slot.`, `Slot ${home} mein ${slots[home][0]} hai: collision. Chaining ${key} ko us slot ki chain mein jodta hai.`), scene({ [home]: 'done' }), rows(), `${key} chained at ${home}`);
        continue;
      }
      let placed = false;
      for (let t = 1; t < v.m && !placed; t++) {
        const at = (home + (v.method === 'linear' ? t : t * t)) % v.m;
        const free = !slots[at].length;
        r.add('probe', S(`Collision at ${home}. Probe ${t}: slot ${at}${free ? ' is free' : ` holds ${slots[at][0]}`}.`, `${home} pe collision. Probe ${t}: slot ${at}${free ? ' khali hai' : ` mein ${slots[at][0]} hai`}.`), scene({ [home]: 'hi', [at]: free ? 'now' : 'rel' }), rows(), `${key} probing`);
        if (free) {
          slots[at].push(key);
          placed = true;
          r.add('place', S(`Store ${key} in slot ${at}.`, `${key} ko slot ${at} mein rakho.`), scene({ [at]: 'done' }), rows(), `${key} at ${at}`);
        }
      }
      if (!placed) r.add('full', S(`No free slot was found for ${key}: ${v.method === 'quad' ? 'quadratic probing can miss free slots, or ' : ''}the table is full.`, `${key} ke liye khali slot nahi mila: ${v.method === 'quad' ? 'quadratic probing khali slots chhod sakti hai, ya ' : ''}table full hai.`), scene({ [home]: 'hi' }), rows(), `${key} not stored`);
    }
    r.add('hash', S(`Done. ${collisions} collision(s). With few collisions a lookup is about O(1).`, `Ho gaya. ${collisions} collision. Kam collisions ho toh lookup lagbhag O(1).`), scene(), rows(), 'done');
    return r.frames;
  },
};

const indexed = {
  title: S('Indexed sequential search', 'Indexed sequential search'),
  fields: [
    { id: 'list', type: 'list', label: S('Keys (sorted for you)', 'Keys (hum sort kar denge)'), min: 4, max: 12 },
    { id: 'block', type: 'int', label: S('Block size', 'Block size'), min: 2, max: 5 },
    { id: 'target', type: 'int', label: S('Find', 'Dhoondho'), min: -999, max: 999 },
  ],
  def: { list: '5 12 18 23 37 41 59 64 78 90', block: 3, target: 59 },
  code: [
    ['index entry ← the last key of each block', 'start'],
    ['find the first index entry ≥ target', 'index'],
    ['scan only that block, key by key', 'scan'],
    ['found, or not found', 'found', 'missing'],
  ],
  gen(v) {
    const a = [...v.list].sort((x, y) => x - y);
    const blocks = [];
    for (let i = 0; i < a.length; i += v.block) blocks.push(a.slice(i, i + v.block));
    const entries = blocks.map((b) => b.at(-1));
    const r = recorder();
    const cut = Object.fromEntries(blocks.map((b, k) => [k * v.block, 'block']));
    const table = (states = {}) => ({ t: 'cells', cap: S('Index (last key of each block)', 'Index (har block ki aakhri key)'), items: entries.map((e, k) => cell(e, states[k], `block ${k + 1}`)) });
    const data = (states = {}, tags = {}) => strip(a, states, { ...cut, ...tags }, S('Data', 'Data'));
    let steps = 0;
    r.add('start', S(`The data is in blocks of ${v.block}. The index keeps the last key of every block.`, `Data ${v.block} ke blocks mein hai. Index har block ki aakhri key rakhta hai.`), [table(), data()], [row('Comparisons', 'Comparisons', 0)], 'start');
    let hit = -1;
    for (let k = 0; k < entries.length; k++) {
      steps++;
      const seen = Object.fromEntries(Array.from({ length: k }, (_, i) => [i, 'out']));
      r.add('index', S(`Index entry ${entries[k]}: is ${v.target} ≤ ${entries[k]}?${v.target <= entries[k] ? ' Yes: the key can only be in this block.' : ' No: go to the next entry.'}`, `Index entry ${entries[k]}: kya ${v.target} ≤ ${entries[k]}?${v.target <= entries[k] ? ' Haan: key sirf isi block mein ho sakti hai.' : ' Nahi: agli entry.'}`), [table({ ...seen, [k]: v.target <= entries[k] ? 'done' : 'now' }), data()], [row('Comparisons', 'Comparisons', steps)], `entry ${k + 1}`);
      if (v.target <= entries[k]) {
        hit = k;
        break;
      }
    }
    if (hit < 0) {
      r.add('missing', S(`${v.target} is bigger than every index entry: it is not in the data.`, `${v.target} har index entry se bada: data mein nahi.`), [table(), data()], [row('Comparisons', 'Comparisons', steps)], 'not found');
      return r.frames;
    }
    const start = hit * v.block;
    for (let i = start; i < start + blocks[hit].length; i++) {
      steps++;
      const outside = Object.fromEntries(a.map((_, k) => [k, k < start || k >= start + blocks[hit].length || k < i ? 'out' : '']).filter(([, s]) => s));
      r.add('scan', S(`Scan block ${hit + 1}: is ${a[i]} the same as ${v.target}?`, `Block ${hit + 1} scan karo: kya ${a[i]}, ${v.target} ke barabar?`), [table({ [hit]: 'done' }), data({ ...outside, [i]: 'now' })], [row('Comparisons', 'Comparisons', steps)], `at ${i}`);
      if (a[i] === v.target) {
        r.add('found', S(`Found ${v.target} at position ${i} after ${steps} comparison(s), instead of up to ${a.length}.`, `${v.target} position ${i} pe mila, ${steps} comparison mein, ${a.length} tak ke bajay.`), [table({ [hit]: 'done' }), data({ ...outside, [i]: 'done' })], [row('Comparisons', 'Comparisons', steps)], `found at ${i}`);
        return r.frames;
      }
    }
    r.add('missing', S(`The block has no ${v.target}: it is not in the data.`, `Block mein ${v.target} nahi: data mein nahi.`), [table({ [hit]: 'done' }), data()], [row('Comparisons', 'Comparisons', steps)], 'not found');
    return r.frames;
  },
};

/* ---------- heaps and search trees ---------- */
const treeOf = (a, i = 0) => (i < a.length ? [a[i], treeOf(a, 2 * i + 1), treeOf(a, 2 * i + 2)] : null);
const heap = {
  title: S('Max-heap: insert and remove the top', 'Max-heap: insert aur top hatana'),
  fields: [
    { id: 'list', type: 'list', label: S('Values to insert', 'Insert karne ki values'), min: 2, max: 8 },
    { id: 'removes', type: 'int', label: S('Then remove the top this many times', 'Phir top itni baar hatao'), min: 0, max: 4 },
  ],
  def: { list: '20 35 10 50 5 40', removes: 2 },
  code: [
    ['insert: put the value at the end', 'add'],
    ['  while the parent is smaller: swap up', 'up'],
    ['remove: take the root', 'top'],
    ['  move the last value to the root', 'move'],
    ['  while a child is bigger: swap down', 'down'],
    ['the biggest value is always at the top', 'done'],
  ],
  gen(v) {
    const a = [];
    const r = recorder();
    let swaps = 0;
    const scene = (marks = {}) => [strip(a, marks, {}, S('The heap in an array', 'Heap array mein')), { t: 'tree', tree: treeOf(a), marks: Object.keys(marks).map((k) => a[Number(k)]) }];
    const rows = () => [row('Values', 'Values', a.length), row('Swaps', 'Swaps', swaps)];
    for (const x of v.list) {
      a.push(x);
      let i = a.length - 1;
      r.add('add', S(`Insert ${x}: put it in the first free box, box ${i}.`, `${x} insert karo: pehle khali dabbe, dabba ${i}, mein rakho.`), scene({ [i]: 'now' }), rows(), a.join(' '));
      while (i > 0 && a[(i - 1) >> 1] < a[i]) {
        const p = (i - 1) >> 1;
        [a[i], a[p]] = [a[p], a[i]];
        swaps++;
        r.add('up', S(`The parent is smaller: swap ${a[i]} and ${a[p]}. ${a[p]} climbs up.`, `Parent chhota hai: ${a[i]} aur ${a[p]} swap karo. ${a[p]} upar chadhta hai.`), scene({ [p]: 'now', [i]: 'rel' }), rows(), a.join(' '));
        i = p;
      }
    }
    for (let k = 0; k < v.removes && a.length; k++) {
      const top = a[0];
      r.add('top', S(`Remove the top: ${top} is the biggest value.`, `Top hatao: ${top} sabse badi value hai.`), scene({ 0: 'hi' }), rows(), a.join(' '));
      const last = a.pop();
      if (!a.length) {
        r.add('move', S(`${top} was the only value: the heap is empty.`, `${top} akeli value thi: heap khali.`), scene(), rows(), 'empty');
        break;
      }
      a[0] = last;
      r.add('move', S(`Move the last value ${last} to the root.`, `Aakhri value ${last} ko root pe laao.`), scene({ 0: 'now' }), rows(), a.join(' '));
      let i = 0;
      for (;;) {
        let big = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c] > a[big]) big = c;
        if (big === i) break;
        [a[i], a[big]] = [a[big], a[i]];
        swaps++;
        r.add('down', S(`A child is bigger: swap ${a[i]} and ${a[big]}. ${a[i]} climbs up, ${a[big]} sinks.`, `Ek child bada hai: ${a[i]} aur ${a[big]} swap karo. ${a[i]} upar, ${a[big]} neeche.`), scene({ [i]: 'now', [big]: 'rel' }), rows(), a.join(' '));
        i = big;
      }
    }
    r.add('done', S(`Done. The biggest value is ${a[0] ?? 'gone'}. Insert and remove cost O(log n).`, `Ho gaya. Sabse badi value ${a[0] ?? 'nahi'}. Insert aur remove O(log n).`), scene(), rows(), a.join(' ') || 'empty');
    return r.frames;
  },
};

const bst = {
  title: S('Binary search tree: insert and search', 'Binary search tree: insert aur search'),
  fields: [
    { id: 'list', type: 'list', label: S('Tree to start with', 'Shuru ka tree'), min: 2, max: 8 },
    { id: 'op', type: 'pick', label: S('Operation', 'Kya karna hai'), options: [['insert', S('Insert', 'Insert')], ['search', S('Search', 'Search')]] },
    { id: 'value', type: 'int', label: S('Value', 'Value'), min: 0, max: 999 },
  ],
  def: { list: '50 30 70 20 40 60', op: 'insert', value: 35 },
  code: [
    ['start at the root', 'start'],
    ['if value < node: go left', 'left'],
    ['if value > node: go right', 'right'],
    ['empty place: insert here (or not found)', 'insert', 'missing'],
    ['equal: found', 'found'],
  ],
  gen(v) {
    let root = null;
    const put = (x) => {
      const node = [x, null, null];
      if (!root) return (root = node);
      let at = root;
      for (;;) {
        const side = x < at[0] ? 1 : 2;
        if (x === at[0]) return null;
        if (!at[side]) {
          at[side] = node;
          return node;
        }
        at = at[side];
      }
    };
    v.list.forEach(put);
    const r = recorder();
    const rows = (steps) => [row('Nodes visited', 'Dekhe gaye nodes', steps)];
    const scene = (marks) => [{ t: 'tree', tree: root, marks }];
    const path = [];
    r.add('start', S(`${v.op === 'insert' ? 'Insert' : 'Search for'} ${v.value}. Start at the root ${root[0]}.`, `${v.value} ${v.op === 'insert' ? 'insert karo' : 'dhoondho'}. Root ${root[0]} se shuru.`), scene([root[0]]), rows(0), 'root');
    let at = root;
    while (at) {
      path.push(at[0]);
      if (v.value === at[0]) {
        r.add('found', S(v.op === 'insert' ? `${v.value} is already here. A search tree keeps no duplicates.` : `Found ${v.value} after ${path.length} node(s).`, v.op === 'insert' ? `${v.value} pehle se hai. Search tree mein duplicate nahi.` : `${v.value} ${path.length} node ke baad mila.`), scene([...path]), rows(path.length), `found`);
        return r.frames;
      }
      const left = v.value < at[0];
      r.add(left ? 'left' : 'right', S(`${v.value} is ${left ? 'smaller' : 'bigger'} than ${at[0]}: go ${left ? 'left' : 'right'}.`, `${v.value}, ${at[0]} se ${left ? 'chhota' : 'bada'} hai: ${left ? 'left' : 'right'} jao.`), scene([...path]), rows(path.length), `at ${at[0]}`);
      at = at[left ? 1 : 2];
    }
    if (v.op === 'insert') {
      put(v.value);
      r.add('insert', S(`An empty place: ${v.value} becomes a new leaf here. Nothing else moves. O(height).`, `Khali jagah: ${v.value} yahan naya leaf banta hai. Kuch aur nahi hilta. O(height).`), scene([...path, v.value]), rows(path.length), 'inserted');
    } else r.add('missing', S(`An empty place: ${v.value} is not in the tree.`, `Khali jagah: ${v.value} tree mein nahi.`), scene([...path]), rows(path.length), 'not found');
    return r.frames;
  },
};

/* ---------- Big-O ---------- */
const fmt = (n) => n.toLocaleString('en-US');
const halvings = (n) => {
  const ks = [];
  for (let k = n; k >= 1; k = Math.floor(k / 2)) ks.push(k);
  return ks;
};
// rows: [{ label, value, s }]; every bar is drawn against max
const bars = (cap, rows, max) => ({ t: 'bars', cap, rows: rows.map((x) => ({ ...x, text: fmt(x.value) })), max: max ?? Math.max(...rows.map((x) => x.value)) });

const bigo = {
  title: S('Count the work in a loop', 'Loop ka kaam gino'),
  fields: [
    { id: 'kind', type: 'pick', label: S('Code shape', 'Code ka shape'), options: [['constant', S('No loop: O(1)', 'Loop nahi: O(1)')], ['linear', S('One loop: O(n)', 'Ek loop: O(n)')], ['quadratic', S('Loop in a loop: O(n²)', 'Loop ke andar loop: O(n²)')], ['halving', S('Halving: O(log n)', 'Aadha karna: O(log n)')], ['nlogn', S('Loop with halving inside: O(n log n)', 'Loop ke andar aadha karna: O(n log n)')]] },
    { id: 'n', type: 'int', label: S('n (1 to 12)', 'n (1 se 12)'), min: 1, max: 12 },
  ],
  def: { kind: 'linear', n: 6 },
  code: (v) =>
    ({
      constant: [['x ← a[0]  (one operation)', 'work'], ['stop', 'end']],
      linear: [['for i ← 0 to n - 1', 'loop'], ['  work  (one operation)', 'work'], ['stop', 'end']],
      quadratic: [['for i ← 0 to n - 1', 'loop'], ['  for j ← 0 to n - 1', 'inner'], ['    work  (one operation)', 'work'], ['stop', 'end']],
      halving: [['k ← n', 'start'], ['while k ≥ 1', 'loop'], ['  work  (one operation)', 'work'], ['  k ← k / 2', 'half'], ['stop', 'end']],
      nlogn: [['for i ← 0 to n - 1', 'loop'], ['  k ← n', 'start'], ['  while k ≥ 1', 'inner'], ['    work  (one operation)', 'work'], ['    k ← k / 2', 'half'], ['stop', 'end']],
    })[v.kind],
  gen(v) {
    const { kind, n } = v;
    const r = recorder();
    let ops = 0;
    const rows = () => [row('Operations so far', 'Ab tak ke operations', ops), row('n', 'n', n)];
    const idx = Array.from({ length: n }, (_, i) => i);
    const loopStrip = (i) => strip(idx, { ...Object.fromEntries(idx.filter((k) => k < i).map((k) => [k, 'done'])), ...(i < n ? { [i]: 'now' } : {}) }, {}, S('Outer loop: i', 'Bahar ka loop: i'));
    const ks = halvings(n);
    const halfStrip = (at) => strip(ks, { ...Object.fromEntries(ks.map((_, k) => [k, k < at ? 'done' : '']).filter(([, s]) => s)), [at]: 'now' }, {}, S('k: n, n/2, n/4 ... down to 1', 'k: n, n/2, n/4 ... 1 tak'));
    const finish = (en, hi) => r.add('end', S(`n = ${n}: ${ops} operation(s). ${en}`, `n = ${n}: ${ops} operation. ${hi}`), [kind === 'quadratic' ? { t: 'grid', rows: n, cols: n, now: [-1, -1], done: idx.flatMap((i) => idx.map((j) => [i, j])) } : strip(kind === 'halving' ? ks : idx, Object.fromEntries((kind === 'halving' ? ks : idx).map((_, k) => [k, 'done'])), {}, null)], rows(), `${ops} operations`);
    if (kind === 'constant') {
      ops = 1;
      r.add('work', S('One operation. It costs the same for n = 6 or n = 1,000,000.', 'Ek operation. n = 6 ho ya n = 1,000,000, kharcha same.'), [strip(['a[0]'], { 0: 'now' }, {}, null)], rows(), '1 operation');
      finish('The work does not depend on n: O(1).', 'Kaam n pe depend nahi karta: O(1).');
    } else if (kind === 'linear') {
      for (let i = 0; i < n; i++) {
        ops++;
        r.add('work', S(`i = ${i}: one operation (${ops} so far).`, `i = ${i}: ek operation (ab tak ${ops}).`), [loopStrip(i)], rows(), `i = ${i}`);
      }
      finish('The work grows in step with n: O(n). Double n and the work doubles.', 'Kaam n ke saath badhta hai: O(n). n double toh kaam double.');
    } else if (kind === 'quadratic') {
      const done = [];
      for (let i = 0; i < n; i++) {
        r.add('loop', S(`Outer loop: i = ${i}. The inner loop will run ${n} times.`, `Bahar ka loop: i = ${i}. Andar ka loop ${n} baar chalega.`), [{ t: 'grid', rows: n, cols: n, now: [i, 0], done: [...done], mark: i }], rows(), `i = ${i}`);
        for (let j = 0; j < n; j++) {
          ops++;
          r.add('work', S(`i = ${i}, j = ${j}: one operation (${ops} so far).`, `i = ${i}, j = ${j}: ek operation (ab tak ${ops}).`), [{ t: 'grid', rows: n, cols: n, now: [i, j], done: [...done] }], rows(), `i = ${i}, j = ${j}`);
          done.push([i, j]);
        }
      }
      finish(`n × n = ${n * n}: O(n²). Double n and the work becomes 4 times.`, `n × n = ${n * n}: O(n²). n double toh kaam 4 guna.`);
    } else if (kind === 'halving') {
      r.add('start', S(`k starts at n = ${n}.`, `k, n = ${n} se shuru hota hai.`), [halfStrip(0)], rows(), `k = ${n}`);
      ks.forEach((k, at) => {
        ops++;
        r.add('work', S(`k = ${k}: one operation.`, `k = ${k}: ek operation.`), [halfStrip(at)], rows(), `k = ${k}`);
        r.add('half', S(`k becomes ${Math.floor(k / 2)}${k === 1 ? ': below 1, the loop stops' : ''}.`, `k ${Math.floor(k / 2)} ban jaata hai${k === 1 ? ': 1 se neeche, loop ruk gaya' : ''}.`), [halfStrip(at)], rows(), `k = ${Math.floor(k / 2)}`);
      });
      finish('Each step halves the work, so the steps are about log n: O(log n). Double n and you add just one step.', 'Har step kaam aadha karta hai, toh steps lagbhag log n: O(log n). n double toh sirf ek step aur.');
    } else {
      for (let i = 0; i < n; i++) {
        r.add('loop', S(`Outer loop: i = ${i}. The halving loop runs ${ks.length} times.`, `Bahar ka loop: i = ${i}. Aadha karne wala loop ${ks.length} baar chalega.`), [loopStrip(i), halfStrip(0)], rows(), `i = ${i}`);
        ks.forEach((k, at) => {
          ops++;
          r.add('work', S(`i = ${i}, k = ${k}: one operation (${ops} so far).`, `i = ${i}, k = ${k}: ek operation (ab tak ${ops}).`), [loopStrip(i), halfStrip(at)], rows(), `i = ${i}, k = ${k}`);
        });
      }
      finish(`n × (log n steps) = ${n} × ${ks.length}: O(n log n). The cost of good sorting.`, `n × (log n steps) = ${n} × ${ks.length}: O(n log n). Achhi sorting ka kharcha.`);
    }
    return r.frames;
  },
};

const growth = {
  title: S('How fast does the work grow?', 'Kaam kitni tezi se badhta hai?'),
  fields: [{ id: 'n', type: 'int', label: S('n (2 to 1000)', 'n (2 se 1000)'), min: 2, max: 1000 }],
  def: { n: 16 },
  code: [
    ['O(1): the work does not depend on n', 'c1'],
    ['O(log n): halve n again and again', 'clog'],
    ['O(n): touch every value once', 'cn'],
    ['O(n log n): halve inside a loop', 'cnlog'],
    ['O(n²): a loop inside a loop', 'csq'],
    ['now double n and compare', 'double'],
  ],
  gen(v) {
    const n = v.n;
    const of = (m) => [1, Math.ceil(Math.log2(m)), m, m * Math.ceil(Math.log2(m)), m * m];
    const names = [S('O(1)', 'O(1)'), S('O(log n)', 'O(log n)'), S('O(n)', 'O(n)'), S('O(n log n)', 'O(n log n)'), S('O(n²)', 'O(n²)')];
    const now = of(n);
    const after = of(2 * n);
    const keys = ['c1', 'clog', 'cn', 'cnlog', 'csq'];
    const says = [
      [`O(1): ${now[0]} step, whatever n is.`, `O(1): ${now[0]} step, n chahe jo ho.`],
      [`O(log n): halving ${fmt(n)} again and again takes ${now[1]} steps.`, `O(log n): ${fmt(n)} ko baar baar aadha karne mein ${now[1]} steps.`],
      [`O(n): one step per value, ${fmt(now[2])} steps.`, `O(n): har value ka ek step, ${fmt(now[2])} steps.`],
      [`O(n log n): ${fmt(n)} × ${now[1]} = ${fmt(now[3])} steps.`, `O(n log n): ${fmt(n)} × ${now[1]} = ${fmt(now[3])} steps.`],
      [`O(n²): ${fmt(n)} × ${fmt(n)} = ${fmt(now[4])} steps.`, `O(n²): ${fmt(n)} × ${fmt(n)} = ${fmt(now[4])} steps.`],
    ];
    const r = recorder();
    const max = now[4];
    const rows = (k) => names.slice(0, k + 1).map((name, i) => [name, fmt(now[i])]);
    for (let k = 0; k < 5; k++) {
      r.add(keys[k], S(says[k][0], says[k][1]), [bars(S(`Work for n = ${fmt(n)} (every bar uses one scale)`, `n = ${fmt(n)} ka kaam (har bar ek hi scale pe)`), names.slice(0, k + 1).map((name, i) => ({ label: name, value: now[i], s: i === k ? 'now' : '' })), max)], rows(k), fmt(now[k]));
    }
    const ratio = after.map((x, i) => `${fmt(now[i])} → ${fmt(x)}`).join(', ');
    r.add('double', S(`Double n to ${fmt(2 * n)}. O(1) stays put, O(log n) adds one step, O(n) doubles, O(n log n) a little more than doubles and O(n²) becomes 4 times. ${ratio}.`, `n ko double karke ${fmt(2 * n)} karo. O(1) wahi, O(log n) mein ek step aur, O(n) double, O(n log n) double se thoda zyada aur O(n²) 4 guna. ${ratio}.`), [bars(S(`Work for n = ${fmt(2 * n)}`, `n = ${fmt(2 * n)} ka kaam`), names.map((name, i) => ({ label: name, value: after[i], s: 'now' })))], names.map((name, i) => [name, `${fmt(now[i])} → ${fmt(after[i])}`]), `n = ${fmt(2 * n)}`);
    return r.frames;
  },
};

const race = {
  title: S('Linear search against binary search', 'Linear search aur binary search ki race'),
  fields: [{ id: 'n', type: 'int', label: S('Biggest n (10 to 1,000,000)', 'Sabse bada n (10 se 1,000,000)'), min: 10, max: 1000000 }],
  def: { n: 1000000 },
  code: [
    ['linear search: up to n comparisons', 'lin'],
    ['binary search: up to log2(n) + 1 comparisons', 'bin'],
    ['multiply n by 10 and race again', 'more'],
  ],
  gen(v) {
    const sizes = [];
    for (let s = 10; s <= v.n; s *= 10) sizes.push(s);
    if (!sizes.includes(v.n)) sizes.push(v.n);
    const worst = (n) => Math.floor(Math.log2(n)) + 1;
    const r = recorder();
    const rows = (n) => [row('n', 'n', fmt(n)), row('Linear, worst case', 'Linear, worst case', fmt(n)), row('Binary, worst case', 'Binary, worst case', worst(n))];
    for (const n of sizes) {
      r.add('lin', S(`n = ${fmt(n)}. Linear search may check every value: ${fmt(n)} comparisons.`, `n = ${fmt(n)}. Linear search har value dekh sakta hai: ${fmt(n)} comparisons.`), [bars(S('Comparisons in the worst case', 'Worst case mein comparisons'), [{ label: 'Linear', value: n, s: 'now' }], n)], rows(n), `linear ${fmt(n)}`);
      r.add('bin', S(`Binary search halves the range each time: at most ${worst(n)} comparisons.`, `Binary search har baar range aadhi karta hai: zyada se zyada ${worst(n)} comparisons.`), [bars(S('Comparisons in the worst case', 'Worst case mein comparisons'), [{ label: 'Linear', value: n, s: '' }, { label: 'Binary', value: worst(n), s: 'done' }], n)], rows(n), `binary ${worst(n)}`);
    }
    const n = sizes.at(-1);
    r.add('more', S(`At n = ${fmt(n)}, binary search is about ${fmt(Math.round(n / worst(n)))} times fewer comparisons. Each ×10 in n adds only about 3 steps to binary search. Binary search needs sorted data.`, `n = ${fmt(n)} pe binary search ke comparisons lagbhag ${fmt(Math.round(n / worst(n)))} guna kam. n ×10 hone pe binary search mein sirf lagbhag 3 steps badhte hain. Binary search ko sorted data chahiye.`), [bars(S('Comparisons in the worst case', 'Worst case mein comparisons'), [{ label: 'Linear', value: n, s: '' }, { label: 'Binary', value: worst(n), s: 'done' }], n)], rows(n), 'done');
    return r.frames;
  },
};

const cases = {
  title: S('Best, average and worst case', 'Best, average aur worst case'),
  fields: [
    { id: 'list', type: 'list', label: S('Values', 'Values'), min: 3, max: 10 },
    { id: 'case', type: 'pick', label: S('Which input', 'Kaunsa input'), options: [['best', S('Best: the value is first', 'Best: value pehli hai')], ['average', S('Average: the value is in the middle', 'Average: value beech mein hai')], ['worst', S('Worst: the value is last', 'Worst: value aakhri hai')], ['missing', S('Worst: the value is missing', 'Worst: value hai hi nahi')]] },
  ],
  def: { list: '42 7 19 88 3 56', case: 'best' },
  code: [
    ['for i ← 0 to n - 1', 'check'],
    ['  if a[i] = target: stop', 'found'],
    ['not found after n comparisons', 'missing'],
    ['the number of comparisons is the cost', 'bound'],
  ],
  gen(v) {
    const a = v.list;
    const target = { best: a[0], average: a[Math.floor(a.length / 2)], worst: a.at(-1), missing: Math.max(...a) + 1 }[v.case];
    const r = recorder();
    let steps = 0;
    const rows = () => [row('Comparisons', 'Comparisons', steps), row('Best case', 'Best case', 1), row('Worst case', 'Worst case', a.length)];
    let at = -1;
    for (let i = 0; i < a.length && at < 0; i++) {
      steps++;
      r.add('check', S(`Is a[${i}] = ${a[i]} the same as ${target}?`, `Kya a[${i}] = ${a[i]}, ${target} ke barabar hai?`), [strip(a, { ...Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'out'])), [i]: 'now' }, { [i]: 'i' }, `target = ${target}`)], rows(), `i = ${i}`);
      if (a[i] === target) {
        at = i;
        r.add('found', S(`Yes: found after ${steps} comparison(s).`, `Haan: ${steps} comparison ke baad mila.`), [strip(a, { ...Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'out'])), [i]: 'done' }, { [i]: 'i' }, `target = ${target}`)], rows(), `found at ${i}`);
      }
    }
    if (at < 0) r.add('missing', S(`${target} is not in the array: all ${a.length} values were checked.`, `${target} array mein nahi: saare ${a.length} values dekhe.`), [strip(a, Object.fromEntries(a.map((_, k) => [k, 'out'])), {}, `target = ${target}`)], rows(), 'not found');
    const verdict = {
      best: [`Best case: ${steps} comparison. Big-Ω(1) is a lower bound: no input is faster than this.`, `Best case: ${steps} comparison. Big-Ω(1) lower bound hai: koi input isse tez nahi.`],
      average: [`Average case: about n / 2 = ${steps} comparisons, so the work still grows with n: Big-Θ(n).`, `Average case: lagbhag n / 2 = ${steps} comparisons, toh kaam phir bhi n ke saath badhta hai: Big-Θ(n).`],
      worst: [`Worst case: ${steps} comparisons = n. Big-O(n) is an upper bound: no input is slower.`, `Worst case: ${steps} comparisons = n. Big-O(n) upper bound hai: koi input isse dheema nahi.`],
      missing: [`Worst case: ${steps} comparisons = n. Big-O(n) is an upper bound: no input is slower.`, `Worst case: ${steps} comparisons = n. Big-O(n) upper bound hai: koi input isse dheema nahi.`],
    }[v.case];
    r.add('bound', S(verdict[0], verdict[1]), [strip(a, {}, {}, `target = ${target}`)], rows(), `${steps} comparison${steps === 1 ? '' : 's'}`);
    return r.frames;
  },
};

/* ---------- strings ---------- */
const WORD = /^[A-Za-z]+$/;
const needWord = (word, max) => {
  if (!WORD.test(word) || word.length > max) fail(`Type 1 to ${max} letters, with no spaces or digits.`, `1 se ${max} akshar likho, space ya digits ke bina.`);
  return word;
};

const chars = {
  title: S('Characters are numbers', 'Characters numbers hain'),
  fields: [
    { id: 'word', type: 'text', label: S('A word (up to 8 letters)', 'Ek word (8 akshar tak)') },
    { id: 'op', type: 'pick', label: S('Show', 'Dikhao'), options: [['codes', S('The code of each letter', 'Har akshar ka code')], ['upper', S('Turn into capitals', 'Capital banao')]] },
  ],
  def: { word: 'cab', op: 'codes' },
  code: (v) =>
    v.op === 'codes'
      ? [['for i ← 0 to length - 1', 'next'], ['  code ← the number stored for s[i]', 'code'], ['  place in the alphabet ← code - 97 (or 65)', 'alpha'], ['the string ends with the hidden code 0', 'end']]
      : [['for i ← 0 to length - 1', 'next'], ['  if s[i] is lowercase: code ← code - 32', 'upper'], ['the string ends with the hidden code 0', 'end']],
  gen(v) {
    const word = needWord(v.word, 8);
    const r = recorder();
    const letters = [...word];
    const shown = [];
    const scene = (at, tail = false) => [
      strip(tail ? [...letters, '\\0'] : letters, at === null ? {} : { [at]: 'now' }, {}, S('The string', 'String')),
      strip(shown, shown.length ? { [shown.length - 1]: 'done' } : {}, {}, S(v.op === 'codes' ? 'Their codes' : 'After the change', v.op === 'codes' ? 'Unke codes' : 'Badlav ke baad')),
    ];
    const rows = () => [row('Characters read', 'Padhe characters', shown.length)];
    r.add('next', S(`"${word}" is ${letters.length} characters. The computer keeps a number for each one.`, `"${word}" mein ${letters.length} characters. Computer har ek ka number rakhta hai.`), scene(null), rows(), word);
    letters.forEach((c, i) => {
      const code = c.charCodeAt(0);
      const lower = code >= 97;
      if (v.op === 'codes') {
        shown.push(code);
        r.add('code', S(`'${c}' is stored as the number ${code}.`, `'${c}' number ${code} ke roop mein store hota hai.`), scene(i), rows(), `${c} = ${code}`);
        const idx = code - (lower ? 97 : 65);
        r.add('alpha', S(`${code} - ${lower ? 97 : 65} = ${idx}: letter number ${idx} of the alphabet, counting from 0. This is how 26 boxes can count letters.`, `${code} - ${lower ? 97 : 65} = ${idx}: alphabet ka ${idx} number ka akshar, 0 se ginte hue. Isi se 26 dabbe akshar gin sakte hain.`), scene(i), rows(), `${c} → ${idx}`);
      } else {
        const up = lower ? String.fromCharCode(code - 32) : c;
        shown.push(up);
        r.add('upper', S(lower ? `'${c}' is ${code}. ${code} - 32 = ${code - 32}, which is '${up}'. Capitals sit exactly 32 below.` : `'${c}' is already a capital: no change.`, lower ? `'${c}' ka code ${code}. ${code} - 32 = ${code - 32}, yaani '${up}'. Capitals theek 32 neeche hain.` : `'${c}' pehle se capital hai: badlav nahi.`), scene(i), rows(), up);
      }
    });
    r.add('end', S(`Every string ends with a hidden character, code 0, written '\\0'. "${word}" has ${letters.length} characters and uses ${letters.length + 1} bytes.`, `Har string ek chhupe character, code 0, '\\0' pe khatam hoti hai. "${word}" mein ${letters.length} characters aur ${letters.length + 1} bytes.`), scene(null, true), rows(), word);
    return r.frames;
  },
};

const palindrome = {
  title: S('Palindrome: two fingers', 'Palindrome: do ungliyan'),
  fields: [{ id: 'word', type: 'text', label: S('A word (up to 12 letters)', 'Ek word (12 akshar tak)') }],
  def: { word: 'racecar' },
  code: [
    ['i ← 0, j ← length - 1', 'start'],
    ['while i < j: compare s[i] and s[j]', 'compare'],
    ['  if they differ: not a palindrome', 'mismatch'],
    ['  else i ← i + 1, j ← j - 1', 'match'],
    ['no pair differed: palindrome', 'yes'],
  ],
  gen(v) {
    const word = needWord(v.word, 12).toLowerCase();
    const r = recorder();
    const n = word.length;
    const letters = [...word];
    const out = {};
    const scene = (i, j, extra = {}) => [strip(letters, { ...out, ...(i < j || extra.touch ? { [i]: 'now', [j]: 'now' } : {}), ...extra.states }, { [i]: 'i', [j]: i === j ? 'i/j' : 'j' }, null)];
    r.add('start', S(`One finger at the first letter (i = 0), one at the last (j = ${n - 1}).`, `Ek ungli pehle akshar pe (i = 0), ek aakhri pe (j = ${n - 1}).`), scene(0, n - 1), [row('Pairs matched', 'Match hui jodiyan', 0)], `i = 0, j = ${n - 1}`);
    let i = 0;
    let j = n - 1;
    let matched = 0;
    while (i < j) {
      const same = letters[i] === letters[j];
      r.add('compare', S(`Compare s[${i}] = '${letters[i]}' with s[${j}] = '${letters[j]}'.`, `s[${i}] = '${letters[i]}' ko s[${j}] = '${letters[j]}' se compare karo.`), scene(i, j), [row('Pairs matched', 'Match hui jodiyan', matched)], `${letters[i]} vs ${letters[j]}`);
      if (!same) {
        r.add('mismatch', S(`'${letters[i]}' and '${letters[j]}' differ: "${word}" is not a palindrome. Stop at once.`, `'${letters[i]}' aur '${letters[j]}' alag hain: "${word}" palindrome nahi. Turant ruko.`), scene(i, j, { states: { [i]: 'hi', [j]: 'hi' }, touch: true }), [row('Pairs matched', 'Match hui jodiyan', matched)], 'not a palindrome');
        return r.frames;
      }
      matched++;
      out[i] = 'done';
      out[j] = 'done';
      r.add('match', S(`They match. Move the fingers inwards: i = ${i + 1}, j = ${j - 1}.`, `Match hua. Ungliyan andar lao: i = ${i + 1}, j = ${j - 1}.`), scene(i + 1, j - 1, { touch: false }), [row('Pairs matched', 'Match hui jodiyan', matched)], `i = ${i + 1}, j = ${j - 1}`);
      i++;
      j--;
    }
    r.add('yes', S(`The fingers met or crossed and no pair differed: "${word}" is a palindrome. About n / 2 = ${matched} comparisons: O(n).`, `Ungliyan mil gayi ya paar ho gayi aur koi jodi alag nahi: "${word}" palindrome hai. Lagbhag n / 2 = ${matched} comparisons: O(n).`), [strip(letters, Object.fromEntries(letters.map((_, k) => [k, 'done'])), {}, null)], [row('Pairs matched', 'Match hui jodiyan', matched)], 'palindrome');
    return r.frames;
  },
};

const letters = {
  title: S('Counting letters with 26 boxes', '26 dabbon se akshar ginna'),
  fields: [{ id: 'word', type: 'text', label: S('A word (up to 12 letters)', 'Ek word (12 akshar tak)') }],
  def: { word: 'banana' },
  code: [
    ['counts[0..25] ← 0', 'start'],
    ['for each letter c of the string', 'read'],
    ['  counts[c - 97] ← counts[c - 97] + 1', 'count'],
    ['the biggest count is the most common letter', 'end'],
  ],
  gen(v) {
    const word = needWord(v.word, 12).toLowerCase();
    const counts = Array(26).fill(0);
    const r = recorder();
    const tags = Object.fromEntries(Array.from({ length: 26 }, (_, i) => [i, String.fromCharCode(97 + i)]));
    const scene = (at, hit = null) => [strip([...word], at === null ? {} : { [at]: 'now' }, {}, S('The string', 'String')), strip(counts, hit === null ? {} : { [hit]: 'done' }, tags, S('26 boxes: a to z', '26 dabbe: a se z'))];
    r.add('start', S('26 boxes, one per letter, all start at 0.', '26 dabbe, har akshar ka ek, sab 0 se shuru.'), scene(null), [row('Letters read', 'Padhe akshar', 0)], 'all zero');
    [...word].forEach((c, k) => {
      const idx = c.charCodeAt(0) - 97;
      r.add('read', S(`Read '${c}': its code is ${c.charCodeAt(0)}, so its box is ${c.charCodeAt(0)} - 97 = ${idx}.`, `'${c}' padho: code ${c.charCodeAt(0)}, toh dabba ${c.charCodeAt(0)} - 97 = ${idx}.`), scene(k, idx), [row('Letters read', 'Padhe akshar', k)], `${c} → box ${idx}`);
      counts[idx]++;
      r.add('count', S(`Add 1 to box ${idx}: '${c}' has now been seen ${counts[idx]} time(s).`, `Dabba ${idx} mein 1 jodo: '${c}' ab ${counts[idx]} baar dikha.`), scene(k, idx), [row('Letters read', 'Padhe akshar', k + 1)], `${c} = ${counts[idx]}`);
    });
    const top = Math.max(...counts);
    const best = counts.findIndex((x) => x === top);
    r.add('end', S(`Done. The biggest count is ${top}, for '${String.fromCharCode(97 + best)}'. One pass, 26 boxes: O(n) time, O(1) extra space.`, `Ho gaya. Sabse bada count ${top}, '${String.fromCharCode(97 + best)}' ka. Ek pass, 26 dabbe: O(n) time, O(1) extra space.`), scene(null, best), [row('Letters read', 'Padhe akshar', word.length)], `${String.fromCharCode(97 + best)} = ${top}`);
    return r.frames;
  },
};

export const DS_LESSONS = { array, address, linear, sequential, binary, recursion, list, poly, stack, twostack, infix, postfix, queue, deque, pqueue, hash, indexed, heap, bst, bigo, growth, race, cases, chars, palindrome, letters };

// the values a lesson starts with, ready for gen(); list fields are parsed here
export function readValues(lesson, raw) {
  const out = {};
  for (const f of lesson.fields) {
    const value = raw[f.id];
    if (f.type === 'list') {
      const list = typeof value === 'string' ? parseList(value, f.min, f.max) : value;
      if (!list) fail(`Type ${f.min} to ${f.max} whole numbers with spaces between.`, `${f.min} se ${f.max} poore numbers likho, beech mein space.`);
      out[f.id] = list;
    } else if (f.type === 'int') {
      const n = Number(value);
      if (!Number.isInteger(n) || n < f.min || n > f.max) fail(`${f.label.en} must be a whole number from ${f.min} to ${f.max}.`, `${f.label.hi} ${f.min} se ${f.max} tak ka poora number hona chahiye.`);
      out[f.id] = n;
    } else out[f.id] = value;
  }
  return out;
}

export const lessonCode = (lesson, values) => (typeof lesson.code === 'function' ? lesson.code(values) : lesson.code);
