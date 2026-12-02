// npm run build:docx               -> dist/dsa-cpp.en.docx
// npm run build:docx -- --lang hinglish -> dist/dsa-cpp.hinglish.docx
// Needs pandoc on PATH (winget install JohnMacFarlane.Pandoc).
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import './flowcharts.mjs'; // redraw from the current pseudocode before assembling
import { assemble, langFromArgs, root } from './assemble.mjs';
import { collect, indexMarkdown } from './book-index.mjs';

const lang = langFromArgs();
const { title, subtitle, body } = assemble(lang, 'docx');

const src = join(tmpdir(), `dsa-cpp.${lang}.md`);
writeFileSync(src, `---\ntitle: "${title}"\nsubtitle: "${subtitle}"\n---\n\n${body}${indexMarkdown(collect(body).terms, lang)}`);

mkdirSync(join(root, 'dist'), { recursive: true });
const dest = join(root, 'dist', `dsa-cpp.${lang}.docx`);
const ref = join(root, 'book', 'reference.docx');
const args = [src, '-f', 'markdown-yaml_metadata_block+yaml_metadata_block', '-o', dest, '--toc', '--toc-depth=1', `--resource-path=${root}`];
if (existsSync(ref)) args.push(`--reference-doc=${ref}`);

try {
  execFileSync('pandoc', args, { stdio: 'inherit' });
} catch (e) {
  if (e.code === 'ENOENT') throw new Error('pandoc not found. Install it: winget install JohnMacFarlane.Pandoc, then open a new terminal.');
  throw e;
}
console.log('wrote ' + dest);
