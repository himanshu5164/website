import { useId, useMemo, useState } from 'react';
import Player from './Player.jsx';
import { useStore } from '../lib/store.jsx';
import { GRAPH_PRESETS, GRAPH_CODE, DEFAULT_PRESET, NEEDS_START, parseGraph, unfit, graphSteps } from '../lib/graphlab.js';

const NAMES = { rep: 'Matrix and list', bfs: 'Breadth-first search', dfs: 'Depth-first search', dijkstra: "Dijkstra's algorithm", prim: "Prim's algorithm", kruskal: "Kruskal's algorithm", floyd: 'Floyd-Warshall' };

const TEXT = {
  en: {
    example: 'Example graph',
    presets: { simple: 'Six points, no weights', weighted: 'Six points, weighted', paths: 'Five points, weighted', directed: 'Four points, one-way', own: 'My own graph' },
    own: 'Edges like  A-B 4, B-C 2  (weight is optional)',
    directed: 'One-way edges (A-B means A to B)',
    build: 'Build graph',
    start: 'Start point',
    graph: 'Graph drawing',
    matrix: 'Adjacency matrix',
    distances: 'Distance matrix',
    list: 'Adjacency list',
    rows: { stored: 'Edges stored', queue: 'Queue (front first)', stack: 'Stack (top first)', order: 'Visited order', total: 'Total weight', chosen: 'Chosen edges', skipped: 'Rejected edges' },
    to: (p) => `Distance to ${p}`,
    legend: 'Yellow: now. Blue: waiting. Green: finished or chosen. Pink: being compared. Red dashes: rejected.',
    errors: {
      empty: () => 'Type at least one edge, like  A-B',
      format: (x) => `"${x}" should look like A-B or A-B 4.`,
      self: (x) => `${x} cannot join itself.`,
      twice: (x) => `"${x}" is given twice.`,
      tooManyEdges: (n) => `Use ${n} edges or fewer.`,
      tooManyPoints: (n) => `Use ${n} points or fewer.`,
      mstDirected: () => 'A spanning tree needs two-way edges. Turn off one-way edges.',
      negative: () => 'This method does not work with negative weights.',
    },
    say: {
      rep: { start: (n, e) => `${n} points and ${e} edges. Start with an empty matrix and empty lists.`, store: (u, v, w) => `Edge ${u} to ${v}: write ${w} in row ${u}, column ${v}, and add ${v} to the list of ${u}.`, mirror: (u, v, w) => `Two-way edge: also write ${w} in row ${u}, column ${v}.`, end: (d) => `Done. Number of neighbours: ${d}.` },
      bfs: { start: (s) => `Start at ${s}: mark it and put it in the queue.`, take: (u) => `Take ${u} from the front of the queue.`, seen: (v) => `${v} is already visited: skip it.`, add: (u, v) => `${v} is new: mark it and add it to the back of the queue.`, done: (u) => `All neighbours of ${u} are checked.`, end: (o) => `Done. BFS order: ${o}.`, endPart: (o) => `Done. Some points cannot be reached. Order: ${o}.` },
      dfs: { start: (s) => `Start at ${s}: mark it and push it on the stack.`, top: (u) => `Look at the top of the stack: ${u}.`, add: (u, v) => `${v} is an unvisited neighbour of ${u}: go there and push it.`, pop: (u) => `${u} has no unvisited neighbour: pop it and go back.`, end: (o) => `Done. DFS order: ${o}.`, endPart: (o) => `Done. Some points cannot be reached. Order: ${o}.` },
      dijkstra: { start: (s) => `Distance to ${s} is 0. All others are ∞.`, final: (u, d) => `${u} is the nearest point left, at ${d}. Its distance is final.`, update: (v, old, now, u) => `Through ${u}, ${v} costs ${now}, less than ${old}: update it.`, keep: (v, old, now, u) => `Through ${u}, ${v} costs ${now}, not less than ${old}: keep ${old}.`, unreachable: (r) => `These points cannot be reached: ${r}.`, end: (s, d) => `Done. Shortest distances from ${s}: ${d}.` },
      prim: { start: (s) => `Start the tree with ${s}.`, candidates: (c) => `Edges leaving the tree: ${c}.`, add: (p, e, w, total) => `Cheapest is ${e}, weight ${w}: add ${p}. Total ${total}.`, end: (t) => `Done. Minimum spanning tree weight: ${t}.`, endPart: (t) => `Not all points are connected. Weight so far: ${t}.` },
      kruskal: { start: (o) => `Sorted edges: ${o}.`, check: (e, w) => `Next edge: ${e}, weight ${w}.`, reject: (u, v) => `${u} and ${v} are already joined: this edge would make a cycle. Reject it.`, accept: (e, w, total) => `Accept ${e}, weight ${w}. Total ${total}.`, end: (t) => `Done. Minimum spanning tree weight: ${t}.`, endPart: (t) => `Not all points are connected. Weight so far: ${t}.` },
      floyd: { start: () => 'Start with the direct distances. ∞ means no direct edge.', via: (k) => `Now allow ${k} as a middle point.`, update: (i, j, k, old, now) => `${i} to ${j} through ${k} costs ${now}, less than ${old}: update.`, negativeCycle: () => 'A distance from a point to itself became negative: there is a negative cycle.', end: () => 'Done. The matrix holds every shortest distance.' },
    },
  },
  hinglish: {
    example: 'Example graph',
    presets: { simple: 'Chhe points, bina weight', weighted: 'Chhe points, weight wale', paths: 'Paanch points, weight wale', directed: 'Chaar points, one-way', own: 'Mera graph' },
    own: 'Edges aise  A-B 4, B-C 2  (weight zaroori nahi)',
    directed: 'One-way edges (A-B matlab A se B)',
    build: 'Graph banao',
    start: 'Shuru ka point',
    graph: 'Graph ki drawing',
    matrix: 'Adjacency matrix',
    distances: 'Distance matrix',
    list: 'Adjacency list',
    rows: { stored: 'Store hui edges', queue: 'Queue (front pehle)', stack: 'Stack (top pehle)', order: 'Visit order', total: 'Kul weight', chosen: 'Chuni edges', skipped: 'Reject edges' },
    to: (p) => `${p} tak doori`,
    legend: 'Peela: abhi. Neela: wait mein. Hara: ho gaya ya chuna. Gulabi: compare ho raha. Laal dashes: reject.',
    errors: {
      empty: () => 'Kam se kam ek edge likho, jaise  A-B',
      format: (x) => `"${x}" aisa likho: A-B ya A-B 4.`,
      self: (x) => `${x} khud se nahi jud sakta.`,
      twice: (x) => `"${x}" do baar likha hai.`,
      tooManyEdges: (n) => `${n} edges tak rakho.`,
      tooManyPoints: (n) => `${n} points tak rakho.`,
      mstDirected: () => 'Spanning tree ko two-way edges chahiye. One-way band karo.',
      negative: () => 'Yeh tareeka negative weight pe kaam nahi karta.',
    },
    say: {
      rep: { start: (n, e) => `${n} points aur ${e} edges. Khali matrix aur khali lists se shuru.`, store: (u, v, w) => `Edge ${u} se ${v}: row ${u}, column ${v} mein ${w} likho, aur ${u} ki list mein ${v} jodo.`, mirror: (u, v, w) => `Two-way edge: row ${u}, column ${v} mein bhi ${w} likho.`, end: (d) => `Ho gaya. Padosiyon ki ginti: ${d}.` },
      bfs: { start: (s) => `${s} se shuru: mark karo aur queue mein daalo.`, take: (u) => `Queue ke front se ${u} lo.`, seen: (v) => `${v} pehle se visited: chhod do.`, add: (u, v) => `${v} naya hai: mark karo aur queue ke peeche jodo.`, done: (u) => `${u} ke saare padosi check ho gaye.`, end: (o) => `Ho gaya. BFS order: ${o}.`, endPart: (o) => `Ho gaya. Kuch points tak nahi pahunche. Order: ${o}.` },
      dfs: { start: (s) => `${s} se shuru: mark karo aur stack pe push karo.`, top: (u) => `Stack ka top dekho: ${u}.`, add: (u, v) => `${v}, ${u} ka unvisited padosi: wahan jao aur push karo.`, pop: (u) => `${u} ka koi unvisited padosi nahi: pop karo aur wapas jao.`, end: (o) => `Ho gaya. DFS order: ${o}.`, endPart: (o) => `Ho gaya. Kuch points tak nahi pahunche. Order: ${o}.` },
      dijkstra: { start: (s) => `${s} tak doori 0. Baaki sab ∞.`, final: (u, d) => `${u} bache mein sabse paas hai, ${d} pe. Iski doori pakki.`, update: (v, old, now, u) => `${u} se hoke ${v} ${now} ka, ${old} se kam: update.`, keep: (v, old, now, u) => `${u} se hoke ${v} ${now} ka, ${old} se kam nahi: ${old} rakho.`, unreachable: (r) => `In points tak nahi pahunch sakte: ${r}.`, end: (s, d) => `Ho gaya. ${s} se sabse chhoti dooriyan: ${d}.` },
      prim: { start: (s) => `Tree ${s} se shuru karo.`, candidates: (c) => `Tree se bahar jaati edges: ${c}.`, add: (p, e, w, total) => `Sabse sasti ${e}, weight ${w}: ${p} jodo. Total ${total}.`, end: (t) => `Ho gaya. Minimum spanning tree ka weight: ${t}.`, endPart: (t) => `Saare points connected nahi. Ab tak weight: ${t}.` },
      kruskal: { start: (o) => `Sorted edges: ${o}.`, check: (e, w) => `Agli edge: ${e}, weight ${w}.`, reject: (u, v) => `${u} aur ${v} pehle se jude: cycle banegi. Reject.`, accept: (e, w, total) => `${e} lo, weight ${w}. Total ${total}.`, end: (t) => `Ho gaya. Minimum spanning tree ka weight: ${t}.`, endPart: (t) => `Saare points connected nahi. Ab tak weight: ${t}.` },
      floyd: { start: () => 'Seedhi dooriyon se shuru. ∞ matlab seedhi edge nahi.', via: (k) => `Ab ${k} ko beech ka point maano.`, update: (i, j, k, old, now) => `${i} se ${j}, ${k} hoke ${now} ka, ${old} se kam: update.`, negativeCycle: () => 'Kisi point ki khud tak doori negative ho gayi: negative cycle hai.', end: () => 'Ho gaya. Matrix mein har sabse chhoti doori hai.' },
    },
  },
};

// examples keep their hand-placed points; a typed graph sits on a circle
function positions(graph, at) {
  if (at) return Object.fromEntries(graph.points.map((p) => [p, { x: 34 + at[p][0] * (272 / Math.max(2, ...Object.values(at).map((a) => a[0]))), y: 34 + at[p][1] * 72 }]));
  return Object.fromEntries(
    graph.points.map((p, i) => {
      const angle = (i / graph.points.length) * 2 * Math.PI - Math.PI / 2;
      return [p, { x: 170 + 130 * Math.cos(angle), y: 112 + 84 * Math.sin(angle) }];
    }),
  );
}

function Drawing({ graph, at, frame, label }) {
  const arrow = useId();
  const spot = positions(graph, at);
  return (
    <svg className="graph-lab" viewBox="0 0 340 215" role="img" aria-label={`${label}: ${graph.edges.map((e) => `${e.u}-${e.v} ${e.w}`).join(', ')}`}>
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" />
        </marker>
      </defs>
      {graph.edges.map((e, i) => {
        const a = spot[e.u];
        const b = spot[e.v];
        const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const unit = { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
        // two one-way edges between the same points bend apart
        const bend = graph.directed && graph.edges.some((o) => o.u === e.v && o.v === e.u) ? 22 : 0;
        const mid = { x: (a.x + b.x) / 2 - unit.y * bend, y: (a.y + b.y) / 2 + unit.x * bend };
        const from = { x: a.x + unit.x * 19, y: a.y + unit.y * 19 };
        const to = { x: b.x - unit.x * 20, y: b.y - unit.y * 20 };
        const label = { x: (from.x + to.x) / 2 - unit.y * (bend / 2), y: (from.y + to.y) / 2 + unit.x * (bend / 2) };
        return (
          <g key={`${e.u}-${e.v}`} className={`graph-edge ${frame.edge[i] ?? ''}`}>
            <path d={`M${from.x} ${from.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`} markerEnd={graph.directed ? `url(#${arrow})` : undefined} />
            {graph.weighted && (
              <text x={label.x} y={label.y + 4}>
                {e.w}
              </text>
            )}
          </g>
        );
      })}
      {graph.points.map((p) => (
        <g key={p} className={`tree-node ${frame.point[p] ?? ''}`}>
          <circle cx={spot[p].x} cy={spot[p].y} r="18" />
          <text x={spot[p].x} y={spot[p].y + 5}>
            {p}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Matrix({ title, points, matrix, hot = [], cross }) {
  return (
    <div className="graph-table" role="region" aria-label={title} tabIndex={0}>
      <p className="lab-head">{title}</p>
      <table>
        <thead>
          <tr>
            <th />
            {points.map((p) => (
              <th key={p} scope="col">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, i) => (
            <tr key={points[i]}>
              <th scope="row">{points[i]}</th>
              {row.map((v, j) => (
                <td key={points[j]} className={hot.some(([a, b]) => a === i && b === j) ? 'is-hot' : cross === i || cross === j ? 'is-cross' : undefined}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GraphLab({ kind }) {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [preset, setPreset] = useState(DEFAULT_PRESET[kind]);
  const [typed, setTyped] = useState({ text: GRAPH_PRESETS[DEFAULT_PRESET[kind]].text, directed: Boolean(GRAPH_PRESETS[DEFAULT_PRESET[kind]].directed) });
  const [built, setBuilt] = useState(typed);
  const [start, setStart] = useState(null);
  const [error, setError] = useState(null);
  const graph = useMemo(() => parseGraph(built.text, built.directed), [built]);
  const from = graph.points.includes(start) ? start : graph.points[0];
  const frames = useMemo(() => graphSteps(kind, graph, from), [kind, graph, from]);
  const code = GRAPH_CODE[kind];

  const build = (next) => {
    const result = parseGraph(next.text, next.directed);
    const problem = result.error ?? unfit(kind, result);
    setError(problem);
    if (!problem) setBuilt(next);
  };
  const state = (f) => f.rows.map(([k, v]) => `${k.startsWith('to ') ? k.slice(3) : L.rows[k]}: ${v}`).join(' · ') || '—';

  return (
    <figure className="widget">
      <p className="widget-title">{NAMES[kind]}</p>
      <label className="tree-field">
        {L.example}
        <select
          value={preset}
          onChange={(e) => {
            setPreset(e.target.value);
            const found = GRAPH_PRESETS[e.target.value];
            if (found) {
              const next = { text: found.text, directed: Boolean(found.directed) };
              setTyped(next);
              build(next);
            }
          }}
        >
          {Object.entries(L.presets)
            .filter(([key]) => key === 'own' || !unfit(kind, parseGraph(GRAPH_PRESETS[key].text, GRAPH_PRESETS[key].directed)))
            .map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
        </select>
      </label>
      {preset === 'own' && (
        <form
          className="tree-own"
          onSubmit={(e) => {
            e.preventDefault();
            build(typed);
          }}
        >
          <label className="tree-field">
            {L.own}
            <textarea rows="3" value={typed.text} onChange={(e) => setTyped({ ...typed, text: e.target.value })} spellCheck="false" />
          </label>
          <label className="graph-check">
            <input type="checkbox" checked={typed.directed} onChange={(e) => setTyped({ ...typed, directed: e.target.checked })} />
            {L.directed}
          </label>
          <button className="btn btn-quiet" type="submit">
            {L.build}
          </button>
        </form>
      )}
      {error && (
        <p className="lab-error" role="alert">
          {L.errors[error[0]](...error.slice(1))}
        </p>
      )}
      {NEEDS_START.includes(kind) && (
        <label className="tree-field">
          {L.start}
          <select value={from} onChange={(e) => setStart(e.target.value)}>
            {graph.points.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      )}
      <Player
        key={`${built.text} ${built.directed} ${from}`}
        frames={frames}
        say={(f) => L.say[kind][f.say[0]](...f.say.slice(1))}
        code={code}
        panel={kind === 'floyd' ? undefined : (f) => f.rows.map(([k, v]) => [k.startsWith('to ') ? L.to(k.slice(3)) : L.rows[k], v])}
        state={state}
      >
        {(f) => (
          <>
            <Drawing graph={graph} at={GRAPH_PRESETS[preset]?.text === built.text ? GRAPH_PRESETS[preset].at : null} frame={f} label={L.graph} />
            {f.matrix && <Matrix title={kind === 'floyd' ? L.distances : L.matrix} points={graph.points} matrix={f.matrix} hot={f.hot} cross={f.cross} />}
            {f.adj && (
              <div className="graph-table">
                <p className="lab-head">{L.list}</p>
                <ul className="graph-adj">
                  {graph.points.map((p) => (
                    <li key={p}>
                      <b>{p}</b> → {f.adj[p].join(', ') || '—'}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </Player>
      <p className="widget-caption">{L.legend}</p>
    </figure>
  );
}
