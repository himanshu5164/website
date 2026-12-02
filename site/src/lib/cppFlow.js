// Reads the beginner C++ used in this book and turns each function into flowchart steps
// (the same shape book/flowgen.mjs lays out). Used when a learner edits the code on the site.
// shortcut: handles structs of plain fields, functions, if/else, for, while, return, break and statements;
// do-while, switch and classes throw, which the page shows as "cannot draw this yet".

const LITERAL = /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/;

// Comments, #include and using lines are blanked (same length, so positions still match the source);
// strings and characters stay as they are.
const blank = (m) => m.replace(/[^\n]/g, ' ');
const clean = (source) =>
  source
    .replace(/\/\/.*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (m) => (m[0] === '/' ? blank(m) : m))
    .replace(/^\s*(#.*|using\s[^;]*;)/gm, blank);

// C++ operators -> the pseudocode signs, outside of quotes only.
const maths = (s) =>
  s
    .split(LITERAL)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/->/g, '.') // node->next reads as node.next
            .replace(/==/g, '\u0000')
            .replace(/!=/g, '≠')
            .replace(/(?<!<)<=/g, '≤')
            .replace(/(?<!>)>=(?!=)/g, '≥')
            .replace(/(?<![+\-*/%&|^<>≤≥≠])=/g, '←')
            .replace(/\u0000/g, '=')
            .replace(/&&/g, 'AND')
            .replace(/\|\|/g, 'OR'),
    )
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

// The last branch is a struct name (capitalised in this book): "Node* p", "Node *p", "Node a".
export const TYPE = /^(?:const\s+|static\s+|unsigned\s+)*(?:(?:long\s+long|long|short|size_t|int|double|float|char|bool|string|auto|(?:vector|list|deque|stack|queue|pair|priority_queue|(?:unordered_)?(?:map|set))\s*<[^;=()]*>)(?:\s*&)?\s+|[A-Z]\w*(?:\s*[*&]+\s*|\s+)(?=[A-Za-z_]))/;

// Split at a separator, ignoring the ones inside quotes or brackets.
export function splitTop(text, sep) {
  const out = [''];
  let depth = 0;
  let quote = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === '\\') out[out.length - 1] += c + text[++i];
      else {
        out[out.length - 1] += c;
        if (c === quote) quote = '';
      }
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    if ('([{'.includes(c)) depth++;
    if (')]}'.includes(c)) depth--;
    if (!depth && text.startsWith(sep, i)) {
      out.push('');
      i += sep.length - 1;
    } else out[out.length - 1] += c;
  }
  return out.map((s) => s.trim());
}

// "int i = 0; i < n; i++" is a counting loop: pseudocode writes it as FOR i ← 0 TO n - 1.
function counter(init, cond, step) {
  const start = init.replace(TYPE, '').match(/^(\w+)\s*=\s*([^,]+)$/);
  if (!start) return null;
  const [, v, from] = start;
  const test = cond.match(new RegExp(`^${v}\\s*(<=|>=|<|>)\\s*([^&|]+)$`));
  const up = new RegExp(`^(${v}\\s*\\+\\+|\\+\\+\\s*${v}|${v}\\s*\\+=\\s*1|${v}\\s*=\\s*${v}\\s*\\+\\s*1)$`).test(step);
  const down = new RegExp(`^(${v}\\s*--|--\\s*${v}|${v}\\s*-=\\s*1|${v}\\s*=\\s*${v}\\s*-\\s*1)$`).test(step);
  if (!test || !(up || down) || up !== test[1].startsWith('<')) return null;
  const [, op, limit] = test;
  const b = maths(limit);
  // "< b" stops one early, so the last value is b - 1 (and b + 1 going down)
  const to = op.length === 2 ? b : /^-?\d+$/.test(b) ? String(Number(b) + (up ? -1 : 1)) : up ? (b.endsWith(' + 1') ? b.slice(0, -4) : `${b} - 1`) : b.endsWith(' - 1') ? b.slice(0, -4) : `${b} + 1`;
  return `FOR ${v} ← ${maths(from)} ${up ? 'TO' : 'DOWN TO'} ${to}`;
}

// The same steps written as the book's pseudocode.
export function toPseudocode(functions) {
  const lines = [];
  const walk = (nodes, pad) => {
    for (const n of nodes) {
      if (n.isInit || n.isStep) continue; // already inside the FOR line
      if (n.type === 'process') {
        if (!/^make [^[]*$/.test(n.text)) lines.push(pad + n.text); // "int n;" is not a step
      } else if (n.type === 'io') lines.push(pad + n.text.replace(/^(Input|Print)/, (w) => w.toUpperCase()));
      else if (n.type === 'return') lines.push(pad + n.text.replace(/^Return/, 'RETURN').replace(/^Break:.*/, 'BREAK').replace(/^Continue:.*/, 'CONTINUE'));
      else if (n.type === 'if') {
        let branch = n;
        lines.push(`${pad}IF ${branch.cond}`);
        walk(branch.yes, `${pad}  `);
        while (branch.no.length === 1 && branch.no[0].type === 'if') {
          [branch] = branch.no;
          lines.push(`${pad}ELSE IF ${branch.cond}`);
          walk(branch.yes, `${pad}  `);
        }
        if (branch.no.length) {
          lines.push(`${pad}ELSE`);
          walk(branch.no, `${pad}  `);
        }
        lines.push(`${pad}END IF`);
      } else {
        const each = n.cond.match(/^another (.+) in (.+)$/);
        const head = n.for ?? (each ? `FOR EACH ${each[1]} IN ${each[2]}` : `WHILE ${n.cond}`);
        lines.push(pad + head);
        walk(n.body, `${pad}  `);
        lines.push(`${pad}END ${head.startsWith('WHILE') ? 'WHILE' : 'FOR'}`);
      }
    }
  };
  functions.forEach((f, i) => {
    if (i) lines.push('');
    lines.push(`ALGORITHM ${f.name}${f.params.length ? `(${f.params.join(', ')})` : ''}`);
    if (f.name === 'main') lines.push('START');
    walk(f.nodes, '  ');
    if (f.name === 'main') lines.push('STOP');
  });
  return lines;
}

export const declared = (text) =>
  TYPE.test(text)
    ? splitTop(text.replace(TYPE, ''), ',').flatMap((part) => {
        const m = part.match(/^[*&\s]*([A-Za-z_]\w*)\s*(\[)?/);
        return m ? [{ name: m[1], array: Boolean(m[2]) }] : [];
      })
    : [];

function simple(text) {
  const bump = text.match(/^(?:(\+\+|--)\s*([\w[\]]+)|([\w[\]]+)\s*(\+\+|--))$/);
  if (bump) {
    const v = bump[2] ?? bump[3];
    return { type: 'process', text: `${v} ← ${v} ${(bump[1] ?? bump[4])[0]} 1` };
  }
  const change = text.match(/^([\w[\]]+)\s*([+\-*/%])=\s*(.+)$/);
  if (change) return { type: 'process', text: `${change[1]} ← ${change[1]} ${change[2]} ${maths(change[3])}` };
  if (/^cin\b/.test(text)) return { type: 'io', text: `Input ${splitTop(text, '>>').slice(1).join(', ')}` };
  if (/^cout\b/.test(text)) {
    const parts = splitTop(text, '<<').slice(1).filter((p) => !/^("\\n"|'\\n'|endl)$/.test(p));
    return { type: 'io', text: `Print ${parts.join(', ').replace(/\\n/g, '') || 'a new line'}` };
  }
  if (TYPE.test(text)) {
    const rest = text.replace(TYPE, '');
    return { type: 'process', text: rest.includes('=') ? maths(rest) : `make ${maths(rest)}` };
  }
  return { type: 'process', text: maths(text) };
}

// `info` (optional, from instrument.js) is told where each statement, scope and variable is.
export function cppFlow(source, info) {
  const src = clean(source);
  let at = 0;
  const fail = (why) => {
    throw new Error(why);
  };
  const skip = () => {
    while (/\s/.test(src[at] ?? '')) at++;
  };
  const word = (w) => {
    skip();
    if (!src.startsWith(w, at) || /\w/.test(src[at + w.length] ?? '')) return false;
    at += w.length;
    return true;
  };
  // Read up to one of `stops` that is not inside quotes or brackets.
  const until = (stops) => {
    const from = at;
    let depth = 0;
    let quote = '';
    for (; at < src.length; at++) {
      const c = src[at];
      if (quote) {
        if (c === '\\') at++;
        else if (c === quote) quote = '';
      } else if (c === '"' || c === "'") quote = c;
      else if (!depth && stops.includes(c)) return src.slice(from, at);
      else if ('([{'.includes(c)) depth++;
      else if (')]}'.includes(c)) depth--;
    }
    return fail(`missing ${stops}`);
  };
  let inner = { from: 0, to: 0 }; // where the last ( ... ) content sits
  const parens = () => {
    skip();
    if (src[at++] !== '(') fail('missing (');
    const from = at;
    const inside = until(')');
    inner = { from, to: at };
    at++;
    return inside.trim();
  };

  // inBlock: the statement sits directly inside { }, so a line can be added in front of it.
  const statement = (inBlock = false) => {
    skip();
    if (src[at] === '{') {
      at++;
      info?.open();
      const list = [];
      for (skip(); src[at] !== '}'; skip()) {
        if (at >= src.length) fail('missing }');
        list.push(...statement(true));
      }
      info?.close(at);
      at++;
      return list;
    }
    if (src[at] === ';') {
      at++;
      return [];
    }
    const from = at;
    const point = () => info?.point({ from, wrap: !inBlock });
    const done = (p, nodes, text) => {
      if (p) Object.assign(p, { to: at, node: nodes.at(-1), text });
      return nodes;
    };
    if (word('if')) {
      const p = point();
      const raw = parens();
      const yes = statement();
      const no = word('else') ? statement() : [];
      return done(p, [{ type: 'if', cond: maths(raw), yes, no }], raw);
    }
    if (word('while')) {
      const raw = parens();
      const p = info?.cond({ ...inner, text: raw });
      const loop = { type: 'loop', cond: maths(raw), body: [] };
      if (p) p.node = loop;
      loop.body = statement();
      return [loop];
    }
    if (word('for')) {
      info?.open();
      const head = parens();
      const span = inner;
      const parts = splitTop(head, ';');
      const loop = { type: 'loop', cond: '', body: [] };
      if (parts.length === 1) {
        const [item, list] = head.split(/\s:\s/);
        const p = point();
        info?.declare(declared(item), span.to);
        loop.cond = `another ${item.replace(TYPE, '')} in ${list}`;
        loop.body = statement();
        info?.close(at);
        return done(p, [loop], head);
      }
      const [init, cond, step] = parts;
      if (info) {
        const after = at;
        at = span.from;
        until(';');
        const condFrom = at + 1;
        at = condFrom;
        until(';');
        info.declare(declared(init), condFrom);
        const p = info.cond({ from: condFrom, to: at, text: cond });
        p.node = loop;
        at = after;
      }
      loop.cond = maths(cond) || 'true';
      loop.body = statement();
      info?.close(at);
      const forLine = counter(init, cond, step ?? '');
      if (forLine) loop.for = forLine;
      const mark = (node, flag) => (forLine ? { ...node, [flag]: true } : node);
      if (step) loop.body.push(mark(simple(step), 'isStep'));
      return [...(init ? [mark(simple(init), 'isInit')] : []), loop];
    }
    if (word('do') || word('switch')) fail('do and switch are not drawn');
    const p = point();
    const text = until(';}').trim();
    if (src[at++] !== ';') fail('missing ;');
    info?.declare(declared(text), at);
    if (/^return\b/.test(text)) return done(p, [{ type: 'return', text: `Return ${maths(text.slice(6))}`.trim() }], text);
    if (text === 'break') return done(p, [{ type: 'return', text: 'Break: leave the loop' }], text);
    if (text === 'continue') return done(p, [{ type: 'return', text: 'Continue: next round' }], text);
    return done(p, [simple(text)], text);
  };

  const functions = [];
  for (skip(); at < src.length; skip()) {
    const head = until(';{').trim();
    const struct = src[at] === '{' && head.match(/^struct\s+(\w+)$/);
    if (struct) {
      at++;
      const body = until('}');
      info?.struct({ name: struct[1], body, close: at });
      at++; // the ; that follows is skipped as an empty declaration
      continue;
    }
    if (src[at] === ';') {
      info?.global(declared(head));
      at++; // a global variable or a declaration
      continue;
    }
    if (head.endsWith('=')) {
      info?.global(declared(head));
      at++; // a global array with its values: skip the { ... }
      until('}');
      at++;
      continue;
    }
    const m = head.match(/\b([A-Za-z_]\w*)\s*\(([^{}]*)\)\s*(?:const)?$/);
    if (!m) fail('only functions are drawn');
    // parameter names only: "int a[], int& n" -> a, n
    // template arguments go first: the comma inside pair<string, int> does not separate parameters
    let list = m[2];
    while (/<[^<>]*>/.test(list)) list = list.replace(/<[^<>]*>/g, '');
    const params = splitTop(list, ',')
      .map((p) => p.replace(/\[[^\]]*\]/g, '').match(/(\w+)\s*$/)?.[1])
      .filter(Boolean);
    skip();
    info?.open();
    info?.enter(m[1], at);
    info?.declare(params.map((name) => ({ name, array: false })), at);
    let nodes = statement();
    info?.close(at - 1);
    // main's closing "return 0" is just the end of the program: show Stop instead
    if (m[1] === 'main' && nodes.at(-1)?.text === 'Return 0') nodes = nodes.slice(0, -1);
    functions.push({ name: m[1], params, nodes });
  }
  if (!functions.length) fail('no function found');
  return functions;
}
