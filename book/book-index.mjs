// Back-of-book index: every term that has a definition box, with where it is defined.
const WORDS = {
  en: { title: 'Index', chapter: 'Chapter', appendix: 'Appendix', note: 'Every term with a definition box, in A to Z order.' },
  hinglish: { title: 'Index', chapter: 'Chapter', appendix: 'Appendix', note: 'Definition box wala har shabd, A se Z tak.' },
};
const DEF = /^(> \*\*Definition:\*\*\s*)(.*)$/;
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Returns the terms in A to Z order. With anchors, each definition box also gets a link target.
export function collect(markdown, anchors = false) {
  const terms = new Map();
  let chapter = '';
  let section = '';
  let fenced = false;
  let count = 0;
  const lines = markdown.split('\n').map((line) => {
    if (line.startsWith('```')) fenced = !fenced;
    if (fenced) return line;
    let m;
    if ((m = line.match(/^# (?:Chapter|Appendix) (\w+):/))) {
      chapter = m[1];
      section = '';
    } else if ((m = line.match(/^###? (.+?)\s*$/))) section = m[1];
    if (!(m = line.match(DEF))) return line;
    const id = `ix-${++count}`;
    for (const [, bold] of m[2].matchAll(/\*\*([^*]+)\*\*/g)) {
      const term = bold.replace(/`/g, '').replace(/[.:,]+$/, '').trim();
      if (!/[a-z]/i.test(term) || term.length > 40) continue; // skip empty and number-only bold text
      const key = term.toLowerCase();
      if (!terms.has(key)) terms.set(key, { term, spots: [] });
      const { spots } = terms.get(key);
      if (!spots.some((s) => s.chapter === chapter && s.section === section)) spots.push({ id, chapter, section });
    }
    return anchors ? `${m[1]}<a id="${id}"></a>${m[2]}` : line;
  });
  return { body: lines.join('\n'), terms: [...terms.values()].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' })) };
}

// PDF index page. pages maps a link target to its page number; unknown ones stay as "000".
export function indexHtml(terms, lang, pages) {
  let letter = '';
  const items = terms.map(({ term, spots }) => {
    const first = /[a-z]/i.test(term[0]) ? term[0].toUpperCase() : '#';
    const head = first === letter ? '' : `<li class="letter">${(letter = first)}</li>`;
    const numbers = new Map(spots.map((s) => [pages.get(s.id) ?? `000 ${s.id}`, s.id]));
    const links = [...numbers].map(([page, id]) => `<a href="#${id}">${String(page).split(' ')[0]}</a>`).join(', ');
    return `${head}<li><span>${escape(term)}</span> <b>${links}</b></li>`;
  });
  return `<div class="book-index"><h1>${WORDS[lang].title}</h1><p>${WORDS[lang].note}</p><ul>${items.join('')}</ul></div>`;
}

// Word edition: Word has no fixed pages here, so each term points to its chapter and section.
export function indexMarkdown(terms, lang) {
  const w = WORDS[lang];
  const where = ({ chapter, section }) => `${/^\d+$/.test(chapter) ? w.chapter : w.appendix} ${chapter}${section ? `, ${section}` : ''}`;
  return `\n\n# ${w.title}\n\n${w.note}\n\n${terms.map((t) => `- **${t.term}**: ${t.spots.map(where).join('; ')}`).join('\n')}\n`;
}

// Page number of every named link target in a PDF written by Chromium.
export function pdfPages(bytes) {
  const text = Buffer.from(bytes).toString('latin1');
  const objects = new Map([...text.matchAll(/(?:^|\n)(\d+) 0 obj\s([\s\S]*?)endobj/g)].map((m) => [m[1], m[2]]));
  const catalog = [...objects.values()].find((o) => /\/Type\s*\/Catalog/.test(o));
  const order = new Map();
  const walk = (ref) => {
    const kids = (objects.get(ref) ?? '').match(/\/Kids\s*\[([^\]]*)\]/);
    if (kids) for (const [, kid] of kids[1].matchAll(/(\d+) 0 R/g)) walk(kid);
    else order.set(ref, order.size + 1);
  };
  const top = catalog?.match(/\/Pages (\d+) 0 R/)?.[1];
  if (top) walk(top);
  const pages = new Map();
  for (const [, name, ref] of text.matchAll(/\/((?:ix|stop)-\w+)\s*\[(\d+) 0 R/g)) {
    if (order.has(ref)) pages.set(name, order.get(ref));
  }
  return pages;
}
