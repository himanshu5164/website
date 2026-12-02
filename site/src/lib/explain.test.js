import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { chart, parse, split, hasFlowchart } from '../../../book/flowgen.mjs';
import { fillNote, plainNote } from './explain.js';

describe('line notes with live values', () => {
  const vars = { a: '{5, 12, 18, 23, 37, 41}', mid: '4', low: '0', high: '9', target: '41' };
  it('fills plain names and indexed vector values', () => {
    expect(fillNote('Is a[{mid}] ({a[mid]}) the target {target}?', vars)).toBe('Is a[4] (37) the target 41?');
  });
  it('never shows raw braces when a value is missing', () => {
    expect(fillNote('total = {total} + 1', {})).toBe('total = total + 1');
    expect(fillNote('({a[k]})', { a: '{1, 2}' })).toBe('(a[k])');
  });
  it('book version keeps the words and drops live values', () => {
    expect(plainNote('Is a[{mid}] ({a[mid]}) the target {target}?')).toBe('Is a[mid] the target target?');
  });
});

describe('flowcharts laid out from pseudocode', () => {
  it('an if inside a loop: every label drawn, no broken numbers', () => {
    const s = chart('t', 'T', ['ALGORITHM F(a, n)', '  FOR i ← 0 TO n - 1', '    IF a[i] = 0', '      RETURN i', '    END IF', '  END FOR', '  RETURN -1']);
    expect(s).not.toMatch(/NaN|undefined|Infinity/);
    for (const label of ['Start', 'i ← 0', 'i ≤ n - 1 ?', 'a[i] = 0 ?', 'Return i', 'i ← i + 1', 'Return -1']) expect(s).toContain(label);
    expect(s).not.toContain('>Stop<'); // every path returns
    expect(s).toContain('url(#tip-t)');
  });
  it('ELSE IF becomes a second decision, and a plain algorithm ends in Stop', () => {
    const nodes = parse(['IF a', '  x ← 1', 'ELSE IF b', '  x ← 2', 'ELSE', '  x ← 3', 'END IF', 'PRINT x']);
    expect(nodes.map((n) => n.type)).toEqual(['if', 'io']);
    expect(nodes[0].no[0]).toMatchObject({ type: 'if', cond: 'b' });
    expect(chart('u', 'U', ['PRINT x'])).toContain('>Stop<');
  });
  it('every committed algorithm from chapter 2 on can be drawn', () => {
    const algorithms = JSON.parse(readFileSync(new URL('../../../content/algorithms.json', import.meta.url), 'utf8'));
    for (const [path, lines] of Object.entries(algorithms).filter(([p]) => hasFlowchart(p) || p.startsWith('extra/'))) {
      for (const part of split(lines)) expect(() => chart('t', path, part), path).not.toThrow();
    }
  });
  it('a missing or stray END is an error, not a wrong chart', () => {
    expect(() => parse(['WHILE a', '  x ← 1'])).toThrow(/END WHILE/);
    expect(() => parse(['IF a', '  x ← 1', 'END WHILE'])).toThrow(/END IF/);
    expect(() => parse(['x ← 1', 'END IF'])).toThrow(/nothing to close/);
  });
  it('the pair-sum listing in chapter 2 matches the one its chart is drawn from', () => {
    const algorithms = JSON.parse(readFileSync(new URL('../../../content/algorithms.json', import.meta.url), 'utf8'));
    for (const lang of ['en', 'hinglish']) {
      const book = readFileSync(new URL(`../../../book/ch02-arrays.${lang}.md`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
      expect(book).toContain(algorithms['extra/pair-sum'].join('\n'));
    }
  });
});

describe('every program has its algorithm in pseudocode', () => {
  const algorithms = JSON.parse(readFileSync(new URL('../../../content/algorithms.json', import.meta.url), 'utf8'));
  const code = new URL('../../../code/', import.meta.url);
  for (const ch of readdirSync(code).filter((d) => /^ch\d+$/.test(d))) {
    for (const f of readdirSync(new URL(`${ch}/`, code)).filter((f) => f.endsWith('.cpp'))) {
      it(`${ch}/${f}`, () => {
        expect(algorithms[`${ch}/${f}`]?.[0]).toMatch(/\S/);
      });
    }
  }
});

describe('every note points at a real line of its program', () => {
  for (const ch of ['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08', 'ch09', 'ch10', 'ch11', 'ch12', 'ch13', 'ch14']) {
    const notes = JSON.parse(readFileSync(new URL(`../../../content/explain/${ch}.json`, import.meta.url), 'utf8'));
    for (const [path, ex] of Object.entries(notes)) {
      it(path, () => {
        const lines = readFileSync(new URL(`../../../code/${path}`, import.meta.url), 'utf8').split(/\r?\n/);
        expect(ex.idea.en.length).toBe(ex.idea.hinglish.length);
        for (const [n, note] of Object.entries(ex.lines)) {
          const code = lines[Number(n) - 1]?.trim() ?? '';
          // a note never sits on a blank line, a brace or a comment
          expect(code, `${path}:${n}`).not.toMatch(/^(\}|\{|\/\/.*)?$/);
          expect(note.en && note.hinglish, `${path}:${n}`).toBeTruthy();
        }
      });
    }
  }
});

describe('every {value} in a note exists when its line runs', () => {
  for (const ch of ['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08', 'ch09', 'ch10', 'ch11', 'ch12', 'ch13', 'ch14']) {
    const notes = JSON.parse(readFileSync(new URL(`../../../content/explain/${ch}.json`, import.meta.url), 'utf8'));
    for (const [path, ex] of Object.entries(notes)) {
      it(path, () => {
        const trace = JSON.parse(readFileSync(new URL(`../../../content/traces/${path.replace('.cpp', '.json')}`, import.meta.url), 'utf8'));
        const missing = new Set();
        for (const step of trace.steps) {
          const note = ex.lines[step.line];
          if (!note) continue;
          for (const [, name, index] of note.en.matchAll(/\{(\w+)(?:\[(\w+)\])?\}/g)) {
            for (const v of [name, index]) if (v && !/^\d+$/.test(v) && !(v in step.vars)) missing.add(`line ${step.line}: ${v}`);
          }
        }
        expect([...missing]).toEqual([]);
      });
    }
  }
});
