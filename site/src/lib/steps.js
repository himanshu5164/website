// Step lists for the visualizers and the dry-run exercise.
// Line numbers point into code/ch02/03_linear_search.cpp and 04_binary_search.cpp.

export function binarySearchSteps(a, target) {
  const steps = [];
  let low = 0;
  let high = a.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2); // same as the book: (low + high) / 2
    const value = a[mid];
    if (value === target) {
      steps.push({ low, high, mid, value, decision: 'found', line: 13 });
      return steps;
    }
    if (value < target) {
      steps.push({ low, high, mid, value, decision: 'right', line: 15 });
      low = mid + 1;
    } else {
      steps.push({ low, high, mid, value, decision: 'left', line: 17 });
      high = mid - 1;
    }
  }
  steps.push({ low, high, mid: null, value: null, decision: 'missing', line: 20 });
  return steps;
}

// Worst case: searching for a value bigger than everything. floor(log2 n) + 1 looks.
export const binaryWorstCase = (n) => (n < 1 ? 0 : Math.floor(Math.log2(n)) + 1);

export function linearSearchSteps(a, target) {
  const steps = [];
  for (let i = 0; i < a.length; i++) {
    const found = a[i] === target;
    steps.push({ i, value: a[i], found, line: found ? 11 : 10 });
    if (found) return steps;
  }
  steps.push({ i: null, done: true, found: false, line: 14 });
  return steps;
}

// Insert value at pos: make room at the end, then shift right one box at a time.
export function insertSteps(a, pos, value) {
  const arr = [...a, null];
  const steps = [{ kind: 'grow', array: [...arr], active: arr.length - 1 }];
  for (let i = arr.length - 1; i > pos; i--) {
    arr[i] = arr[i - 1];
    steps.push({ kind: 'shift', array: [...arr], active: i, from: i - 1 });
  }
  arr[pos] = value;
  steps.push({ kind: 'place', array: [...arr], active: pos });
  return steps;
}

// Delete pos: shift left one box at a time, then drop the last box.
export function deleteSteps(a, pos) {
  const arr = [...a];
  const steps = [{ kind: 'pick', array: [...arr], active: pos }];
  for (let i = pos; i + 1 < arr.length; i++) {
    arr[i] = arr[i + 1];
    steps.push({ kind: 'shift', array: [...arr], active: i, from: i + 1 });
  }
  arr.pop();
  steps.push({ kind: 'shrink', array: [...arr], active: null });
  return steps;
}

// Palindrome check with two fingers, one frame per step (lines are code/ch03/03_palindrome.cpp).
// kind: 'start' | 'match' | 'mismatch' | 'yes'
export function palindromeSteps(word) {
  const s = [...word];
  let i = 0;
  let j = s.length - 1;
  const steps = [{ kind: 'start', i, j, line: 9 }];
  while (i < j) {
    if (s[i] !== s[j]) {
      steps.push({ kind: 'mismatch', i, j, line: 12 });
      return steps;
    }
    steps.push({ kind: 'match', i, j, line: 14 });
    i += 1;
    j -= 1;
  }
  steps.push({ kind: 'yes', i, j, line: 17 });
  return steps;
}

// factorial(n) on the call stack, one frame per call (lines are code/ch04/02_factorial.cpp).
// kind: 'call' | 'base' | 'return' | 'done'; stack[0] is the oldest call, the last one is on top.
export function factorialSteps(n) {
  const frames = [];
  const steps = [];
  const snap = (kind, line, extra) => steps.push({ kind, line, stack: frames.map((f) => ({ ...f })), ...extra });
  for (let k = n; k > 1; k--) {
    frames.push({ n: k, value: null });
    snap('call', 9, { k });
  }
  frames.push({ n: 1, value: 1 });
  snap('base', 7, { k: 1 });
  let value = 1;
  while (frames.length > 1) {
    frames.pop();
    const top = frames[frames.length - 1];
    const got = value;
    value = top.n * got;
    top.value = value;
    snap('return', 10, { k: top.n, got, value });
  }
  frames.pop();
  snap('done', null, { k: n, value }); // back in main: no line of factorial to mark
  return steps;
}

// Sorting race: one frame per comparison, { a, pair: [i, j], comparisons }. Values must differ.
export function sortSteps(kind, input) {
  const a = [...input];
  let comparisons = 0;
  const steps = [{ a: [...a], pair: [], comparisons }];
  const swap = (i, j) => ([a[i], a[j]] = [a[j], a[i]]);
  // compare a[i] and a[j]; act() moves values before the frame is taken
  const compare = (i, j, act) => {
    comparisons += 1;
    const bigger = a[i] > a[j];
    act(bigger);
    steps.push({ a: [...a], pair: [i, j], comparisons });
    return bigger;
  };
  if (kind === 'bubble') {
    for (let pass = 0; pass < a.length - 1; pass++) {
      let moved = false;
      for (let i = 0; i < a.length - 1 - pass; i++) {
        if (compare(i, i + 1, (bigger) => bigger && swap(i, i + 1))) moved = true;
      }
      if (!moved) break;
    }
  } else if (kind === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0 && compare(j - 1, j, (bigger) => bigger && swap(j - 1, j))) j -= 1;
    }
  } else {
    const sort = (low, high) => {
      if (low >= high) return;
      let mid = Math.floor((low + high) / 2);
      sort(low, mid);
      sort(mid + 1, high);
      let i = low;
      let j = mid + 1;
      while (i <= mid && j <= high) {
        // shown in place: a smaller right-hand value slides in front of the left half
        const moved = compare(i, j, (bigger) => bigger && a.splice(i, 0, ...a.splice(j, 1)));
        if (moved) {
          mid += 1;
          j += 1;
        }
        i += 1;
      }
    };
    sort(0, a.length - 1);
  }
  return steps;
}

// Insert and delete can happen at the beginning, at the end or at any position.
export const WHERE = ['begin', 'end', 'any'];

// n values; 'add' may use positions 0..n, 'del' 0..n - 1.
export function wherePos(n, op, where, pos) {
  const last = Math.max(0, op === 'add' ? n : n - 1);
  return where === 'begin' ? 0 : where === 'end' ? last : Math.min(Math.max(0, pos), last);
}

// The place k, and the nodes a linked list walks through to get there (for a delete, k too).
export function listPlan(n, op, where, pos) {
  const k = wherePos(n, op, where, pos);
  const before = Array.from({ length: k }, (_, i) => i);
  return { k, path: op === 'add' ? before : [...before, k] };
}
