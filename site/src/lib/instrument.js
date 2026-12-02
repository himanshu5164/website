// Animation for code typed on the site: add recording calls to a copy of the program, run that
// copy on the online compiler, and turn its output back into the steps TracePlayer plays.
// Same step shape as the recorded traces in content/traces: { line, fn, depth, vars, out }.
// shortcut: only what cppFlow reads (no do/switch/class); a run stops after MAX_STEPS steps.
import { cppFlow } from './cppFlow.js';

export const MAX_STEPS = 300;

// C++ placed in front of the learner's program. Marks like @@T@@ separate steps from real output.
const HEADER = String.raw`#include <cstdlib>
#include <deque>
#include <initializer_list>
#include <iostream>
#include <list>
#include <map>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <utility>
#include <string>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <vector>
namespace dsa {
inline std::map<const void*, std::size_t> arrays;
inline std::vector<std::string> stack;
inline int steps = 0;
struct Unbuffered { Unbuffered() { std::cout.setf(std::ios::unitbuf); } } unbuffered;
struct Frame {
    Frame(const char* name) { stack.push_back(name); }
    ~Frame() { stack.pop_back(); }
};
template <class T> struct is_vector : std::false_type {};
template <class T> struct is_vector<std::vector<T>> : std::true_type {};
template <class T> struct is_vector<std::list<T>> : std::true_type {};
template <class T> struct is_vector<std::deque<T>> : std::true_type {};
template <class T> struct is_vector<std::set<T>> : std::true_type {};
template <class T> struct is_vector<std::unordered_set<T>> : std::true_type {};
template <class T> struct is_map : std::false_type {};
template <class K, class V> struct is_map<std::map<K, V>> : std::true_type {};
template <class K, class V> struct is_map<std::unordered_map<K, V>> : std::true_type {};
// linked-list nodes made with new and not yet deleted: only these are safe to follow
inline std::set<const void*> nodes;
template <class T, class = void> struct is_node : std::false_type {};
template <class T> struct is_node<T, std::void_t<typename T::dsaNode>> : std::true_type {};
template <class T, class = void> struct is_double : std::false_type {};
template <class T> struct is_double<T, std::void_t<typename T::dsaDouble>> : std::true_type {};
// a doubly linked node is written 'prev¦value': the value its prev link leads to, then its own
template <class T> std::string prevOf(const T* p) {
    if constexpr (is_double<T>::value) {
        const T* q = p->dsaPrev();
        return (!q ? "∅" : nodes.count(q) ? q->dsaValue() : "?") + "¦";
    } else {
        return "";
    }
}
template <class T> std::string chain(const T* p) {
    if (!p) return "nullptr";
    std::map<const void*, std::string> seen; // address -> value, so a circle can say where it returns to
    std::string o;
    while (p && nodes.count(p) && seen.size() < 16 && !seen.count(p)) {
        seen[p] = p->dsaValue();
        o += (o.empty() ? "" : ", ") + prevOf(p) + seen[p];
        p = p->dsaNext();
    }
    if (seen.empty()) return "?";
    if (p) o += seen.count(p) ? ", ↺ " + seen[p] : nodes.count(p) ? ", ..." : ", ?";
    return "→{" + o + "}";
}
// binary tree nodes are written as JSON: tree["50",["30",null,null],null]
template <class T, class = void> struct is_tree : std::false_type {};
template <class T> struct is_tree<T, std::void_t<typename T::dsaTree>> : std::true_type {};
inline std::string json(const std::string& s) {
    std::string o = "\"";
    for (char c : s) {
        if (c == '"' || c == '\\') o += '\\';
        o += c;
    }
    return o + "\"";
}
template <class T> std::string branch(const T* p, std::set<const void*>& seen, int depth) {
    if (!p) return "null";
    if (!nodes.count(p) || depth > 7 || seen.size() > 40 || !seen.insert(p).second) return "[\"?\",null,null]";
    std::string left = branch(p->dsaLeft(), seen, depth + 1);
    return "[" + json(p->dsaValue()) + "," + left + "," + branch(p->dsaRight(), seen, depth + 1) + "]";
}
template <class T> std::string tree(const T* p) {
    if (!p) return "nullptr";
    if (!nodes.count(p)) return "?";
    std::set<const void*> seen;
    return "tree" + branch(p, seen, 0);
}
inline std::string quoted(const std::string& s, char q) {
    std::string o(1, q);
    for (char c : s) {
        if (c == '\n') o += "\\n";
        else if (c == '\0') o += "\\0";
        else if (static_cast<unsigned char>(c) < 32) o += '?';
        else o += c;
        if (o.size() > 80) break;
    }
    return o + q;
}
template <class T> std::string show(const T& v);
// priority_queue hides its array; this reads it, to draw the heap
template <class T> struct is_queue : std::false_type {};
template <class... A> struct is_queue<std::priority_queue<A...>> : std::true_type {};
template <class... A> struct is_queue<std::stack<A...>> : std::true_type {};
template <class... A> struct is_queue<std::queue<A...>> : std::true_type {};
template <class T> struct is_pair : std::false_type {};
template <class A, class B> struct is_pair<std::pair<A, B>> : std::true_type {};
template <class Q> struct Peek : Q { static const typename Q::container_type& get(const Q& q) { return q.*&Peek::c; } };
// one box of an array; a list head (hash bucket) is squeezed into "10→15"
template <class T> std::string cell(const T& v) {
    std::string o = show(v);
    if constexpr (std::is_pointer_v<T>) {
        if constexpr (is_tree<std::remove_cv_t<std::remove_pointer_t<T>>>::value) {
            return !v ? "-" : nodes.count(v) ? v->dsaValue() : "?";
        }
        if constexpr (is_node<std::remove_cv_t<std::remove_pointer_t<T>>>::value) {
            if (!v) return "-";
            std::string c;
            for (std::size_t i = std::string("→{").size(); i + 1 < o.size(); i++) {
                if (o.compare(i, 2, ", ") == 0) c += "→", i++;
                else c += o[i];
            }
            return c;
        }
    }
    return o;
}
template <class T> std::string list(const T* p, std::size_t n) {
    std::string o = "{";
    for (std::size_t i = 0; i < n && i < 32; i++) o += (i ? ", " : "") + cell(p[i]);
    return o + (n > 32 ? "...}" : "}");
}
template <class T> std::string show(const T& v) {
    if constexpr (std::is_same_v<T, bool>) return v ? "true" : "false";
    else if constexpr (std::is_same_v<T, char>) return quoted(std::string(1, v), '\'');
    else if constexpr (std::is_arithmetic_v<T>) { std::ostringstream o; o.precision(10); o << v; return o.str(); }
    else if constexpr (std::is_same_v<T, std::string>) return quoted(v, '"');
    else if constexpr (std::is_array_v<T>) return list(&v[0], std::extent_v<T>);
    else if constexpr (is_vector<T>::value) {
        std::string o = "{";
        std::size_t i = 0;
        for (const auto& x : v) {
            if (i == 32) return o + "...}";
            o += (i++ ? ", " : "") + show<typename T::value_type>(x);
        }
        return o + "}";
    } else if constexpr (is_pair<T>::value) {
        return "(" + show(v.first) + ":" + show(v.second) + ")";
    } else if constexpr (is_queue<T>::value) {
        return show(Peek<T>::get(v));
    } else if constexpr (is_map<T>::value) {
        std::string o = "{";
        std::size_t i = 0;
        for (const auto& x : v) {
            if (i == 32) return o + "...}";
            o += (i++ ? ", " : "") + show<typename T::key_type>(x.first) + ": " + show<typename T::mapped_type>(x.second);
        }
        return o + "}";
    } else if constexpr (std::is_pointer_v<T>) {
        if constexpr (is_node<std::remove_cv_t<std::remove_pointer_t<T>>>::value) return chain(v);
        if constexpr (is_tree<std::remove_cv_t<std::remove_pointer_t<T>>>::value) return tree(v);
        auto it = arrays.find(static_cast<const void*>(v));
        return it == arrays.end() ? std::string("?") : list(v, it->second);
    } else return "?";
}
template <class T> void reg(const T& v) {
    if constexpr (std::is_array_v<T>) arrays[static_cast<const void*>(&v[0])] = std::extent_v<T>;
}
template <class T> std::string var(const char* name, const T& v) { return std::string(name) + "@@=@@" + show(v); }
inline void step(int line, std::initializer_list<std::string> vars) {
    if (steps++ >= MAX_STEPS) { std::cout << "@@STOP@@"; std::cout.flush(); std::exit(0); }
    std::cout << "@@T@@" << std::to_string(line) << "@@F@@" << (stack.empty() ? std::string("main") : stack.back()) << "@@F@@"
              << std::to_string(stack.empty() ? 0 : static_cast<int>(stack.size()) - 1);
    for (const auto& v : vars) std::cout << "@@F@@" << v;
    std::cout << "@@E@@\n";
}
}
#line 1
`.replace('MAX_STEPS', String(MAX_STEPS));

// Collects what the parser reports.
function collector() {
  const points = [];
  const functions = [];
  const globals = [];
  const decls = [];
  const scopes = [];
  const structs = [];
  const add = (p) => (points.push(p), p);
  return {
    points,
    functions,
    globals,
    decls,
    structs,
    struct: (s) => structs.push(s),
    open:() => scopes.push([]),
    close: (at) => scopes.pop()?.forEach((d) => (d.to = at)),
    declare: (list, from) =>
      list.forEach((d) => {
        const decl = { ...d, from, to: Infinity };
        decls.push(decl);
        scopes.at(-1)?.push(decl);
      }),
    global: (list) => globals.push(...list),
    enter: (name, open) => functions.push({ name, open }),
    point: (p) => add({ kind: 'before', ...p }),
    cond: (p) => add({ kind: 'cond', ...p }),
  };
}

// One plain sentence per statement; {x} and {a[i]} are filled with live values by fillNote().
function noteFor(point, visible) {
  const node = point.node ?? { type: 'process', text: point.text ?? '' };
  const safe = (s) => String(s).replace(/\{/g, '(').replace(/\}/g, ')');
  let en;
  let hi;
  if (node.type === 'if') en = hi = `Check: ${safe(node.cond)}?`;
  else if (node.type === 'loop') en = hi = `Loop check: ${safe(node.cond)}?`;
  else {
    const text = safe(node.text);
    let m;
    if ((m = text.match(/^Input (.*)$/))) [en, hi] = [`Read ${m[1]} from the input.`, `Input se ${m[1]} padho.`];
    else if ((m = text.match(/^Print (.*)$/))) [en, hi] = [`Print ${m[1]}.`, `${m[1]} print karo.`];
    else if ((m = text.match(/^make (.*)$/))) [en, hi] = [`Make ${m[1]}.`, `${m[1]} banao.`];
    else if (node.type === 'return') en = hi = `${text}.`;
    else if ((m = text.match(/^(.+?) ← (.+)$/))) [en, hi] = [`Set ${m[1]} to ${m[2]}.`, `${m[1]} mein ${m[2]} rakho.`];
    else [en, hi] = [`Run: ${text}.`, `Chalao: ${text}.`];
  }
  // current values of the variables this line reads
  const code = (point.text ?? '').replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, ' ').replace(/->\s*\w+/g, ' ');
  const values = new Map();
  for (const [, name, index] of code.matchAll(/\b([A-Za-z_]\w*)\b(?:\s*\[\s*(\w+)\s*\])?/g)) {
    const decl = visible.get(name);
    if (!decl) continue;
    if (index !== undefined) {
      if (/^\d+$/.test(index)) values.set(`${name}[${index}]`, `${name}[${index}] = {${name}[${index}]}`);
      else if (visible.has(index)) values.set(`${name}[${index}]`, `${name}[{${index}}] = {${name}[${index}]}`);
    } else if (!decl.array) values.set(name, `${name} = {${name}}`);
  }
  const now = [...values.values()].slice(0, 4).join(', ');
  return { en: now ? `${en} Now: ${now}.` : en, hinglish: now ? `${hi} Abhi: ${now}.` : hi };
}

// A struct that points to its own kind is a node: with fields left and right it is a tree,
// otherwise a list (following next, else the first link). These members, added just before
// its closing brace, remember which nodes exist and read one node.
function nodeMembers({ name, body }) {
  const fields = body.split(';').flatMap((line) => {
    if (line.includes('(')) return [];
    const self = new RegExp(`^\\s*${name}\\s*\\*`).test(line);
    return line.split(',').flatMap((part) => {
      const field = part.replace(/=.*|\{.*|\[.*/s, '').match(/(\w+)\s*$/);
      return field ? [{ name: field[1], self }] : [];
    });
  });
  const link = fields.find((f) => f.self && f.name === 'next') ?? fields.find((f) => f.self);
  if (!link) return '';
  const values = fields.filter((f) => !f.self).map((f) => `dsa::show(${f.name})`);
  const heap =
    ` static void* operator new(std::size_t n) { void* p = ::operator new(n); dsa::nodes.insert(p); return p; }` +
    ` static void operator delete(void* p) { dsa::nodes.erase(p); ::operator delete(p); }`;
  const has = (side) => fields.some((f) => f.self && f.name === side);
  if (has('left') && has('right')) {
    const [first = 'std::string("•")', ...rest] = values;
    const label = rest.length ? `${first} + " (" + ${rest.join(' + ", " + ')} + ")"` : first;
    return (
      ` using dsaTree = void;${heap}` +
      ` std::string dsaValue() const { return ${label}; }` +
      ` const ${name}* dsaLeft() const { return left; } const ${name}* dsaRight() const { return right; } `
    );
  }
  return (
    ` using dsaNode = void;${heap}${has('prev') ? ' using dsaDouble = void;' : ''}` +
    ` std::string dsaValue() const { return ${values.join(' + " " + ') || 'std::string("•")'}; }` +
    ` const ${name}* dsaNext() const { return ${link.name}; }${has('prev') ? ` const ${name}* dsaPrev() const { return prev; }` : ''} `
  );
}

// Returns the program with recording calls (line numbers unchanged) and the note for each line.
// Throws for code the reader does not handle.
export function instrument(source) {
  const info = collector();
  cppFlow(source, info);
  const lineOf = (offset) => source.slice(0, offset).split('\n').length;
  const inserts = []; // rank decides the order of texts added at the same place
  const insert = (at, text, rank = 1) => inserts.push({ at, text, rank });
  const notes = {};

  for (const s of info.structs) insert(s.close, nodeMembers(s));
  for (const f of info.functions) {
    const regs = f.name === 'main' ? info.globals.filter((g) => g.array).map((g) => ` dsa::reg(${g.name});`).join('') : '';
    insert(f.open + 1, ` dsa::Frame dsaFrame("${f.name}");${regs}`, 0);
  }
  for (const p of info.points) {
    const visible = new Map(info.decls.filter((d) => d.from <= p.from && p.from < d.to).map((d) => [d.name, d]));
    const vars = [...visible.keys()].map((n) => `dsa::var("${n}", ${n})`).join(', ');
    const line = lineOf(p.from + source.slice(p.from).match(/^\s*/)[0].length);
    const call = `dsa::step(${line}, {${vars}})`;
    notes[line] ??= noteFor(p, visible);
    if (p.kind === 'cond') {
      if (p.text.trim()) {
        insert(p.from, ` (${call}, (`);
        insert(p.to, '))', 0);
      } else insert(p.from, ` (${call}, true)`);
    } else if (p.wrap) {
      insert(p.from, `{ ${call}; `);
      insert(p.to, ' }', 0);
    } else insert(p.from, `${call}; `);
  }
  // arrays are registered after their declaration, so a function can show the array it receives
  for (const p of info.points) {
    if (p.kind !== 'before' || p.wrap) continue;
    const arrays = info.decls.filter((d) => d.array && d.from === p.to);
    if (arrays.length) insert(p.to, arrays.map((d) => ` dsa::reg(${d.name});`).join(''), 0.5);
  }

  inserts.sort((a, b) => a.at - b.at || a.rank - b.rank);
  let code = '';
  let done = 0;
  for (const i of inserts) {
    code += source.slice(done, i.at) + i.text;
    done = i.at;
  }
  return { code: HEADER + code + source.slice(done), notes };
}

// The run's output -> { steps, truncated, output }.
export function parseTrace(stdout) {
  const [first, ...rest] = stdout.split('@@T@@');
  let output = first;
  const steps = [];
  for (const chunk of rest) {
    const end = chunk.indexOf('@@E@@');
    if (end < 0) continue;
    const [line, fn, depth, ...pairs] = chunk.slice(0, end).split('@@F@@');
    const vars = Object.fromEntries(pairs.map((pair) => pair.split('@@=@@')));
    steps.push({ line: Number(line), fn, depth: Number(depth), vars, out: output });
    output += chunk.slice(end + '@@E@@'.length).replace(/^\n/, '');
  }
  const truncated = output.includes('@@STOP@@');
  output = output.replace(/@@STOP@@\n?/, '');
  // one last frame, so the final print is seen
  const last = steps.at(-1);
  if (last && !truncated && last.out !== output) steps.push({ ...last, out: output });
  return { steps, truncated, output };
}
