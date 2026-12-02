// Pseudocode shown beside each step story. Every line is [text, ...say keys that light it].
// Also the parser for numbers the reader types in.

export const STORY_CODE = {
  bubble: [
    ['for end ← n - 1 down to 1'],
    ['  for i ← 0 to end - 1'],
    ['    compare a[i] and a[i + 1]', 'compare'],
    ['    if a[i] > a[i + 1], swap them', 'swap'],
    ['  a[end] is in its final place', 'biggest'],
    ['done', 'sorted'],
  ],
  selection: [
    ['for i ← 0 to n - 2'],
    ['  low ← i'],
    ['  for j ← i + 1 to n - 1'],
    ['    if a[j] < a[low], low ← j', 'smallest'],
    ['  swap a[i] and a[low]', 'toFront'],
    ['  a[i] is in its final place', 'placed'],
    ['done', 'sorted'],
  ],
  insertion: [
    ['for i ← 1 to n - 1'],
    ['  pick up a[i]', 'pick'],
    ['  while the left neighbour is bigger'],
    ['    swap it one step left', 'slide'],
    ['  the first i + 1 values are sorted', 'sortedUpTo'],
    ['done', 'sorted'],
  ],
  merge: [
    ['MergeSort(low, high)'],
    ['  if low < high'],
    ['    split at the middle', 'split'],
    ['    MergeSort(left half), MergeSort(right half)'],
    ['    take the smaller front value each time', 'take'],
    ['    write the merged values back', 'merged'],
    ['done', 'sorted'],
  ],
  quick: [
    ['QuickSort(low, high)'],
    ['  pivot ← a[high], wall ← low', 'pivot'],
    ['  for i ← low to high - 1'],
    ['    if a[i] < pivot', 'vsPivot'],
    ['      swap a[i] to the wall, move the wall', 'smaller'],
    ['  swap the pivot to the wall', 'pivotHome'],
    ['  the pivot is in its final place', 'placed'],
    ['  QuickSort(left side), QuickSort(right side)'],
    ['done', 'sorted'],
  ],
  shell: [
    ['gap ← n / 2'],
    ['while gap > 0', 'gap'],
    ['  for i ← gap to n - 1'],
    ['    compare values gap places apart', 'compare'],
    ['    while they are in the wrong order, swap back', 'swap'],
    ['  gap ← gap / 2'],
    ['done', 'sorted'],
  ],
  heap: [
    ['build a max heap', 'build'],
    ['  sink a parent below its bigger child', 'sink'],
    ['the root is the biggest', 'heapReady'],
    ['for end ← n - 1 down to 1'],
    ['  swap a[0] and a[end]', 'rootToEnd'],
    ['  a[end] is in its final place', 'placed'],
    ['  sink the new root'],
    ['done', 'sorted'],
  ],
  radix: [
    ['for place ← 1, 10, 100, ...', 'digit'],
    ['  for each value'],
    ['    put it in the bucket of that digit', 'bucket'],
    ['  collect buckets 0 to 9', 'collect'],
    ['done', 'sorted'],
  ],
  preorder: [
    ['Preorder(node)'],
    ['  if node is empty, return'],
    ['  go to node', 'arrive'],
    ['  print node', 'visit'],
    ['  Preorder(left), Preorder(right)'],
    ['done', 'done'],
  ],
  inorder: [
    ['Inorder(node)'],
    ['  if node is empty, return'],
    ['  go to node', 'arrive'],
    ['  Inorder(left)'],
    ['  print node', 'visit'],
    ['  Inorder(right)'],
    ['done', 'done'],
  ],
  postorder: [
    ['Postorder(node)'],
    ['  if node is empty, return'],
    ['  go to node', 'arrive'],
    ['  Postorder(left), Postorder(right)'],
    ['  print node', 'visit'],
    ['done', 'done'],
  ],
  level: [
    ['put the root in a queue'],
    ['while the queue is not empty'],
    ['  take the front node and print it', 'visit'],
    ['  add its children to the queue'],
    ['done', 'done'],
  ],
  delete: [
    ['find the node', 'want'],
    ['  if value is smaller, go left', 'goLeft'],
    ['  else go right', 'goRight'],
    ['  node found', 'found'],
    ['if it has no children', 'leaf'],
    ['  remove it', 'cut'],
    ['else if it has one child', 'one'],
    ['  the child takes its place', 'lifted'],
    ['else (two children)', 'two'],
    ['  go right once', 'stepRight'],
    ['  go left as far as possible', 'stepLeft'],
    ['  copy that value into the node', 'copy'],
    ['  remove the old copy', 'removeCopy'],
  ],
};

// "5, 2 9" -> [5, 2, 9]; null unless it is min to max different whole numbers from 0 to 999
export function parseNumbers(text, min = 2, max = 8) {
  const parts = text.trim().split(/[\s,]+/);
  if (!parts.every((p) => /^\d{1,3}$/.test(p))) return null;
  const values = parts.map(Number);
  const different = new Set(values).size === values.length;
  return different && values.length >= min && values.length <= max ? values : null;
}
