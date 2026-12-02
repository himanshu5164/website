import { chart, split, hasFlowchart, flowName } from '../../../book/flowgen.mjs';
import { HIDDEN_CHAPTERS, PRACTICE_CHAPTERS, syllabusOnly } from '../../../book/syllabus.mjs';
import { algorithmFor } from './explain.js';
// Loads the book's own files, so the site and the book never disagree.
const books = import.meta.glob('../../../book/*.md', { query: '?raw', import: 'default', eager: true });
const codes = import.meta.glob('../../../code/ch*/*.cpp', { query: '?raw', import: 'default', eager: true });
const practiceFiles = import.meta.glob('../../../content/practice/*.json', { import: 'default', eager: true });

const byName = (files, name) => {
  const key = Object.keys(files).find((k) => k.endsWith('/' + name));
  if (!key) throw new Error(`Missing content file: ${name}`);
  return files[key];
};

const inputs = import.meta.glob('../../../code/ch*/*.in', { query: '?raw', import: 'default', eager: true });

// Real line-by-line runs recorded with gdb by code/trace.mjs.
const traces = import.meta.glob('../../../content/traces/ch*/*.json', { import: 'default', eager: true });
export const trace = (path) => {
  const key = Object.keys(traces).find((k) => k.endsWith('/' + path.replace(/\.cpp$/, '.json')));
  return key ? traces[key] : null;
};

export const code = (path) => byName(codes, path); // e.g. "ch02/04_binary_search.cpp"
export const sampleInput = (path) => {
  const key = Object.keys(inputs).find((k) => k.endsWith('/' + path.replace(/\.cpp$/, '.in')));
  return key ? inputs[key] : '';
};
export const practice = (ch) => byName(practiceFiles, `${ch}.json`);
export const allPractice = () => Object.values(practiceFiles).flat();

// Spot colour per chapter: the chapter's identity everywhere it appears.
const COLORS = ['#0e3a2e']; // depot green; the route number is each chapter's identity

// Hinglish versions of the outline hooks (book/outline.md is English).
const HOOKS_HINGLISH = {
  1: 'Shopping cart ka total',
  2: 'Train ki seats, dictionary',
  3: 'Naam palindrome hai ya nahi, autocorrect',
  4: 'Matryoshka dolls, folders ke andar folders',
  5: 'Haath mein taash ke patte jamaana',
  6: 'Music playlist mein next aur previous',
  7: 'Browser ka Back button, ticket counter ki line',
  8: 'Phone contacts mein naam se dhoondhna',
  9: 'Computer ke folders',
  10: 'Hospital emergency mein pehle kaun',
  11: 'Google Maps ke raaste, friend suggestions',
  12: 'Kam se kam coins mein change dena',
  13: 'Sabse sasta train route, bina dobara calculate kiye',
  14: 'Toolbox jo tumhare paas pehle se hai',
};

// Written chapters. Later chapters come from the outline table.
const WRITTEN = { 1: 'ch01-cpp-basics', 2: 'ch02-arrays', 3: 'ch03-strings', 4: 'ch04-recursion', 5: 'ch05-sorting', 6: 'ch06-linked-lists', 7: 'ch07-stacks-queues', 8: 'ch08-hashing', 9: 'ch09-trees', 10: 'ch10-heaps', 11: 'ch11-graphs', 12: 'ch12-greedy', 13: 'ch13-dynamic-programming', 14: 'ch14-stl' };
const PRACTICE = { 1: 'ch01', 2: 'ch02', 3: 'ch03', 4: 'ch04', 5: 'ch05', 6: 'ch06', 7: 'ch07', 8: 'ch08', 9: 'ch09', 10: 'ch10', 11: 'ch11', 12: 'ch12', 13: 'ch13', 14: 'ch14' };
// What to read first. Chapter 1 is the base for everything.
const NEEDS = { 2: [1], 3: [2], 4: [1], 5: [2], 6: [1], 7: [6], 8: [2], 9: [4, 6], 10: [9], 11: [7, 9], 12: [5], 13: [4, 5], 14: [] };

function outlineRows() {
  const md = byName(books, 'outline.md');
  return [...md.matchAll(/^\| (\d+) \| ([^|]+?) \| ([^|]+?) \| ([^|]+?) \|$/gm)].map((m) => ({
    num: Number(m[1]),
    title: m[2],
    hook: m[3],
  }));
}

export const chapters = outlineRows().filter((r) => !HIDDEN_CHAPTERS.includes(r.num)).map((r) => ({
  ...r,
  hook: { en: r.hook, hinglish: HOOKS_HINGLISH[r.num] ?? r.hook },
  id: `ch${String(r.num).padStart(2, '0')}`,
  color: COLORS[(r.num - 1) % COLORS.length],
  written: Boolean(WRITTEN[r.num]),
  file: WRITTEN[r.num],
  practice: PRACTICE_CHAPTERS.includes(PRACTICE[r.num]) ? PRACTICE[r.num] : undefined,
  needs: NEEDS[r.num] ?? [],
}));

export const appendixA = { id: 'setup', num: 'A', color: '#0e3a2e', written: true, file: 'appendix-a-setup' };

export const findChapter = (id) => (id === 'setup' ? appendixA : chapters.find((c) => c.id === id));

export function chapterMarkdown(chapter, lang) {
  return syllabusOnly(byName(books, `${chapter.file}.${lang}.md`));
}

// Splits a chapter into numbered sections, each a list of blocks:
// markdown text, a runnable code file, a widget, or the practice set.
export function parseChapter(md) {
  const [, title = '', rest = ''] = md.match(/^# (.+)\n([\s\S]*)$/) ?? [];
  const parts = rest.split(/^## (.+)$/m);
  const intro = parts[0];
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) sections.push({ heading: parts[i].trim(), blocks: blocks(parts[i + 1]) });
  return { title: title.trim(), intro: blocks(intro), sections };
}

// Flowchart drawings of chapter 1 (made by book/flowcharts.mjs).
const flows = import.meta.glob('../../../content/flow/*.svg', { query: '?raw', import: 'default', eager: true });
// Charts made from pseudocode are drawn here, live, so they can never be out of date.
export const flow = (name) => {
  const lines = algorithmFor(`extra/${name}`);
  return lines ? chart(name, 'Flowchart', lines) : byName(flows, `${name}.svg`);
};
// A program's own flowcharts, one per algorithm in its pseudocode.
export const flowsFor = (path) =>
  hasFlowchart(path) && algorithmFor(path) ? split(algorithmFor(path)).map((part, k) => chart(flowName(path, k), 'Flowchart', part)) : [];

const MARKER = /<!-- (code|widget|practice|anim|flow): (\S+)( predict)? -->/g;

function blocks(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(MARKER)) {
    const md = text.slice(last, m.index).trim();
    if (md) out.push({ type: 'md', text: md });
    out.push({ type: m[1], value: m[2], predict: Boolean(m[3]) });
    last = m.index + m[0].length;
  }
  const tail = text.slice(last).trim();
  if (tail) out.push({ type: 'md', text: tail });
  return out;
}
