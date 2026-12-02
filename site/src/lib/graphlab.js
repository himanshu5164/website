// Graph lessons step by step: representation, BFS, DFS, Dijkstra, Prim, Kruskal and
// Floyd-Warshall. Adapted from the graph lesson of the author's DSC Exam Lab.

export const GRAPH_PRESETS = {
  simple: { text: 'A-B, A-C, B-D, C-E, D-E, E-F', at: { A: [0, 1], B: [1, 0], C: [1, 2], D: [2, 0], E: [2, 2], F: [3, 2] } },
  weighted: { text: 'A-B 4, A-C 3, B-C 2, B-D 5, C-D 7, C-E 8, D-E 6, D-F 3, E-F 9', at: { A: [0, 1], B: [1, 0], C: [1, 2], D: [2, 0], E: [2, 2], F: [3, 1] } },
  paths: { text: 'A-B 3, A-C 1, B-D 6, C-D 7, C-E 9, D-E 1', at: { A: [0, 1], B: [1, 0], C: [1, 2], D: [2, 0], E: [2, 2] } },
  directed: { text: '1-2 3, 1-4 7, 2-1 8, 2-3 2, 3-1 5, 3-4 1, 4-1 2', directed: true, at: { 1: [0, 0], 2: [2, 0], 3: [2, 2], 4: [0, 2] } },
};
export const GRAPH_KINDS = ['rep', 'bfs', 'dfs', 'dijkstra', 'prim', 'kruskal', 'floyd'];
export const DEFAULT_PRESET = { rep: 'simple', bfs: 'simple', dfs: 'simple', dijkstra: 'paths', prim: 'weighted', kruskal: 'weighted', floyd: 'directed' };
export const NEEDS_START = ['bfs', 'dfs', 'dijkstra', 'prim'];
export const TREE_BUILDERS = ['prim', 'kruskal'];
const MAX_POINTS = 8;
const MAX_EDGES = 16;

const byName = (a, b) => a.localeCompare(b, 'en', { numeric: true });

// "A-B 4, B-C" -> { points, edges: [{ u, v, w }], directed, weighted } or { error: [key, ...] }
export function parseGraph(text, directed = false) {
  const fail = (...error) => ({ error });
  const parts = text.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
  if (!parts.length) return fail('empty');
  if (parts.length > MAX_EDGES) return fail('tooManyEdges', MAX_EDGES);
  const edges = [];
  const points = new Set();
  let weighted = false;
  for (const part of parts) {
    const m = part.match(/^([A-Za-z0-9]{1,3})\s*-\s*([A-Za-z0-9]{1,3})(?:\s+(-?\d{1,2}))?$/);
    if (!m) return fail('format', part);
    const [, u, v, w] = m;
    if (u === v) return fail('self', u);
    if (edges.some((e) => (e.u === u && e.v === v) || (!directed && e.u === v && e.v === u))) return fail('twice', part);
    weighted ||= w !== undefined;
    edges.push({ u, v, w: w === undefined ? 1 : Number(w) });
    points.add(u).add(v);
  }
  if (points.size > MAX_POINTS) return fail('tooManyPoints', MAX_POINTS);
  return { points: [...points].sort(byName), edges, directed, weighted };
}

// why a lesson cannot run on this graph, or null
export function unfit(kind, graph) {
  if (TREE_BUILDERS.includes(kind) && graph.directed) return ['mstDirected'];
  if (['dijkstra', ...TREE_BUILDERS].includes(kind) && graph.edges.some((e) => e.w < 0)) return ['negative'];
  return null;
}

// neighbours of u in name order, each with the number of the edge used
export const neighbours = (graph, u) =>
  graph.edges
    .flatMap((e, i) => (e.u === u ? [{ to: e.v, w: e.w, i }] : !graph.directed && e.v === u ? [{ to: e.u, w: e.w, i }] : []))
    .sort((a, b) => byName(a.to, b.to));

// a table with `none` where there is no edge and `self` on the diagonal
export function matrixOf(graph, none = 0, self = none) {
  const m = graph.points.map((_, i) => graph.points.map((__, j) => (i === j ? self : none)));
  for (const { u, v, w } of graph.edges) {
    const a = graph.points.indexOf(u);
    const b = graph.points.indexOf(v);
    m[a][b] = w;
    if (!graph.directed) m[b][a] = w;
  }
  return m;
}

const shown = (d) => (d === Infinity ? '∞' : d);
const ends = (graph, e) => `${graph.edges[e].u}${graph.directed ? '→' : '-'}${graph.edges[e].v}`;

export function graphSteps(kind, graph, start = graph.points[0]) {
  const frames = [];
  const point = {}; // name -> state
  const edge = {}; // edge number -> state
  let extra = () => ({});
  const show = (say, now = {}) => frames.push({ say, point: { ...point, ...now.point }, edge: { ...edge, ...now.edge }, rows: [], ...extra(), ...now.more });
  const list = (a) => a.join(', ') || '—';

  if (kind === 'rep') {
    const m = graph.points.map(() => graph.points.map(() => 0));
    const adj = Object.fromEntries(graph.points.map((p) => [p, []]));
    const at = (p) => graph.points.indexOf(p);
    extra = () => ({ matrix: m.map((r) => [...r]), adj: Object.fromEntries(Object.entries(adj).map(([k, v]) => [k, [...v]])), rows: [['stored', Object.values(edge).filter((s) => s === 'is-done').length]] });
    show(['start', graph.points.length, graph.edges.length]);
    graph.edges.forEach(({ u, v, w }, i) => {
      m[at(u)][at(v)] = w;
      adj[u].push(v);
      show(['store', u, v, w], { point: { [u]: 'is-now', [v]: 'is-rel' }, edge: { [i]: 'is-now' }, more: { hot: [[at(u), at(v)]] } });
      if (!graph.directed) {
        m[at(v)][at(u)] = w;
        adj[v].push(u);
        show(['mirror', v, u, w], { point: { [v]: 'is-now', [u]: 'is-rel' }, edge: { [i]: 'is-now' }, more: { hot: [[at(v), at(u)]] } });
      }
      edge[i] = 'is-done';
    });
    show(['end', list(graph.points.map((p) => `${p}:${adj[p].length}`))]);
  } else if (kind === 'bfs' || kind === 'dfs') {
    const wait = [start]; // queue (front first) or stack (top last)
    const order = [start];
    const seen = new Set(wait);
    extra = () => ({ rows: [[kind === 'bfs' ? 'queue' : 'stack', list(kind === 'bfs' ? wait : [...wait].reverse())], ['order', list(order)]] });
    point[start] = 'is-wait';
    show(['start', start], { point: { [start]: 'is-now' } });
    const found = (u, to, i) => {
      seen.add(to);
      wait.push(to);
      order.push(to);
      point[to] = 'is-wait';
      edge[i] = 'is-done';
      show(['add', u, to], { point: { [to]: 'is-now' } });
    };
    while (wait.length) {
      if (kind === 'bfs') {
        const u = wait.shift();
        point[u] = 'is-now';
        show(['take', u]);
        for (const { to, i } of neighbours(graph, u)) {
          if (seen.has(to)) show(['seen', to], { edge: { [i]: 'is-skip' } });
          else found(u, to, i);
        }
        point[u] = 'is-done';
        show(['done', u]);
      } else {
        const u = wait.at(-1);
        const next = neighbours(graph, u).find((n) => !seen.has(n.to));
        point[u] = 'is-now';
        show(['top', u]);
        if (next) {
          point[u] = 'is-wait';
          found(u, next.to, next.i);
        } else {
          wait.pop();
          point[u] = 'is-done';
          show(['pop', u]);
        }
      }
    }
    show([order.length === graph.points.length ? 'end' : 'endPart', list(order)]);
  } else if (kind === 'dijkstra') {
    const dist = Object.fromEntries(graph.points.map((p) => [p, p === start ? 0 : Infinity]));
    const via = {};
    const final = new Set();
    extra = () => ({ rows: graph.points.map((p) => [`to ${p}`, `${shown(dist[p])}${final.has(p) ? ' ✓' : ''}`]) });
    show(['start', start], { point: { [start]: 'is-now' } });
    while (final.size < graph.points.length) {
      const u = graph.points.filter((p) => !final.has(p)).reduce((a, b) => (dist[b] < dist[a] ? b : a));
      if (dist[u] === Infinity) {
        show(['unreachable', list(graph.points.filter((p) => !final.has(p)))]);
        break;
      }
      final.add(u);
      point[u] = 'is-done';
      if (via[u] !== undefined) edge[via[u]] = 'is-done';
      show(['final', u, dist[u]], { point: { [u]: 'is-now' } });
      for (const { to, w, i } of neighbours(graph, u)) {
        if (final.has(to)) continue;
        const through = dist[u] + w;
        const old = dist[to];
        if (through < old) {
          dist[to] = through;
          via[to] = i;
          point[to] = 'is-wait';
        }
        show([through < old ? 'update' : 'keep', to, shown(old), through, u], { point: { [u]: 'is-now', [to]: 'is-rel' }, edge: { [i]: 'is-now' } });
      }
    }
    show(['end', start, list(graph.points.map((p) => `${p}=${shown(dist[p])}`))]);
  } else if (TREE_BUILDERS.includes(kind)) {
    const chosen = [];
    const skipped = [];
    const total = () => chosen.reduce((sum, i) => sum + graph.edges[i].w, 0);
    const named = (a) => list(a.map((i) => `${ends(graph, i)} (${graph.edges[i].w})`));
    extra = () => ({ rows: [['total', total()], ['chosen', named(chosen)], ...(kind === 'kruskal' ? [['skipped', named(skipped)]] : [])] });
    if (kind === 'prim') {
      const inside = new Set([start]);
      point[start] = 'is-done';
      show(['start', start]);
      while (inside.size < graph.points.length) {
        const out = graph.edges.map((_, i) => i).filter((i) => inside.has(graph.edges[i].u) !== inside.has(graph.edges[i].v));
        if (!out.length) break;
        const best = out.reduce((a, b) => (graph.edges[b].w < graph.edges[a].w ? b : a));
        show(['candidates', named(out)], { edge: Object.fromEntries(out.map((i) => [i, 'is-cand'])) });
        const { u, v, w } = graph.edges[best];
        const added = inside.has(u) ? v : u;
        inside.add(added);
        chosen.push(best);
        edge[best] = 'is-done';
        point[added] = 'is-done';
        show(['add', added, ends(graph, best), w, total()], { point: { [added]: 'is-now' } });
      }
    } else {
      const group = Object.fromEntries(graph.points.map((p) => [p, p]));
      const find = (p) => (group[p] === p ? p : find(group[p]));
      const order = graph.edges.map((_, i) => i).sort((a, b) => graph.edges[a].w - graph.edges[b].w);
      show(['start', named(order)]);
      for (const i of order) {
        if (chosen.length === graph.points.length - 1) break;
        const { u, v, w } = graph.edges[i];
        show(['check', ends(graph, i), w], { point: { [u]: 'is-rel', [v]: 'is-rel' }, edge: { [i]: 'is-now' } });
        if (find(u) === find(v)) {
          skipped.push(i);
          edge[i] = 'is-skip';
          show(['reject', u, v]);
        } else {
          group[find(u)] = find(v);
          chosen.push(i);
          edge[i] = 'is-done';
          point[u] = point[v] = 'is-done';
          show(['accept', ends(graph, i), w, total()]);
        }
      }
    }
    show([chosen.length === graph.points.length - 1 ? 'end' : 'endPart', total()]);
  } else {
    const n = graph.points.length;
    const d = matrixOf(graph, Infinity, 0);
    extra = () => ({ matrix: d.map((r) => r.map(shown)) });
    show(['start']);
    let broken = false;
    for (let k = 0; k < n && !broken; k++) {
      const middle = graph.points[k];
      point[middle] = 'is-now';
      show(['via', middle], { more: { cross: k } });
      for (let i = 0; i < n && !broken; i++) {
        for (let j = 0; j < n && !broken; j++) {
          const through = d[i][k] + d[k][j];
          if (!(through < d[i][j])) continue;
          const old = d[i][j];
          d[i][j] = through;
          show(['update', graph.points[i], graph.points[j], middle, shown(old), through], { point: { [graph.points[i]]: 'is-rel', [graph.points[j]]: 'is-rel' }, more: { cross: k, hot: [[i, j]] } });
          broken = d[i][i] < 0;
        }
      }
      delete point[middle];
    }
    show([broken ? 'negativeCycle' : 'end']);
  }
  return frames;
}

export const GRAPH_CODE = {
  rep: [
    ['matrix ← all 0, lists ← empty', 'start'],
    ['for each edge (u, v, w)'],
    ['  matrix[u][v] ← w, add v to list[u]', 'store'],
    ['  if undirected: store v → u too', 'mirror'],
    ['degree of v = length of list[v]', 'end'],
  ],
  bfs: [
    ['mark start visited, enqueue it', 'start'],
    ['while the queue is not empty'],
    ['  u ← dequeue', 'take'],
    ['  for each neighbour v of u'],
    ['    if v is visited, skip it', 'seen'],
    ['    else mark v, enqueue v', 'add'],
    ['  u is finished', 'done'],
    ['visiting order = BFS order', 'end', 'endPart'],
  ],
  dfs: [
    ['mark start visited, push it', 'start'],
    ['while the stack is not empty'],
    ['  u ← top of the stack', 'top'],
    ['  if u has an unvisited neighbour v'],
    ['    mark v, push v', 'add'],
    ['  else pop u (go back)', 'pop'],
    ['visiting order = DFS order', 'end', 'endPart'],
  ],
  dijkstra: [
    ['dist[start] ← 0, others ← ∞', 'start'],
    ['while some point is not final'],
    ['  u ← nearest point that is not final', 'final'],
    ['  if it is ∞, stop', 'unreachable'],
    ['  for each neighbour v of u'],
    ['    if dist[u] + w < dist[v], update', 'update'],
    ['    else keep dist[v]', 'keep'],
    ['done: every distance is shortest', 'end'],
  ],
  prim: [
    ['tree ← { start }', 'start'],
    ['while some point is outside the tree'],
    ['  list the edges leaving the tree', 'candidates'],
    ['  add the cheapest one', 'add'],
    ['total = sum of chosen weights', 'end', 'endPart'],
  ],
  kruskal: [
    ['sort the edges by weight', 'start'],
    ['for each edge, cheapest first', 'check'],
    ['  if both ends are already joined, reject', 'reject'],
    ['  else accept and join them', 'accept'],
    ['total = sum of chosen weights', 'end', 'endPart'],
  ],
  floyd: [
    ['D ← weight matrix (0 diagonal, ∞ no edge)', 'start'],
    ['for k ← each point (middle point)', 'via'],
    ['  for i, for j'],
    ['    if D[i][k] + D[k][j] < D[i][j], update', 'update'],
    ['if some D[i][i] < 0: negative cycle', 'negativeCycle'],
    ['D holds all shortest distances', 'end'],
  ],
};
