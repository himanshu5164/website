// "The idea" steps and per-line notes for each book program (content/explain/chXX.json).
// Notes can show live values from the recorded run: {name} or {name[index]}.
const files = import.meta.glob('../../../content/explain/*.json', { import: 'default', eager: true });
const ALL = Object.assign({}, ...Object.values(files));

export const explainFor = (path) => ALL[path] ?? null;

// Pseudocode of each program (content/algorithms.json), the same in both languages.
const algorithms = import.meta.glob('../../../content/algorithms.json', { import: 'default', eager: true });
const ALGORITHMS = Object.assign({}, ...Object.values(algorithms));
export const algorithmFor = (path) => ALGORITHMS[path] ?? null;

// '{5, 12, 18}' -> ['5', '12', '18']; '"riya"' -> ['r', 'i', 'y', 'a'] (shown as 'r')
const listOf = (v) =>
  typeof v !== 'string' ? null : /^".*"$/.test(v) ? [...v.slice(1, -1)].map((c) => `'${c}'`) : /^\{.*\}$/.test(v) ? v.slice(1, -1).split(', ') : null;

export function fillNote(text, vars) {
  return text.replace(/\{(\w+)(?:\[(\w+)\])?\}/g, (whole, name, index) => {
    const v = vars[name];
    if (v === undefined) return whole.replace(/[{}]/g, '');
    // a linked-list pointer ('→{10, 20}') reads as the node it points at: 10
    if (index === undefined && v.startsWith('tree[')) return String(JSON.parse(v.slice(4))[0]);
    if (index === undefined) return /^→\{/.test(v) ? v.slice(2, -1).split(', ')[0].split('¦').pop() : v;
    const list = listOf(v);
    const i = Number(vars[index] ?? index);
    return list && Number.isInteger(i) && list[i] !== undefined ? list[i] : `${name}[${index}]`;
  });
}

// For the printed book there are no live values: keep the words, drop "(value)" parts.
export const plainNote = (text) => text.replace(/\s*\(\{[^}]+\}\)/g, '').replace(/\{(\w+(?:\[\w+\])?)\}/g, '$1');
