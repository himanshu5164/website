import { describe, it, expect } from 'vitest';
import { stripAnsi, parseDiagnostics, translateCompile, translateRuntime } from './errorTranslator.js';

// Real g++ 15 messages captured from broken programs (see book chapter 1, "When the compiler complains").
const real = {
  semicolon: "<source>:3:3: error: expected ',' or ';' before 'std'",
  semicolon2: "<source>:4:5: error: expected ';' before 'return'",
  undeclared: "<source>:2:27: error: 'totl' was not declared in this scope",
  cout: "<source>:2:14: error: 'cout' was not declared in this scope; did you mean 'std::cout'?",
  string: "<source>:1:14: error: 'string' was not declared in this scope",
  noType: "<source>:3:1: error: 'vector' does not name a type",
  brace: "<source>:3:2: error: expected '}' at end of input",
  primary: "<source>:2:22: error: expected primary-expression before ';' token",
  quote: '<source>:2:27: error: missing terminating " character',
  printVector: "<source>:3:50: error: no match for 'operator<<' (operand types are 'std::ostream' {aka 'std::basic_ostream<char>'} and 'std::vector<int>')",
  readInto: "<source>:3:10: error: no match for 'operator>>' (operand types are 'std::istream' and 'const int')",
  conversion: "<source>:1:22: error: invalid conversion from 'const char*' to 'int' [-fpermissive]",
  cannotConvert: "<source>:4:12: error: cannot convert 'std::string' to 'int' in initialization",
  fewArgs: "<source>:2:24: error: too few arguments to function 'int add(int, int)'",
  manyArgs: "<source>:2:24: error: too many arguments to function 'int add(int, int)'",
  redecl: "<source>:1:29: error: redeclaration of 'int x'",
  lvalue: '<source>:1:38: error: lvalue required as left operand of assignment',
  elseNoIf: "<source>:1:56: error: 'else' without a previous 'if'",
  noMember: "<source>:2:36: error: 'class std::vector<int>' has no member named 'push'",
  nonClass: "<source>:1:34: error: request for member 'size' in 'n', which is of non-class type 'int'",
  subscript: "<source>:1:33: error: invalid types 'int[int]' for array subscript",
  noMatching: "<source>:3:16: error: no matching function for call to 'f(int)'",
  refInit: "<source>:3:16: error: invalid initialization of non-const reference of type 'std::vector<int>&' from an rvalue of type 'int'",
  include: '<source>:1:10: fatal error: bits/stdc++h: No such file or directory',
  voidReturn: "<source>:1:19: error: return-statement with a value, in function returning 'void' [-fpermissive]",
  unqualified: "<source>:3:1: error: expected declaration before '}' token",
  paren: "<source>:2:23: error: expected ')' before '{' token",
  noMain: "/usr/bin/ld: crt1.o: in function `_start': undefined reference to `main'",
  undefRef: "/usr/bin/ld: /tmp/cc.o: in function `main': undefined reference to `helper()'",
};

const titleOf = (line, lang = 'en') => translateCompile([line], lang)[0]?.title;

describe('stripAnsi', () => {
  it('removes colour codes from Compiler Explorer output', () => {
    expect(stripAnsi('\u001b[01m\u001b[K<source>:1:23:\u001b[m\u001b[K \u001b[01;31m\u001b[Kerror: \u001b[m\u001b[Kexpected')).toBe('<source>:1:23: error: expected');
  });
});

describe('parseDiagnostics', () => {
  it('reads line, column, severity and message', () => {
    expect(parseDiagnostics([real.undeclared])).toEqual([{ line: 2, col: 27, severity: 'error', message: "'totl' was not declared in this scope" }]);
  });
  it('reads fatal errors and linker errors', () => {
    expect(parseDiagnostics([real.include])[0].severity).toBe('fatal error');
    expect(parseDiagnostics([real.undefRef])[0]).toMatchObject({ severity: 'linker', line: null });
  });
  it('accepts local g++ file names and curly quotes', () => {
    expect(parseDiagnostics(['hello.cpp:5:1: error: ‘x’ was not declared in this scope'])[0].line).toBe(5);
  });
});

describe('translateCompile', () => {
  const expected = {
    semicolon: 'Missing semicolon', semicolon2: 'Missing semicolon',
    undeclared: 'Unknown name', cout: 'Missing std:: or using namespace std', string: 'Missing std:: or using namespace std',
    noType: 'Unknown type', brace: 'Missing closing brace', primary: 'Something is missing in this expression',
    quote: 'Unclosed quote', printVector: 'C++ cannot print this directly', readInto: 'C++ cannot read into this',
    conversion: 'Wrong type of value', cannotConvert: 'Wrong type of value',
    fewArgs: 'Wrong number of arguments', manyArgs: 'Wrong number of arguments', redecl: 'Declared twice',
    lvalue: 'Assignment instead of comparison', elseNoIf: 'else without if', noMember: 'No such function on this type',
    nonClass: 'This is not an object', subscript: 'Indexing something that is not an array',
    noMatching: 'Arguments do not fit the function', refInit: 'Arguments do not fit the function',
    include: 'Header file not found', voidReturn: 'void function returns a value', unqualified: 'Extra closing brace',
    paren: 'Missing closing bracket', noMain: 'No main function', undefRef: 'Function declared but never written',
  };
  for (const [key, title] of Object.entries(expected)) {
    it(`explains "${key}"`, () => expect(titleOf(real[key])).toBe(title));
  }

  it('puts the name from the error into the explanation', () => {
    const [r] = translateCompile([real.undeclared], 'en');
    expect(r.fix).toContain('totl');
    expect(r.line).toBe(2);
  });
  it('speaks Hinglish too', () => {
    const [r] = translateCompile([real.semicolon], 'hinglish');
    expect(r.title).toBe('Semicolon chhoot gaya');
  });
  it('falls back to the raw message for errors it does not know', () => {
    const [r] = translateCompile(['<source>:1:1: error: something very rare'], 'en');
    expect(r.title).toBe('Compiler error');
    expect(r.message).toBe('something very rare');
  });
  it('shows only the first 3 errors and ignores warnings and notes', () => {
    const lines = ['<source>:1:1: warning: unused variable', ...Array(5).fill(real.undeclared), '<source>:1:1: note: candidate'];
    expect(translateCompile(lines, 'en')).toHaveLength(3);
  });
});

describe('translateRuntime', () => {
  it('segfault (exit code 139)', () => {
    expect(translateRuntime({ exitCode: 139, stderr: ['Program terminated with signal SIGSEGV (11)'] }, 'en').title).toBe('Segmentation fault');
  });
  it('out_of_range from .at()', () => {
    const stderr = ["terminate called after throwing an instance of 'std::out_of_range'", '  what():  vector::_M_range_check: __n (which is 10) >= this->size() (which is 3)', 'Program terminated with signal SIGABRT (6)'];
    expect(translateRuntime({ exitCode: 134, stderr }, 'en').title).toBe('Index out of range');
  });
  it('time limit', () => {
    expect(translateRuntime({ exitCode: 143, timedOut: true, stderr: ['Killed - processing time exceeded'] }, 'en').title).toBe('Too slow, or an infinite loop');
  });
  it('division by zero', () => {
    expect(translateRuntime({ exitCode: 136, stderr: ['Program terminated with signal SIGFPE (8)'] }, 'en').title).toBe('Division by zero');
  });
  it('too much memory', () => {
    expect(translateRuntime({ exitCode: 134, stderr: ["terminate called after throwing an instance of 'std::bad_alloc'"] }, 'en').title).toBe('Out of memory');
  });
  it('main returned non-zero', () => {
    expect(translateRuntime({ exitCode: 3, stderr: [] }, 'en').title).toBe('main returned 3');
  });
  it('normal exit is not an error', () => {
    expect(translateRuntime({ exitCode: 0, stderr: [] }, 'en')).toBeNull();
  });
});
