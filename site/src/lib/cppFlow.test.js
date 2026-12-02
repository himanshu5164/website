import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { cppFlow, toPseudocode } from './cppFlow.js';
import { chartNodes, parse } from '../../../book/flowgen.mjs';

describe('flowchart steps read from C++', () => {
  it('for, if, return and cout', () => {
    const [f] = cppFlow('int find(int a[], int n) {\n  for (int i = 0; i < n; i++) {\n    if (a[i] == 7) return i; // found\n  }\n  cout << "none; {x}" << "\\n";\n  return -1;\n}');
    expect(f.name).toBe('find');
    expect(f.nodes).toEqual([
      { type: 'process', text: 'i ← 0', isInit: true },
      { type: 'loop', cond: 'i < n', for: 'FOR i ← 0 TO n - 1', body: [{ type: 'if', cond: 'a[i] = 7', yes: [{ type: 'return', text: 'Return i' }], no: [] }, { type: 'process', text: 'i ← i + 1', isStep: true }] },
      { type: 'io', text: 'Print "none; {x}"' },
      { type: 'return', text: 'Return -1' },
    ]);
  });
  it('else if, while, input, and main ends in Stop instead of return 0', () => {
    const [f] = cppFlow('int main() { int n; cin >> n; while (n >= 2 && n != 9) { if (n <= 5) { n += 1; } else if (n > 7) { n = n - 1; } else { break; } } return 0; }');
    expect(f.nodes.map((x) => x.type)).toEqual(['process', 'io', 'loop']);
    expect(f.nodes[2].cond).toBe('n ≥ 2 AND n ≠ 9');
    expect(f.nodes[2].body[0].cond).toBe('n ≤ 5');
    expect(f.nodes[2].body[0].no[0].yes).toEqual([{ type: 'process', text: 'n ← n - 1' }]);
  });
  it('writes the same code as pseudocode', () => {
    const source = 'int find(int a[], int n) { for (int i = 0; i < n; i++) { if (a[i] == 7) return i; } return -1; }';
    expect(toPseudocode(cppFlow(source))).toEqual(['ALGORITHM find(a, n)', '  FOR i ← 0 TO n - 1', '    IF a[i] = 7', '      RETURN i', '    END IF', '  END FOR', '  RETURN -1']);
  });
  it('main gets START and STOP; counting down, ELSE IF, WHILE and range-for read well', () => {
    const source = 'int main() { int n; cin >> n; for (int i = n; i > 0; i--) { n += i; } while (n > 9) { if (n > 99) { break; } else if (n > 50) { n--; } else { n = n - 2; } } for (int x : a) { cout << x << endl; } return 0; }';
    expect(toPseudocode(cppFlow(source))).toEqual([
      'ALGORITHM main', 'START', '  INPUT n', '  FOR i ← n DOWN TO 1', '    n ← n + i', '  END FOR', '  WHILE n > 9', '    IF n > 99', '      BREAK', '    ELSE IF n > 50', '      n ← n - 1', '    ELSE', '      n ← n - 2', '    END IF', '  END WHILE', '  FOR EACH x IN a', '    PRINT x', '  END FOR', 'STOP',
    ]);
  });
  it('half-typed code throws instead of drawing something wrong', () => {
    for (const bad of ['int main() { if (a', 'int main() { x = 1 }', 'int main() {', 'hello']) expect(() => cppFlow(bad), bad).toThrow();
  });
  const code = new URL('../../../code/', import.meta.url);
  for (const ch of readdirSync(code).filter((d) => /^(ch\d+|practice)$/.test(d))) {
    for (const file of readdirSync(new URL(`${ch}/`, code)).filter((f) => f.endsWith('.cpp'))) {
      it(`draws ${ch}/${file}`, () => {
        for (const f of cppFlow(readFileSync(new URL(`${ch}/${file}`, code), 'utf8'))) {
          expect(chartNodes('t', f.name, f.nodes)).not.toMatch(/NaN|undefined|Infinity/);
          const text = toPseudocode([f]);
          expect(text.join('\n')).not.toMatch(/undefined|\[object/);
          expect(() => parse(text), text.join('\n')).not.toThrow(); // every block is closed properly
        }
      });
    }
  }
});
