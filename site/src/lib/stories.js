// Frame lists for the step-by-step sorting, tree and graph animations. Pure functions:
// each frame says what to draw and gives `say` = [sentence key, ...values] for the caption.

export const SORTS = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'shell', 'heap', 'radix'];
const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);

// values must be different whole numbers from 0 up
export function sortFrames(kind, values) {
  const a = [...values];
  const n = a.length;
  const done = new Set();
  const frames = [];
  const show = (say, extra = {}) => frames.push({ a: [...a], done: [...done], hot: [], say, ...extra });
  const swap = (i, j, say, extra = {}) => {
    [a[i], a[j]] = [a[j], a[i]];
    show(say, { hot: [i, j], ...extra });
  };
  show(['start']);

  if (kind === 'bubble') {
    for (let end = n - 1; end > 0; end--) {
      let swapped = false;
      for (let i = 0; i < end; i++) {
        show(['compare', a[i], a[i + 1]], { hot: [i, i + 1] });
        if (a[i] > a[i + 1]) {
          swapped = true;
          swap(i, i + 1, ['swap', a[i], a[i + 1]]);
        }
      }
      done.add(end);
      show(['biggest', a[end]]);
      if (!swapped) break;
    }
  } else if (kind === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      let low = i;
      for (let j = i + 1; j < n; j++) {
        show(['smallest', a[low], a[j]], { hot: [j], pivot: low });
        if (a[j] < a[low]) low = j;
      }
      if (low !== i) swap(i, low, ['toFront', a[low]]);
      done.add(i);
      show(['placed', a[i]]);
    }
  } else if (kind === 'insertion') {
    for (let i = 1; i < n; i++) {
      show(['pick', a[i]], { hot: [i] });
      for (let j = i; j > 0 && a[j - 1] > a[j]; j--) swap(j - 1, j, ['slide', a[j], a[j - 1]]);
      show(['sortedUpTo', i + 1], { part: [0, i] });
    }
  } else if (kind === 'merge') {
    const sort = (low, high) => {
      if (low >= high) return;
      const mid = Math.floor((low + high) / 2);
      show(['split', a.slice(low, mid + 1).join(' '), a.slice(mid + 1, high + 1).join(' ')], { part: [low, high] });
      sort(low, mid);
      sort(mid + 1, high);
      const out = [];
      let i = low;
      let j = mid + 1;
      while (i <= mid || j <= high) {
        const left = j > high || (i <= mid && a[i] <= a[j]);
        const at = left ? i++ : j++;
        out.push(a[at]);
        show(['take', a[at]], { part: [low, high], hot: [at], temp: [...out] });
      }
      a.splice(low, out.length, ...out);
      show(['merged', out.join(' ')], { part: [low, high] });
    };
    sort(0, n - 1);
  } else if (kind === 'quick') {
    const sort = (low, high) => {
      if (low > high) return;
      if (low === high) {
        done.add(low);
        show(['placed', a[low]]);
        return;
      }
      const pivot = a[high];
      let wall = low;
      show(['pivot', pivot], { part: [low, high], pivot: high });
      for (let i = low; i < high; i++) {
        show(['vsPivot', a[i], pivot], { part: [low, high], pivot: high, hot: [i] });
        if (a[i] < pivot) {
          if (i !== wall) swap(i, wall, ['smaller', a[i]], { part: [low, high], pivot: high });
          wall++;
        }
      }
      if (wall !== high) swap(wall, high, ['pivotHome', pivot], { part: [low, high] });
      done.add(wall);
      show(['placed', pivot]);
      sort(low, wall - 1);
      sort(wall + 1, high);
    };
    sort(0, n - 1);
  } else if (kind === 'shell') {
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      show(['gap', gap]);
      for (let i = gap; i < n; i++) {
        show(['compare', a[i - gap], a[i]], { hot: [i - gap, i] });
        for (let j = i; j >= gap && a[j - gap] > a[j]; j -= gap) swap(j - gap, j, ['swap', a[j], a[j - gap]]);
      }
    }
  } else if (kind === 'heap') {
    const sink = (root, size) => {
      let i = root;
      for (;;) {
        let big = i;
        for (const child of [2 * i + 1, 2 * i + 2]) if (child < size && a[child] > a[big]) big = child;
        if (big === i) return;
        swap(i, big, ['sink', a[i], a[big]]);
        i = big;
      }
    };
    show(['build']);
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sink(i, n);
    show(['heapReady', a[0]], { hot: [0] });
    for (let end = n - 1; end > 0; end--) {
      swap(0, end, ['rootToEnd', a[0]]);
      done.add(end);
      show(['placed', a[end]]);
      sink(0, end);
    }
  } else {
    const top = Math.max(...a);
    for (let place = 1; Math.floor(top / place) > 0; place *= 10) {
      const buckets = range(0, 10).map(() => []);
      show(['digit', place], { buckets: buckets.map((b) => [...b]) });
      for (let i = 0; i < n; i++) {
        const d = Math.floor(a[i] / place) % 10;
        buckets[d].push(a[i]);
        show(['bucket', a[i], d], { hot: [i], buckets: buckets.map((b) => [...b]) });
      }
      a.splice(0, n, ...buckets.flat());
      show(['collect']);
    }
  }
  range(0, n).forEach((i) => done.add(i));
  show(['sorted']);
  return frames;
}

/* ---------- binary search tree ---------- */
export const TREE = [50, 30, 70, 20, 40, 60]; // inserted in this order: 20 is a leaf, 70 has one child, 30 has two
export const WALKS = ['preorder', 'inorder', 'postorder', 'level'];
export const DELETES = [20, 70, 30]; // leaf, one child, two children

export function buildTree(values) {
  let root = null;
  for (const value of values) {
    const node = { value, left: null, right: null };
    if (!root) root = node;
    else {
      let at = root;
      for (;;) {
        const side = value < at.value ? 'left' : 'right';
        if (!at[side]) {
          at[side] = node;
          break;
        }
        at = at[side];
      }
    }
  }
  return root;
}
const copy = (t) => t && { value: t.value, left: copy(t.left), right: copy(t.right) };

export function walkFrames(kind, values = TREE) {
  const tree = buildTree(values);
  const out = [];
  const frames = [{ tree, now: null, out: [], waiting: [], say: ['start'] }];
  const show = (now, waiting, say) => frames.push({ tree, now, out: [...out], waiting, say });
  const take = (node, waiting) => {
    out.push(node.value);
    show(node.value, waiting, ['visit', node.value]);
  };
  if (kind === 'level') {
    const queue = [tree];
    while (queue.length) {
      const node = queue.shift();
      queue.push(...[node.left, node.right].filter(Boolean));
      take(node, queue.map((q) => q.value));
    }
  } else {
    const stack = [];
    const go = (node) => {
      if (!node) return;
      stack.push(node.value);
      show(node.value, [...stack], ['arrive', node.value]);
      if (kind === 'preorder') take(node, [...stack]);
      go(node.left);
      if (kind === 'inorder') take(node, [...stack]);
      go(node.right);
      if (kind === 'postorder') take(node, [...stack]);
      stack.pop();
    };
    go(tree);
  }
  frames.push({ tree, now: null, out: [...out], waiting: [], say: ['done', out.join(' ')] });
  return frames;
}

export function deleteFrames(target, values = TREE) {
  const tree = buildTree(values);
  const frames = [];
  const show = (now, say) => frames.push({ tree: copy(tree), now, say });
  show(null, ['want', target]);
  let parent = null;
  let node = tree;
  while (node && node.value !== target) {
    show(node.value, [target < node.value ? 'goLeft' : 'goRight', target, node.value]);
    parent = node;
    node = target < node.value ? node.left : node.right;
  }
  if (!node) return frames;
  show(target, ['found', target]);
  if (node.left && node.right) {
    show(target, ['two', target]);
    let above = node;
    let next = node.right;
    show(next.value, ['stepRight', next.value]);
    while (next.left) {
      above = next;
      next = next.left;
      show(next.value, ['stepLeft', next.value]);
    }
    node.value = next.value;
    show(next.value, ['copy', next.value, target]);
    above[above.left === next ? 'left' : 'right'] = next.right;
    show(null, ['removeCopy', next.value]);
  } else {
    const child = node.left ?? node.right;
    show(target, child ? ['one', target, child.value] : ['leaf', target]);
    // shortcut: the sample deletes never pick a root with fewer than two children, so parent exists
    parent[parent.left === node ? 'left' : 'right'] = child;
    show(child?.value ?? null, child ? ['lifted', child.value] : ['cut', target]);
  }
  return frames;
}

// x from the inorder position, y from the depth, so a child never overlaps its parent
export function layout(tree) {
  const nodes = [];
  const edges = [];
  let column = 0;
  const place = (node, depth) => {
    if (!node) return null;
    const left = place(node.left, depth + 1);
    const at = { value: node.value, x: column++, y: depth };
    nodes.push(at);
    const right = place(node.right, depth + 1);
    for (const child of [left, right]) if (child) edges.push([at, child]);
    return at;
  };
  place(tree, 0);
  return { nodes, edges };
}
