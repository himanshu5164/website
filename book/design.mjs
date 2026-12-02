// Turns the assembled Markdown into the designed PDF book: cover, contents as a bus route,
// chapter openers, numbered sections, and a class on every box so pdf.css can colour it.
import { HIDDEN_CHAPTERS } from './syllabus.mjs';
import { qrSvg, SITE_URL } from './qr.mjs';

const TEXT = {
  en: {
    edition: 'English edition',
    online: 'Read and run it online',
    scan: 'Scan the code or type the address.',
    contents: 'Contents',
    soon: 'Coming next',
    boxes: 'Boxes in this book',
    legend: [
      ['define', 'Definition', 'what a new word means'],
      ['watch', 'Most learners get stuck', 'the mistake to avoid'],
      ['try', 'Guess first', 'stop and answer before you read on'],
      ['pattern', 'Pattern', 'a clue that tells you which method to use'],
    ],
  },
  hinglish: {
    edition: 'Hinglish edition',
    online: 'Online padho aur chalao',
    scan: 'Code scan karo ya address type karo.',
    contents: 'Vishay soochi',
    soon: 'Aage aa raha hai',
    boxes: 'Is book ke boxes',
    legend: [
      ['define', 'Definition', 'naye shabd ka matlab'],
      ['watch', 'Yahan sab phaste hain', 'woh galti jo nahi karni'],
      ['try', 'Pehle guess karo', 'aage padhne se pehle ruk ke jawab do'],
      ['pattern', 'Pattern', 'clue jo batata hai kaunsa tareeka lagega'],
    ],
  },
};

const KINDS = [
  [/^(Easy to miss|Most learners get stuck|Yahan sab phaste hain)/, 'watch'],
  [/^(Guess first|Pehle guess karo)/, 'try'],
];

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/`/g, '');

// Walks the book line by line (never inside code blocks) and returns the styled body
// plus the list of chapters for the contents page.
export function restyle(body) {
  const stops = [];
  let stop = null;
  let section = 0;
  let fenced = false;
  const lines = body.split('\n').map((line) => {
    if (line.startsWith('```')) {
      fenced = !fenced;
      return line;
    }
    if (fenced) return line;
    let m;
    if ((m = line.match(/^# (?:Chapter|Appendix) (\w+): (.+?)\s*$/))) {
      stop = { num: m[1], title: m[2], hook: '' };
      stops.push(stop);
      section = 0;
      return `<header class="opener" id="stop-${stop.num}"><span class="num">${stop.num}</span><h1>${escape(stop.title)}</h1></header>`;
    }
    if (stop && (m = line.match(/^## (.+?)\s*$/))) {
      if (Number(stop.num)) stop.hook ||= m[1]; // appendices (A, B) need no teaser
      return `## <span class="sec">${stop.num}.${++section}</span> ${m[1]}`;
    }
    if ((m = line.match(/^(### .+?) \((easy|medium|hard)\)\s*$/))) return `${m[1]} <span class="level level-${m[2]}">${m[2]}</span>`;
    // a line that is only bold text labels what follows
    if ((m = line.match(/^\*\*([^*]+?):?\*\*\s*$/))) return `<p class="lbl"><span>${escape(m[1])}</span></p>\n`;
    if ((m = line.match(/^> \*\*(Definition|Pattern):\*\*\s*(.*)$/))) return `> <b class="tag k-${m[1] === 'Pattern' ? 'pattern' : 'define'}">${m[1]}</b> ${m[2]}`;
    if ((m = line.match(/^> \*\*(.*)$/))) {
      const kind = KINDS.find(([re]) => re.test(m[1]))?.[1];
      if (kind) return `> <i class="k-${kind}"></i>**${m[1]}`;
    }
    return line;
  });
  return { body: lines.join('\n'), stops };
}

// The cover picture: the book's topics as stops on one route that winds up the page.
const STOPS = ['C++ basics', 'Arrays', 'Strings', 'Recursion', 'Sorting', 'Linked lists', 'Stacks, queues', 'Searching', 'Trees', 'Heaps', 'Graphs', 'Greedy', 'DP', 'STL'];
function coverRoute() {
  const stops = STOPS.filter((_, i) => !HIDDEN_CHAPTERS.includes(i + 1)).map((name, i) => {
    const row = Math.floor(i / 4);
    const column = row % 2 ? 3 - (i % 4) : i % 4; // every other row runs right to left
    const x = 30 + column * 50;
    const y = 128 - row * 32;
    return (
      '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="#ffd200" stroke="#fbf9f3" stroke-width="1.5"/>' +
      '<text x="' + x + '" y="' + (y + 2.6) + '" text-anchor="middle" font-size="7.2" fill="#0e3a2e">' + (i + 1) + '</text>' +
      '<text x="' + x + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="6.2" fill="#fbf9f3">' + name.replace(/[+]/g, '&#43;') + '</text>'
    );
  }).join('');
  return (
    '<svg viewBox="0 0 210 150" font-family="Archivo, sans-serif" font-weight="900" aria-hidden="true">' +
    '<path d="M-5 128 H201 V96 H9 V64 H201 V32 H-5" fill="none" stroke="#ffd200" stroke-width="3" stroke-linejoin="round"/>' + stops + '</svg>'
  );
}

export function design(markdown, { lang, title, subtitle, outline, pages = new Map() }) {
  const t = TEXT[lang];
  const { body, stops } = restyle(markdown);
  const cover =
    `<div class="cover" role="img" aria-label="${escape(title)}">` +
    `<span class="cover-edition">${t.edition}</span>` +
    `<div class="cover-words"><span class="cover-big">DSA</span><span class="cover-mid">with C++<br>for beginners</span>` +
    `<p class="cover-sub">${escape(subtitle)}</p></div>${coverRoute()}</div>`;

  const written = new Set(stops.map((s) => s.num));
  const soon = [...outline.matchAll(/^\| (\d+) \| ([^|]+?) \|/gm)].filter(([, n]) => !written.has(n) && !HIDDEN_CHAPTERS.includes(Number(n)));
  const route = stops
    .map((s) => `<li><a href="#stop-${s.num}"><span class="num">${s.num}</span><span class="stop"><b>${escape(s.title)}</b>${s.hook ? `<small>${escape(s.hook)}</small>` : ''}</span><em class="page">${pages.get(`stop-${s.num}`) ?? '000'}</em></a></li>`)
    .join('');
  const contents =
    `<div class="contents"><h1>${t.contents}</h1><ul class="route${stops.length > 9 ? ' is-long' : ''}">${route}</ul>` +
    (soon.length ? `<h2>${t.soon}</h2><ul class="soon">${soon.map(([, n, name]) => `<li><b>${n}</b> ${escape(name)}</li>`).join('')}</ul>` : '') +
    `<div class="online"><div class="qr-code">${qrSvg()}</div><p><b>${t.online}</b><br>${t.scan}<br><a href="${SITE_URL}">${SITE_URL}</a></p></div>` +
    `<h2>${t.boxes}</h2><div class="legend">${t.legend.map(([kind, name, what]) => `<div class="l-${kind}"><b>${name}</b>${what}</div>`).join('')}</div></div>`;

  return `${cover}\n\n${contents}\n\n${body}`;
}
