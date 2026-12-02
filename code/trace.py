# gdb Python script: steps through one example program and records, for every line it
# executes in the source file, the line number, the function, visible variables and the
# output printed so far. Driven by code/trace.mjs (env vars below). Writes JSON.
import gdb, json, os, re

SRC = os.environ["TRACE_SRC"]          # basename of the .cpp, e.g. 04_binary_search.cpp
STDIN = os.environ.get("TRACE_IN", "")  # path of input file or ""
OUT = os.environ["TRACE_OUT"]           # file that receives the program's stdout
RESULT = os.environ["TRACE_JSON"]       # where to write the trace
MAX_STEPS = int(os.environ.get("TRACE_MAX", "300"))

# libstdc++ pretty printers, so vectors and strings print as values, not internals.
# MinGW ships them under share/gcc-<version>/python next to the compiler.
import glob, sys
for p in sorted(glob.glob(os.path.join(os.path.dirname(gdb.PYTHONDIR), "..", "..", "share", "gcc-*", "python"))) + \
         sorted(glob.glob(os.path.join(os.environ.get("TRACE_GCC_PREFIX", ""), "share", "gcc-*", "python"))):
    if os.path.isdir(os.path.join(p, "libstdcxx")) and p not in sys.path:
        sys.path.insert(0, p)
try:
    from libstdcxx.v6.printers import register_libstdcxx_printers
    register_libstdcxx_printers(None)
except ImportError:
    pass  # traces still work, containers just print raw

for cmd in ["set pagination off", "set confirm off", "set print pretty off",
            "set print elements 32", "set print address off", "set width 0"]:
    gdb.execute(cmd)


def ours(frame):
    try:
        sal = frame.find_sal()
        return sal.symtab is not None and os.path.basename(sal.symtab.filename) == SRC
    except gdb.error:
        return False


def depth(frame):
    """How many of our own functions are on the stack (main = 0)."""
    n, f = -1, frame
    while f is not None:
        if ours(f):
            n += 1
        f = f.older()
    return max(n, 0)


def tidy(text):
    """Turn gdb's printout into something a beginner can read."""
    # a pair, also inside a vector, reads as (first:second)
    t = re.sub(r"\{first = ([^{}]*?), second = ([^{}]*?)\}", r"(\1:\2)", text.strip())
    m = re.match(r"std::(?:priority_queue|stack|queue) wrapping: (.*)$", t, re.S)
    if m:  # show the heap array inside
        return tidy(m.group(1))
    m = re.match(r"std::(unordered_map|map|unordered_set|set) with (\d+) elements?(?: = (.*))?$", t, re.S)
    if m:  # maps show as {key: value}, sets as {value}
        pair = r"\1: " if m.group(1).endswith("map") else ""
        return re.sub(r"\[([^\]]*)\] = ", pair, m.group(3) or "{}")
    m = re.match(r"std::(?:__cxx11::)?(?:vector|basic_string|list|deque)[^=]*=\s*(.*)$", t, re.S)
    if m:  # 'std::vector of length 4, capacity 4 = {120, 45, 300, 80}' -> '{120, 45, 300, 80}'
        t = re.sub(r"\[\d+\] = ", "", m.group(1))  # lists print as {[0] = ..., [1] = ...}
    elif re.match(r"std::(?:vector of length 0|deque with 0 elements|empty (?:__cxx11::)?list)", t):
        t = "{}"
    t = re.sub(r"^@[^:]*:\s*", "", t)              # references: '@0x...: 80' -> '80'
    m = re.match(r"^-?\d+ '(.+)'$", t)              # chars: "65 'A'" -> "'A'"
    if m:
        t = "'" + m.group(1) + "'"
    return t


freed = set()  # addresses of nodes the program has deleted: never follow them


def bucket(chain):
    """'→{18, 3}' squeezed into one array box: '18→3' ('-' when empty)."""
    return "-" if chain == "nullptr" else chain.lstrip("→{").rstrip("}").replace(", ", "→")


def tree_parts(v):
    """For a pointer to a struct with 'left' and 'right' links: (struct, value fields), else None."""
    t = v.type.strip_typedefs()
    if t.code != gdb.TYPE_CODE_PTR or t.target().strip_typedefs().code != gdb.TYPE_CODE_STRUCT:
        return None
    struct = t.target().strip_typedefs()
    names = [f.name for f in struct.fields() if f.name]
    if "left" not in names or "right" not in names:
        return None
    return struct, [n for n in names if n not in ("left", "right")]


def tree_label(node, data):
    values = [tidy(str(node[n])) for n in data]
    return values[0] + (" (" + ", ".join(values[1:]) + ")" if values[1:] else "")


def tree_value(v):
    """A tree pointer as 'tree[value, left, right]' (JSON), or None if it is not a tree."""
    parts = tree_parts(v)
    if parts is None:
        return None
    seen = set()

    def walk(p, depth):
        if int(p) == 0:
            return None
        if int(p) in freed or int(p) in seen or depth > 7 or len(seen) > 40:
            return ["?", None, None]
        seen.add(int(p))
        node = p.dereference()
        return [tree_label(node, parts[1]), walk(node["left"], depth + 1), walk(node["right"], depth + 1)]

    if int(v) == 0:
        return "nullptr"
    if int(v) in freed:
        return "?"
    try:
        return "tree" + json.dumps(walk(v, 0))
    except gdb.MemoryError:
        return "?"


def tree_box(p):
    """One box of an array of tree pointers: just the node's value."""
    if int(p) == 0:
        return "-"
    return "?" if int(p) in freed else tree_label(p.dereference(), tree_parts(p)[1])


def tree_array(v):
    t = v.type.strip_typedefs()
    if t.code != gdb.TYPE_CODE_ARRAY:
        return None
    low, high = t.range()
    if high < low or tree_parts(v[low]) is None:
        return None
    try:
        return "{" + ", ".join(tree_box(v[i]) for i in range(low, min(high + 1, low + 16))) + "}"
    except gdb.MemoryError:
        return "?"


def node_chain(v):
    """A pointer to a struct with a 'next' field is shown as the list it leads to, else None."""
    t = v.type.strip_typedefs()
    if t.code == gdb.TYPE_CODE_ARRAY:  # an array of lists (hash buckets): one compact item per box
        low, high = t.range()
        buckets = [node_chain(v[i]) for i in range(low, min(high + 1, low + 16))]
        if not buckets or None in buckets:
            return None
        return "{" + ", ".join(bucket(b) for b in buckets) + "}"
    if t.code != gdb.TYPE_CODE_PTR or t.target().strip_typedefs().code != gdb.TYPE_CODE_STRUCT:
        return None
    struct = t.target().strip_typedefs()
    fields = [f for f in struct.fields() if f.name]
    # the value parts: everything except links to the same kind of struct (next, prev)
    data = [f.name for f in fields
            if not (f.type.code == gdb.TYPE_CODE_PTR and str(f.type.target().strip_typedefs()) == str(struct))]
    if "next" not in [f.name for f in fields]:
        return None
    if int(v) == 0:
        return "nullptr"
    doubly = "prev" in [f.name for f in fields]

    def values(node):
        return " ".join(tidy(str(node[n])) for n in data)

    def prev_text(p):
        """What a node's prev link holds: the value it leads to, '∅' for nullptr, '?' when deleted."""
        if not int(p):
            return "∅"
        if int(p) in freed:
            return "?"
        try:
            return values(p.dereference())
        except gdb.MemoryError:
            return "?"

    items, seen = [], {}  # seen: address -> the node's value, so a circle can say where it returns to
    try:
        while int(v) and int(v) not in seen and int(v) not in freed and len(items) < 16:
            node = v.dereference()
            seen[int(v)] = values(node)
            # a doubly linked node is written 'prev¦value': the value its prev link leads to, then its own
            items.append((prev_text(node["prev"]) + "¦" if doubly else "") + seen[int(v)])
            v = node["next"]
    except gdb.MemoryError:
        return "?"
    if not items:
        return "?"
    end = "" if not int(v) else ", ↺ " + seen[int(v)] if int(v) in seen else ", ?" if int(v) in freed else ", ..."
    return "→{" + ", ".join(items) + end + "}"


def note_delete(frame):
    """Before a 'delete name;' line runs, remember which address is about to be freed."""
    sal = frame.find_sal()
    with open(sal.symtab.fullname(), encoding="utf-8") as f:
        text = f.read().split("\n")[sal.line - 1]
    m = re.search(r"\bdelete\s+(\w+)\s*;", text.split("//")[0])
    if m:
        freed.add(int(frame.read_var(m.group(1))))


def variables(frame):
    line = frame.find_sal().line
    found = {}
    try:
        block = frame.block()
    except RuntimeError:
        return found
    while block is not None:
        for sym in block:
            if not (sym.is_variable or sym.is_argument) or sym.name in found or sym.name.startswith("__"):
                continue
            # Only variables declared on an earlier line: the current line has not run yet.
            if not sym.is_argument and sym.line >= line:
                continue
            try:
                v = sym.value(frame)
                if v.type.code in (gdb.TYPE_CODE_REF, gdb.TYPE_CODE_RVALUE_REF):
                    v = v.referenced_value()  # show what a reference points at
                chain = tree_value(v) or tree_array(v) or node_chain(v)
                text = tidy(str(v)) if chain is None else chain
                if not text.startswith(("{, , ", "{: ")):  # a destroyed container prints as junk
                    found[sym.name] = text
            except Exception:
                pass
        if block.function is not None:
            break
        block = block.superblock
    show_array_params(frame, found)
    return found


def array_length_in_callers(frame, address):
    """Length of the caller's array that starts at this address, or None."""
    f = frame.older()
    while f is not None:
        try:
            block = f.block()
        except RuntimeError:
            return None
        while block is not None:
            for sym in block:
                if not sym.is_variable:
                    continue
                try:
                    v = sym.value(f)
                    if v.type.strip_typedefs().code == gdb.TYPE_CODE_ARRAY and int(v.address) == address:
                        lo, hi = v.type.strip_typedefs().range()
                        return hi - lo + 1
                except Exception:
                    pass
            if block.function is not None:
                break
            block = block.superblock
        f = f.older()
    return None


def show_array_params(frame, found):
    """An 'int a[]' parameter is a pointer to gdb: show the boxes it points at instead."""
    block = frame.block()
    while block.function is None and block.superblock is not None:
        block = block.superblock  # arguments live in the function block, not an inner loop block
    for sym in block:
        if not sym.is_argument:
            continue
        try:
            v = sym.value(frame)
            if v.type.strip_typedefs().code != gdb.TYPE_CODE_PTR:
                continue
            length = array_length_in_callers(frame, int(v))
            if length is None and "n" in found:
                length = int(found["n"])  # e.g. a global array: use n
            if not length:
                continue
            length = min(length, 16)  # shortcut: long arrays are cut to 16 boxes, fine for the book's examples
            if tree_parts(v[0]) is not None:  # an array of tree nodes, e.g. a queue
                found[sym.name] = "{" + ", ".join(tree_box(v[i]) for i in range(length)) + "}"
                continue
            chains = [node_chain(v[i]) for i in range(length)]
            if None not in chains:  # an array of lists (hash buckets)
                found[sym.name] = "{" + ", ".join(bucket(c) for c in chains) + "}"
            else:
                found[sym.name] = "{" + ", ".join(str(v[i]) for i in range(length)) + "}"
        except Exception:
            pass


def printed():
    try:
        with open(OUT, encoding="utf-8", errors="replace") as f:
            return f.read()
    except OSError:
        return ""


gdb.execute("set print repeats unlimited")  # show {0, 0, 0} as boxes, not {0 <repeats 3 times>}
gdb.execute("break main")
gdb.execute("run " + (f'< "{STDIN}" ' if STDIN else "") + f'> "{OUT}"')

steps, truncated = [], False
while True:
    try:
        frame = gdb.selected_frame()
    except gdb.error:
        break  # program finished
    if ours(frame):
        if len(steps) >= MAX_STEPS:
            truncated = True
            break
        step = {
            "line": frame.find_sal().line,
            "fn": frame.name(),
            "depth": depth(frame),
            "vars": variables(frame),
            "out": printed(),
        }
        # gdb stops several times on one line (e.g. inside an initializer list): keep one.
        if not steps or steps[-1] != step:
            steps.append(step)
        note_delete(frame)
        try:
            gdb.execute("step", to_string=True)
        except gdb.error:
            break
        continue
    # Inside library code (cout, vector...) called from our code: return to it.
    f, called_from_ours = frame.older(), False
    while f is not None:
        if ours(f):
            called_from_ours = True
            break
        f = f.older()
    try:
        if called_from_ours:
            gdb.execute("finish", to_string=True)
        else:
            gdb.execute("continue", to_string=True)  # main has returned: let the program end
    except gdb.error:
        break

final = printed()
with open(RESULT, "w", encoding="utf-8") as f:
    json.dump({"file": SRC, "steps": steps, "truncated": truncated, "output": final}, f, indent=1)
try:
    gdb.execute("kill", to_string=True)
except gdb.error:
    pass
