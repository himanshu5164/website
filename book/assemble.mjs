// Builds one Markdown string for the whole book in a given language.
// Used by build-pdf.mjs and build-docx.mjs so both editions get the same content.
import { HIDDEN_CHAPTERS, PRACTICE_CHAPTERS, syllabusOnly } from './syllabus.mjs';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const LANGS = ['en', 'hinglish'];

const read = (p) => readFileSync(join(root, p), 'utf8');

const T = {
  en: {
    title: 'DSA with C++ for Beginners',
    subtitle: 'Data Structures And Algorithms with one real world example and interactive website',
    widget: 'Interactive version on the website: step through it, change the input, watch it run.',
    plain: 'In plain words',
    input: 'Input',
    output: 'Output',
    hintsAt: 'Hints for every problem are in Appendix B.',
    answersAt: 'Answers are at the back of the book, in Appendix B.',
    hintLevels: ['Nudge', 'Approach', 'Code'],
    problem: (ch, i) => `Chapter ${ch}, problem ${i}`,
  },
  hinglish: {
    title: 'DSA with C++ for Beginners',
    subtitle: 'Data Structures Aur Algorithms, ek real world example aur interactive website ke saath',
    widget: 'Website pe iska interactive version hai: step by step chalao, input badlo, run hote dekho.',
    plain: 'Seedhe shabdon mein',
    input: 'Input',
    output: 'Output',
    hintsAt: 'Har problem ke hints Appendix B mein hain.',
    answersAt: 'Answers book ke end mein, Appendix B mein hain.',
    hintLevels: ['Ishaara', 'Approach', 'Code'],
    problem: (ch, i) => `Chapter ${ch}, problem ${i}`,
  },
};

const inSyllabus = (name) => !HIDDEN_CHAPTERS.includes(Number(name.slice(2, 4)));
export const CHAPTERS = ['ch01-cpp-basics', 'ch02-arrays', 'ch03-strings', 'ch04-recursion', 'ch05-sorting', 'ch06-linked-lists', 'ch07-stacks-queues', 'ch08-hashing', 'ch09-trees', 'ch10-heaps', 'ch11-graphs', 'ch12-greedy', 'ch13-dynamic-programming', 'ch14-stl', 'appendix-a-setup'].filter(inSyllabus);
const PRACTICE = PRACTICE_CHAPTERS;

export const loadPractice = (ch) => JSON.parse(read(`content/practice/${ch}.json`));

// Idea steps and line notes (content/explain/chXX.json); the book drops the live values.
const explainOf = (path) => {
  try {
    return JSON.parse(read(`content/explain/${path.split('/')[0]}.json`))[path] ?? null;
  } catch {
    return null;
  }
};
const plainNote = (s) => s.replace(/\s*\(\{[^}]+\}\)/g, '').replace(/\{(\w+(?:\[\w+\])?)\}/g, '$1');
const IDEA = { en: 'Algorithm', hinglish: 'Algorithm' };
const LINES = { en: ['Line', 'What it does'], hinglish: ['Line', 'Kya karti hai'] };
const algorithms = () => JSON.parse(read('content/algorithms.json'));
function explainedCode(path, lang) {
  const steps = algorithms()[path];
  const algorithm = steps ? '**Pseudocode**\n\n```text\n' + steps.join('\n') + '\n```\n\n' : '';
  const code = '```cpp\n' + read(`code/${path}`).trimEnd() + '\n```';
  const ex = explainOf(path);
  if (!ex) return code;
  const idea = `**${IDEA[lang]}**\n\n` + ex.idea[lang].map((s, i) => `${i + 1}. ${s}`).join('\n');
  // note.print is book wording, for notes that read badly once the website's live values are gone
  const rows = Object.entries(ex.lines).map(([n, note]) => `| ${n} | ${(note.print?.[lang] ?? plainNote(note[lang])).replace(/\|/g, '\\|')} |`);
  const table = `| ${LINES[lang][0]} | ${LINES[lang][1]} |\n|---|---|\n` + rows.join('\n');
  return `${idea}\n\n${algorithm}${code}\n\n${table}`;
}

function practiceSection(ch, lang) {
  const t = T[lang];
  const out = [];
  loadPractice(ch).forEach((p, i) => {
    out.push(`### ${i + 1}. ${p.title[lang]} (${p.level})`, '', p.statement[lang], '', `*${t.plain}:* ${p.plain[lang]}`, '');
    for (const ex of p.examples) {
      out.push(`**${t.input}**`, '', '```', ex.input.trimEnd(), '```', '', `**${t.output}**`, '', '```', ex.output.trimEnd(), '```', '');
    }
  });
  out.push(`*${t.hintsAt}*`);
  return out.join('\n');
}

function hintsAppendix(lang) {
  const t = T[lang];
  const out = [read(`book/appendix-b-answers.${lang}.md`).trimEnd(), ''];
  for (const ch of PRACTICE) {
    loadPractice(ch).forEach((p, i) => {
      out.push(`### ${t.problem(p.chapter, i + 1)}: ${p.title[lang]}`, '');
      p.hints.forEach((h, level) => {
        // The third hint is code, so print it as a code block.
        out.push(level === 2 ? `**${t.hintLevels[level]}:**\n\n\`\`\`cpp\n${h[lang]}\n\`\`\`` : `**${t.hintLevels[level]}:** ${h[lang]}`, '');
      });
    });
  }
  return out.join('\n');
}

// Flowcharts: the PDF takes the SVG inline (sharp); Word gets the PNG, scaled to fit one page.
function flowchart(name, format) {
  const markup = read(`content/flow/${name}.svg`).trim();
  if (format !== 'docx') return `<div class="flow">${markup}</div>`;
  const [, w, h] = markup.match(/width="(\d+)" height="(\d+)"/).map(Number);
  const inches = Math.min(w / 105, 6, (8.5 * w) / h);
  return `![](content/flow/${name}.png){width=${inches.toFixed(2)}in}`;
}
export function expand(md, lang, format) {
  return md
    // an algorithm's flowchart (extra/<name>) is for the website only; other pictures are printed
    .replace(/<!-- flow: (\S+) -->/g, (_, name) => (algorithms()[`extra/${name}`] ? '' : flowchart(name, format)))
    .replace(/<!-- code: (\S+)(?: predict)? -->/g, (_, path) => explainedCode(path, lang))
    .replace(/<!-- widget: \S+ -->/g, `> ${T[lang].widget}`)
    .replace(/\n?<!-- anim: \S+ -->\n?/g, '\n') // scroll animations exist only on the site
    .replace(/<!-- practice: (ch\d+) -->/g, (_, ch) => practiceSection(ch, lang));
}

export function assemble(lang, format) {
  if (!LANGS.includes(lang)) throw new Error(`Unknown language "${lang}". Use one of: ${LANGS.join(', ')}`);
  const parts = CHAPTERS.map((c) => syllabusOnly(read(`book/${c}.${lang}.md`))); // outline.md is the authors' plan
  // quiz answers are printed at the back, so a reader cannot see them by accident
  const answers = [];
  const hidden = parts.map((md) =>
    md.replace(/^\*\*Answers:\*\* ([^\r\n]+)/gm, (_, text) => {
      answers.push(`**${md.match(/^# ([^\r\n]+)/m)[1]}**\n\n${text}`);
      return `*${T[lang].answersAt}*`;
    }),
  );
  const quiz = answers.length ? `\n\n## Quiz answers\n\n${answers.join('\n\n')}` : '';
  const body = [...hidden.map((p) => expand(p, lang, format)), hintsAppendix(lang) + quiz].join('\n\n');
  if (/<!--\s*(code|widget|practice|anim|flow):/.test(body)) throw new Error('Unexpanded <!-- code/widget/practice --> marker left in the book');
  return { title: T[lang].title, subtitle: T[lang].subtitle, body };
}

export function langFromArgs() {
  const i = process.argv.indexOf('--lang');
  return i > -1 ? process.argv[i + 1] : 'en';
}
