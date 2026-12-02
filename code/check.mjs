// Compiles every book example and practice solution with g++ and checks the output.
// Run: npm run check:code
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = join(tmpdir(), 'dsa_bk_check');
mkdirSync(buildDir, { recursive: true });

// Same rule the site's judge uses: ignore CRLF and trailing spaces at line ends / file end.
const normalize = (s) => s.replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trimEnd();

let failures = 0;
const fail = (msg) => { failures++; console.log('FAIL ' + msg); };

function compile(cppPath) {
  const exe = join(buildDir, basename(dirname(cppPath)) + '_' + basename(cppPath, '.cpp') + '.exe');
  try {
    execFileSync('g++', ['-std=c++17', '-O2', '-Wall', '-Wextra', '-Werror', cppPath, '-o', exe], { stdio: 'pipe' });
    return exe;
  } catch (e) {
    fail(`${cppPath} did not compile:\n${e.stderr}`);
    return null;
  }
}

function run(exe, input) {
  const r = spawnSync(exe, [], { input, encoding: 'utf8', timeout: 5000 });
  if (r.error) return { error: r.error.message };
  if (r.status !== 0) return { error: `exit code ${r.status}` };
  return { stdout: r.stdout };
}

// 1. Book examples: code/chXX/*.cpp with matching .out (and optional .in)
let examples = 0;
for (const ch of readdirSync(join(root, 'code')).filter((d) => /^ch\d+$/.test(d))) {
  for (const f of readdirSync(join(root, 'code', ch)).filter((f) => f.endsWith('.cpp'))) {
    const cpp = join(root, 'code', ch, f);
    const outFile = cpp.replace(/\.cpp$/, '.out');
    const inFile = cpp.replace(/\.cpp$/, '.in');
    if (!existsSync(outFile)) { fail(`${cpp} has no .out file`); continue; }
    const exe = compile(cpp);
    if (!exe) continue;
    const r = run(exe, existsSync(inFile) ? readFileSync(inFile, 'utf8') : '');
    if (r.error) fail(`${cpp}: ${r.error}`);
    else if (normalize(r.stdout) !== normalize(readFileSync(outFile, 'utf8'))) fail(`${cpp}: output differs\n--- got ---\n${r.stdout}`);
    examples++;
  }
}

// 2. Practice problems: every test must pass on the reference solution
let tests = 0;
for (const f of readdirSync(join(root, 'content', 'practice')).filter((f) => f.endsWith('.json'))) {
  for (const p of JSON.parse(readFileSync(join(root, 'content', 'practice', f), 'utf8'))) {
    const exe = compile(join(root, p.solution));
    if (!exe) continue;
    for (const [i, t] of [...p.examples, ...p.tests].entries()) {
      const r = run(exe, t.input);
      if (r.error) fail(`${p.id} test ${i}: ${r.error}`);
      else if (normalize(r.stdout) !== normalize(t.output)) fail(`${p.id} test ${i}: expected ${JSON.stringify(t.output)} got ${JSON.stringify(r.stdout)}`);
      tests++;
    }
    if (p.hints.length !== 3) fail(`${p.id}: needs exactly 3 hints`);
  }
}

console.log(`${examples} examples, ${tests} practice tests, ${failures} failures`);
process.exit(failures ? 1 : 0);
