// Records a real line-by-line run of every book example with gdb, for the site's
// "Watch it run" player. Run: npm run trace   (needs g++ and gdb with Python, e.g. MinGW-w64)
// Output: content/traces/chXX/<name>.json  { file, steps: [{ line, fn, depth, vars, out }], truncated, output }
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const work = join(tmpdir(), 'dsa_bk_trace');
mkdirSync(work, { recursive: true });

// Flush cout after every write, so the trace can show output appear line by line.
const unbuf = join(work, 'unbuf.h');
writeFileSync(unbuf, '#include <iostream>\nnamespace { struct TraceUnbuf { TraceUnbuf() { std::cout.setf(std::ios::unitbuf); } } trace_unbuf_instance; }\n');

// The compiler's install prefix: trace.py finds the libstdc++ pretty printers under it.
// libgcc.a lives at <prefix>/lib/gcc/<target>/<version>/libgcc.a
const gccPrefix = join(dirname(execFileSync('g++', ['-print-libgcc-file-name'], { encoding: 'utf8' }).trim()), '..', '..', '..', '..');

const normalize = (s) => s.replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trimEnd();
let failed = 0;

// Programs too long to record whole: the animation runs a copy with a smaller limit.
// [text in the program, smaller text, what the player says it shows]. Line numbers stay the same.
const SMALL = {
  'ch02/05_count_steps.cpp': ['k < 5', 'k < 1', 'n = 10'],
  'ch02/06_growth.cpp': ['n <= 32', 'n <= 8', 'n = 8'],
  'ch05/05_count_comparisons.cpp': ['k < 3', 'k < 1', 'n = 4'],
};

for (const ch of readdirSync(join(root, 'code')).filter((d) => /^ch\d+$/.test(d))) {
  const outDir = join(root, 'content', 'traces', ch);
  mkdirSync(outDir, { recursive: true });
  for (const f of readdirSync(join(root, 'code', ch)).filter((f) => f.endsWith('.cpp'))) {
    const cpp = join(root, 'code', ch, f);
    const exe = join(work, `${ch}_${basename(f, '.cpp')}.exe`);
    const inFile = cpp.replace(/\.cpp$/, '.in');
    const json = join(outDir, f.replace(/\.cpp$/, '.json'));
    let source = cpp;
    const small = SMALL[`${ch}/${f}`];
    if (small) {
      const text = readFileSync(cpp, 'utf8');
      if (!text.includes(small[0])) throw new Error(`${ch}/${f}: "${small[0]}" not found, update SMALL`);
      source = join(work, f); // same file name: trace.py matches frames by it
      writeFileSync(source, text.replace(small[0], small[1]));
    }
    execFileSync('g++', ['-std=c++17', '-g', '-O0', '-include', unbuf, source, '-o', exe], { stdio: 'pipe' });
    const r = spawnSync('gdb', ['--batch', '-nx', '-x', join(root, 'code', 'trace.py'), exe], {
      encoding: 'utf8',
      timeout: 120000,
      env: { ...process.env, TRACE_GCC_PREFIX: gccPrefix, TRACE_SRC: f, TRACE_IN: existsSync(inFile) ? inFile : '', TRACE_OUT: join(work, 'out.txt'), TRACE_JSON: json },
    });
    if (!existsSync(json)) {
      failed++;
      console.log(`FAIL ${ch}/${f}: no trace written\n${r.stderr || r.stdout}`);
      continue;
    }
    const t = JSON.parse(readFileSync(json, 'utf8'));
    // A finished trace must print exactly what the book says the program prints.
    const expected = readFileSync(cpp.replace(/\.cpp$/, '.out'), 'utf8');
    const lastOut = t.steps.at(-1)?.out ?? '';
    // A small run prints only the first lines of the full output.
    const got = normalize(t.output || lastOut);
    const same = small ? got !== '' && normalize(expected).startsWith(got) : got === normalize(expected);
    if (!t.truncated && !same) {
      failed++;
      console.log(`FAIL ${ch}/${f}: traced output differs from .out`);
    }
    if (small) writeFileSync(json, JSON.stringify({ ...t, demo: small[2] }));
    console.log(`${ch}/${f}: ${t.steps.length} steps${t.truncated ? ' (stopped early)' : ''}`);
  }
}
process.exit(failed ? 1 : 0);
