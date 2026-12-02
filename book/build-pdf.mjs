// npm run build:pdf               -> dist/dsa-cpp.en.pdf
// npm run build:pdf -- --lang hinglish -> dist/dsa-cpp.hinglish.pdf
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { mdToPdf } from 'md-to-pdf';
import './flowcharts.mjs'; // redraw from the current pseudocode before assembling
import { assemble, langFromArgs, root } from './assemble.mjs';
import { design } from './design.mjs';
import { collect, indexHtml, pdfPages } from './book-index.mjs';

const lang = langFromArgs();
const { title, subtitle, body } = assemble(lang);
const outline = readFileSync(join(root, 'book', 'outline.md'), 'utf8');
const { body: marked, terms } = collect(body, true);

mkdirSync(join(root, 'dist'), { recursive: true });
const dest = join(root, 'dist', `dsa-cpp.${lang}.pdf`);
// pages maps a link target to its page number; empty on the first pass
const render = async (pages) => {
  const content = design(marked, { lang, title, subtitle, outline, pages }) + `

${indexHtml(terms, lang, pages)}
`;
  const pdf = await mdToPdf(
    { content },
    {
      dest,
      basedir: root,
      stylesheet: [join(root, 'book', 'pdf.css')],
      highlight_style: 'github',
      // page margins and page numbers are set by @page in pdf.css
      pdf_options: { format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '17mm', bottom: '20mm', left: '17mm', right: '17mm' } },
    },
  );
  if (!pdf?.filename) throw new Error('PDF was not written');
  return content;
};

// first pass finds the page of every target, second pass prints those numbers
await render(new Map());
const pages = pdfPages(readFileSync(dest));
const content = await render(pages);
const wanted = [...content.matchAll(/href="#((?:ix|stop)-\w+)"/g)].map((m) => m[1]);
const lost = wanted.filter((id) => !pages.has(id));
if (lost.length) throw new Error(`no page number for ${lost.length} links, such as ${lost.slice(0, 3).join(', ')}`);
const moved = [...pdfPages(readFileSync(dest))].filter(([id, page]) => pages.get(id) !== page);
if (moved.length) throw new Error(`page numbers moved between passes: ${moved.length}`);
console.log(`wrote ${dest} (${terms.length} index terms)`);
