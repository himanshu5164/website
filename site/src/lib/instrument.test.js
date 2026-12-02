// The recording copy must compile, print exactly what the original prints, and report real values.
// Needs g++ on PATH; the compile tests are skipped without it.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFile, spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { instrument, parseTrace, MAX_STEPS } from './instrument.js';
import { fillNote } from './explain.js';

const hasCompiler = spawnSync('g++', ['--version']).status === 0;
const work = join(tmpdir(), 'dsa_bk_live');
mkdirSync(work, { recursive: true });
const sh = (file, args, input) =>
  new Promise((resolve, reject) => {
    const child = execFile(file, args, { maxBuffer: 1 << 24, timeout: 60000 }, (error, stdout, stderr) => (error ? reject(new Error(stderr || error.message)) : resolve(stdout)));
    child.stdin.end(input ?? '');
  });

async function record(name, source, stdin) {
  const { code, notes } = instrument(source);
  const cpp = join(work, `${name}.cpp`);
  writeFileSync(cpp, code);
  await sh('g++', ['-std=c++17', '-O1', cpp, '-o', join(work, `${name}.exe`)]);
  const stdout = (await sh(join(work, `${name}.exe`), [], stdin)).replace(/\r\n/g, '\n');
  return { ...parseTrace(stdout), notes };
}

const tidy = (s) => s.replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trimEnd();

describe('recording lines', () => {
  it('keeps line numbers and wraps bodies written without braces', () => {
    const { code } = instrument('int main() {\n  int x = 1;\n  if (x > 0) x = 2; else if (x < 0) x = 3;\n  return 0;\n}');
    const mine = code.slice(code.indexOf('#line 1\n') + '#line 1\n'.length);
    expect(mine.split('\n')).toHaveLength(5);
    expect(mine).toContain('else { dsa::step(3');
  });
  it('code it cannot read throws', () => {
    expect(() => instrument('int main() { do { } while (1); }')).toThrow();
    expect(() => instrument('int main() { int x = 1')).toThrow();
  });
});

describe.skipIf(!hasCompiler)('a live recording', () => {
  it('shows values, array arguments, calls and notes', { timeout: 60000 }, async () => {
    const source = [
      '#include <iostream>',
      'using namespace std;',
      'int find(int a[], int n) {',
      '    for (int i = 0; i < n; i++)',
      '        if (a[i] > 15) return i; // first big one',
      '    return -1;',
      '}',
      'int main() {',
      '    int marks[3] = {10, 20, 30};',
      '    int at = find(marks, 3);',
      '    cout << at << "\\n";',
      '    return 0;',
      '}',
    ].join('\n');
    const { steps, output, notes, truncated } = await record('values', source);
    expect(output).toBe('1\n');
    expect(truncated).toBe(false);
    const inside = steps.find((s) => s.fn === 'find' && s.line === 5 && s.vars.i === '1');
    expect(inside).toMatchObject({ depth: 1, vars: { a: '{10, 20, 30}', n: '3', i: '1' } });
    expect(fillNote(notes[5].en, inside.vars)).toBe('Check: a[i] > 15? Now: a[1] = 20.');
    expect(steps.at(-1).out).toBe('1\n');
  });
  it('stops an endless loop at the step limit', { timeout: 60000 }, async () => {
    const run = await record('endless', 'int main() { int i = 0; while (true) { i = i + 1; } }');
    expect(run.truncated).toBe(true);
    expect(run.steps).toHaveLength(MAX_STEPS);
  });

  const root = new URL('../../../', import.meta.url);
  const programs = [];
  for (const ch of readdirSync(new URL('code/', root)).filter((d) => /^ch\d+$/.test(d))) {
    for (const f of readdirSync(new URL(`code/${ch}/`, root)).filter((f) => f.endsWith('.cpp'))) {
      const base = `code/${ch}/${f.replace('.cpp', '')}`;
      const input = new URL(`${base}.in`, root);
      programs.push([`${ch}/${f}`, new URL(`${base}.cpp`, root), existsSync(input) ? readFileSync(input, 'utf8') : '', readFileSync(new URL(`${base}.out`, root), 'utf8')]);
    }
  }
  for (const file of readdirSync(new URL('content/practice/', root))) {
    for (const p of JSON.parse(readFileSync(new URL(`content/practice/${file}`, root), 'utf8'))) {
      programs.push([p.solution, new URL(p.solution, root), p.examples[0].input, p.examples[0].output]);
    }
  }
  it.concurrent.each(programs)('%s prints the same while being recorded', { timeout: 120000 }, async (name, url, input, expected) => {
    const run = await record(name.replace(/\W/g, '_'), readFileSync(url, 'utf8'), input);
    expect(run.steps.length).toBeGreaterThan(0);
    if (run.truncated) expect(tidy(expected).startsWith(tidy(run.output))).toBe(true);
    else expect(tidy(run.output)).toBe(tidy(expected));
  });
});

describe.skipIf(!hasCompiler)('a linked list recording', () => {
  it('shows pointers as chains and never follows a deleted node', { timeout: 60000 }, async () => {
    const source = [
      '#include <iostream>',
      'using namespace std;',
      'struct Node {',
      '    int value;',
      '    Node* next;',
      '};',
      'int main() {',
      '    Node* head = new Node{1, new Node{2, nullptr}};',
      '    Node *gone = head;',
      '    head = head->next;',
      '    delete gone;',
      '    cout << head->value << "\\n";',
      '    return 0;',
      '}',
    ].join('\n');
    const { steps, output } = await record('linked', source);
    expect(output).toBe('2\n');
    const at = (line) => steps.find((s) => s.line === line).vars;
    expect(at(10)).toEqual({ head: '→{1, 2}', gone: '→{1, 2}' });
    expect(at(12)).toEqual({ head: '→{2}', gone: '?' });
    expect(fillNote('head is {head}', at(12))).toBe('head is 2');
  });
});

describe.skipIf(!hasCompiler)('doubly and circular list recordings', () => {
  it('writes the prev value of each doubly node and where a circle returns to', { timeout: 60000 }, async () => {
    const source = [
      '#include <iostream>',
      'using namespace std;',
      'struct Node {',
      '    int value;',
      '    Node* next;',
      '    Node* prev;',
      '};',
      'int main() {',
      '    Node* a = new Node{1, nullptr, nullptr};',
      '    Node* b = new Node{2, nullptr, a};',
      '    a->next = b;',
      '    b->next = a;',
      '    a->prev = b;',
      '    cout << a->value << "\\n";',
      '    return 0;',
      '}',
    ].join('\n');
    const { steps } = await record('doubly', source);
    const at = (line) => steps.find((s) => s.line === line).vars;
    expect(at(12).a).toBe('→{∅¦1, 1¦2}');
    expect(at(14).a).toBe('→{2¦1, 1¦2, ↺ 1}');
    expect(fillNote('a is {a}', at(14))).toBe('a is 1');
  });
});

describe.skipIf(!hasCompiler)('a tree, table and pair recording', () => {
  it('writes them the way the animation player reads them', { timeout: 60000 }, async () => {
    const source = [
      '#include <iostream>',
      '#include <utility>',
      'using namespace std;',
      'struct Node {',
      '    int value;',
      '    Node* left;',
      '    Node* right;',
      '};',
      'int main() {',
      '    Node* root = new Node{50, new Node{30, nullptr, nullptr}, nullptr};',
      '    int g[2][2] = {{0, 1}, {1, 0}};',
      '    pair<int, int> p = {4, 9};',
      '    cout << root->value + g[0][1] + p.second;',
      '    return 0;',
      '}',
    ].join(String.fromCharCode(10));
    const { steps, output } = await record('shapes', source);
    expect(output).toBe('60');
    const at = steps.find((s) => s.line === 13).vars;
    expect(JSON.parse(at.root.slice(4))).toEqual(['50', ['30', null, null], null]);
    expect(at.g).toBe('{{0, 1}, {1, 0}}');
    expect(at.p).toBe('(4:9)');
    expect(fillNote('root is {root}', at)).toBe('root is 50');
  });
});
